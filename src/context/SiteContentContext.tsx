import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import { SiteContent, DEFAULT_CONTENT } from "@/lib/siteContent";

interface SiteContentContextType {
  content: SiteContent;
  setContent: (c: SiteContent) => void;
  updateField: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void;
  saveContent: () => Promise<void>;
  isSaving: boolean;
  isAdminLoggedIn: boolean;
  loginAdmin: (user: string, pass: string) => Promise<boolean>;
  logoutAdmin: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextType | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContentState] = useState<SiteContent>(DEFAULT_CONTENT);
  const [isSaving, setIsSaving] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAdminLoggedIn(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdminLoggedIn(!!session);
    });

    loadContent();

    return () => subscription.unsubscribe();
  }, []);

  const loadContent = async () => {
    try {
      const [accomRes, secRes, galRes, setRes] = await Promise.all([
        supabase.from("accommodations").select("*"),
        supabase.from("dynamic_sections").select("*").order("order_index"),
        supabase.from("galleries").select("*"),
        supabase.from("site_settings").select("*"),
      ]);

      let newContent = { ...DEFAULT_CONTENT };
      
      if (setRes.data) {
        setRes.data.forEach(s => {
          if (s.key in newContent) {
            if (s.value === "true" || s.value === "false") {
              (newContent as any)[s.key] = s.value === "true";
            } else {
              (newContent as any)[s.key] = s.value;
            }
          }
        });
      }

      if (accomRes.data) {
        newContent.accommodations = accomRes.data.map(a => ({
          id: a.id.toString(),
          title: a.title,
          description: a.description,
          price: Number(a.price),
          imageUrl: a.image_url || "",
          imageAlt: a.image_alt || "",
          visible: a.visible
        }));
      }

      if (secRes.data) {
        newContent.dynamicSections = secRes.data.map(s => ({
          id: s.id.toString(),
          order: s.order_index,
          title: s.title,
          subtitle: s.subtitle || "",
          text: s.text || "",
          imageUrl: s.image_url || "",
          imageAlt: s.image_alt || "",
          visible: s.visible
        }));
      }

      if (galRes.data) {
        newContent.centralImages = galRes.data.filter(g => g.unit === 'central').map(g => ({ id: g.id.toString(), title: g.title, url: g.url, alt: g.alt || "" }));
        newContent.charmeImages = galRes.data.filter(g => g.unit === 'charme').map(g => ({ id: g.id.toString(), title: g.title, url: g.url, alt: g.alt || "" }));
        newContent.flatImages = galRes.data.filter(g => g.unit === 'flat').map(g => ({ id: g.id.toString(), title: g.title, url: g.url, alt: g.alt || "" }));
      }

      setContentState(newContent);
    } catch (e) {
      console.error(e);
    }
  };

  const setContent = (c: SiteContent) => setContentState(c);

  const updateField = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => {
    setContentState((prev) => ({ ...prev, [key]: value }));
  };

  const saveContent = async () => {
    setIsSaving(true);
    try {
      const settingsToUpsert = Object.entries(content)
        .filter(([k]) => !['accommodations', 'dynamicSections', 'centralImages', 'charmeImages', 'flatImages'].includes(k))
        .map(([k, v]) => ({ key: k, value: String(v) }));
        
      if (settingsToUpsert.length > 0) {
        await supabase.from("site_settings").upsert(settingsToUpsert);
      }

      await supabase.from("accommodations").delete().neq('id', 0);
      if (content.accommodations.length > 0) {
        await supabase.from("accommodations").insert(
          content.accommodations.map(a => ({
            title: a.title,
            description: a.description,
            price: a.price,
            image_url: a.imageUrl,
            image_alt: a.imageAlt,
            visible: a.visible
          }))
        );
      }

      await supabase.from("dynamic_sections").delete().neq('id', 0);
      if (content.dynamicSections.length > 0) {
        await supabase.from("dynamic_sections").insert(
          content.dynamicSections.map(s => ({
            title: s.title,
            subtitle: s.subtitle,
            text: s.text,
            image_url: s.imageUrl,
            image_alt: s.imageAlt,
            visible: s.visible,
            order_index: s.order
          }))
        );
      }

      await supabase.from("galleries").delete().neq('id', 0);
      const galleries = [
        ...(content.centralImages || []).map(g => ({ unit: 'central', title: g.title, url: g.url, alt: g.alt })),
        ...(content.charmeImages || []).map(g => ({ unit: 'charme', title: g.title, url: g.url, alt: g.alt })),
        ...(content.flatImages || []).map(g => ({ unit: 'flat', title: g.title, url: g.url, alt: g.alt })),
      ];
      if (galleries.length > 0) {
        await supabase.from("galleries").insert(galleries);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  const loginAdmin = async (user: string, pass: string): Promise<boolean> => {
    const { error } = await supabase.auth.signInWithPassword({
      email: user,
      password: pass,
    });
    if (error) {
      console.error(error.message);
      return false;
    }
    return true;
  };

  const logoutAdmin = async () => {
    await supabase.auth.signOut();
  };

  return (
    <SiteContentContext.Provider
      value={{ content, setContent, updateField, saveContent, isSaving, isAdminLoggedIn, loginAdmin, logoutAdmin }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) throw new Error("useSiteContent must be used within SiteContentProvider");
  return ctx;
}
