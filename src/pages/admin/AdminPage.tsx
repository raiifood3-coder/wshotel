import { useState, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogOut,
  Save,
  Eye,
  Check,
  AlertCircle,
  Loader2,
  Plus,
  Trash2,
  EyeOff,
  ChevronUp,
  ChevronDown,
  Edit3,
  Download,
  Search,
  X,
  Image as ImageIcon,
  Hotel,
  LayoutDashboard,
  BookOpen,
  Settings,
  Star,
  Grid3X3,
  FileText,
  FileSpreadsheet,
  Copy,
  Link2,
  Users,
  Calendar,
  CalendarDays,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useSiteContent } from "@/context/SiteContentContext";
import { GalleryImage, DynamicSection, Accommodation } from "@/lib/siteContent";
import { ImageUpload } from "@/components/admin/ImageUpload";

// ─── tipos ───────────────────────────────────────────────────────────────────

type SaveStatus = "idle" | "saving" | "saved" | "error";

type Tab =
  | "site"
  | "sobre"
  | "galeria"
  | "acomodacoes"
  | "eventos"
  | "secoes"
  | "checkins"
  | "config";

interface Checkin {
  id: string;
  name: string;
  checkin: string;
  checkout: string;
  checkin_date?: string;
  category?: string;
  room?: string;
  guests?: string;
  submittedAt?: string;
  cpf?: string;
  birthdate?: string;
  gender?: string;
  nationality?: string;
  profession?: string;
  address?: string;
  document?: string;
  last_place?: string;
  next_place?: string;
  trip_reason?: string;
  transport?: string;
  phone?: string;
  estimatedTotal?: number | null;
  _type?: string;
}

// ─── constantes de estilo ────────────────────────────────────────────────────

const GOLD = "#286B43";
const GOLD2 = "#634933";
const DARK_BG = "linear-gradient(135deg,#1a1816 0%,#2c2a29 60%,#1a1816 100%)";

const GLASS: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(169,146,125,0.28)",
  borderRadius: "0.875rem",
};

const INPUT: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(169,146,125,0.30)",
  borderRadius: "0.5rem",
  color: "#fff",
  fontSize: "0.88rem",
  width: "100%",
  padding: "0.6rem 0.9rem",
  outline: "none",
};

const LABEL: React.CSSProperties = {
  display: "block",
  fontSize: "0.68rem",
  fontWeight: 600,
  letterSpacing: "0.13em",
  textTransform: "uppercase",
  color: "rgba(169,146,125,0.95)",
  marginBottom: "0.4rem",
};

const BTN_GOLD: React.CSSProperties = {
  background: `linear-gradient(135deg,${GOLD},${GOLD2})`,
  color: "#fff",
  border: "none",
  borderRadius: "0.5rem",
  padding: "0.55rem 1.1rem",
  fontSize: "0.82rem",
  fontWeight: 600,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "0.4rem",
};

const BTN_GHOST: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)",
  color: "rgba(255,255,255,0.55)",
  border: "1px solid rgba(255,255,255,0.10)",
  borderRadius: "0.5rem",
  padding: "0.55rem 1rem",
  fontSize: "0.82rem",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "0.4rem",
};

// ─── utilidades ───────────────────────────────────────────────────────────────

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function focusGold(
  e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
) {
  e.target.style.borderColor = GOLD;
}
function blurGold(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
  e.target.style.borderColor = "rgba(169,146,125,0.30)";
}

// ─── componentes reutilizáveis ────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div
        style={{
          width: 3,
          height: 18,
          background: `linear-gradient(to bottom,${GOLD},${GOLD2})`,
          borderRadius: 9,
        }}
      />
      <p style={{ ...LABEL, marginBottom: 0, fontSize: "0.72rem" }}>
        {children}
      </p>
    </div>
  );
}

function Divider() {
  return (
    <div
      style={{
        borderTop: "1px solid rgba(169,146,125,0.14)",
        margin: "1.75rem 0",
      }}
    />
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  textarea,
  type,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  placeholder?: string;
  textarea?: boolean;
  type?: string;
}) {
  const shared = {
    value,
    placeholder: placeholder ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
    onFocus: focusGold,
    onBlur: blurGold,
    style: INPUT,
  };
  return (
    <div>
      <label style={LABEL}>{label}</label>
      {textarea ? (
        <textarea
          {...shared}
          rows={4}
          style={{ ...INPUT, resize: "vertical" } as React.CSSProperties}
        />
      ) : (
        <input type={type ?? "text"} {...shared} />
      )}
    </div>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      style={{
        position: "relative",
        width: 44,
        height: 24,
        borderRadius: 12,
        border: "none",
        background: on ? GOLD : "rgba(255,255,255,0.15)",
        cursor: "pointer",
        flexShrink: 0,
        transition: "background 0.25s",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 2,
          left: on ? 22 : 2,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: "#fff",
          transition: "left 0.2s",
          boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
        }}
      />
    </button>
  );
}

function ImagePreview({ url, alt }: { url: string; alt?: string }) {
  if (!url) return null;
  return (
    <div
      style={{
        marginTop: "0.6rem",
        borderRadius: "0.5rem",
        overflow: "hidden",
        maxWidth: 220,
        aspectRatio: "16/9",
      }}
    >
      <img
        src={url}
        alt={alt ?? "preview"}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

// ─── abas ──────────────────────────────────────────────────────────────────────

function TabSite() {
  const { content, updateField } = useSiteContent();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={GLASS} className="p-6">
        <SectionLabel>Logo do Cabecalho</SectionLabel>
        <ImageUpload
          label="Logo (deixe vazio para usar texto WS HOTEL)"
          value={content.logoUrl}
          onChange={(v) => updateField("logoUrl", v)}
        />
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Imagem Principal (Hero/Banner)</SectionLabel>
        <ImageUpload
          label="Imagem de Fundo do Banner Principal"
          value={content.heroImageUrl}
          onChange={(v) => updateField("heroImageUrl", v)}
        />

        <Divider />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "0.9rem",
          }}
        >
          <div>
            <p style={LABEL}>Faixa de Destaque / Oferta da Semana</p>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.78rem", marginTop: 2 }}>
              Aparece no topo do site quando ativada
            </p>
          </div>
          <Toggle
            on={content.heroAnnouncementActive}
            onToggle={() => updateField("heroAnnouncementActive", !content.heroAnnouncementActive)}
          />
        </div>
        <Field
          label="Texto da faixa de destaque"
          value={content.heroAnnouncementText}
          onChange={(v) => updateField("heroAnnouncementText", v)}
          placeholder="Oferta especial: 20% de desconto nas diarias!"
        />
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Clube Fidelidade – Imagem</SectionLabel>
        <ImageUpload
          label="Imagem do Clube Fidelidade"
          value={content.loyaltyImageUrl}
          onChange={(v) => updateField("loyaltyImageUrl", v)}
        />
      </div>
    </div>
  );
}

function TabSobre() {
  const { content, updateField } = useSiteContent();
  return (
    <div style={GLASS} className="p-6">
      <SectionLabel>Secao "Sobre"</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Field
          label="Texto de apresentacao"
          value={content.aboutText}
          onChange={(v) => updateField("aboutText", v)}
          textarea
        />
        <ImageUpload
          label="Imagem principal da secao Sobre"
          value={content.aboutImageUrl}
          onChange={(v) => updateField("aboutImageUrl", v)}
        />
      </div>
    </div>
  );
}

function TabGaleria() {
  const { content, updateField } = useSiteContent();
  const [titleCentral, setTitleCentral] = useState("");
  const [urlCentral, setUrlCentral] = useState("");
  const [titleCharme, setTitleCharme] = useState("");
  const [urlCharme, setUrlCharme] = useState("");
  const [titleFlat, setTitleFlat] = useState("");
  const [urlFlat, setUrlFlat] = useState("");

  const addCentral = () => {
    if (!urlCentral.trim()) return;
    const img = { id: genId(), title: titleCentral || "WS Central", url: urlCentral.trim(), alt: titleCentral };
    updateField("centralImages", [...(content.centralImages || []), img]);
    setTitleCentral(""); setUrlCentral("");
  };

  const removeCentral = (id: string) => {
    updateField("centralImages", content.centralImages.filter((g) => g.id !== id));
  };

  const addCharme = () => {
    if (!urlCharme.trim()) return;
    const img = { id: genId(), title: titleCharme || "WS Charme", url: urlCharme.trim(), alt: titleCharme };
    updateField("charmeImages", [...(content.charmeImages || []), img]);
    setTitleCharme(""); setUrlCharme("");
  };

  const removeCharme = (id: string) => {
    updateField("charmeImages", content.charmeImages.filter((g) => g.id !== id));
  };

  const addFlat = () => {
    if (!urlFlat.trim()) return;
    const img = { id: genId(), title: titleFlat || "Flat Master", url: urlFlat.trim(), alt: titleFlat };
    updateField("flatImages", [...(content.flatImages || []), img]);
    setTitleFlat(""); setUrlFlat("");
  };

  const removeFlat = (id: string) => {
    updateField("flatImages", content.flatImages?.filter((g) => g.id !== id) || []);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div style={GLASS} className="p-6">
        <SectionLabel>Galeria Unidade CENTRAL</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0.75rem", marginBottom: "1rem" }}>
          <Field label="Título" value={titleCentral} onChange={setTitleCentral} placeholder="Ex: Suíte Luxo" />
          <ImageUpload label="Imagem" value={urlCentral} onChange={setUrlCentral} />
        </div>
        <button type="button" style={BTN_GOLD} onClick={addCentral} disabled={!urlCentral.trim()}>
          <Plus size={15} /> Adicionar ao Carrossel Central
        </button>

        {/* Fotos estáticas lado a lado */}
        <div style={{ marginTop: "1.5rem" }}>
          <SectionLabel>Fotos Estáticas (Abaixo do Carrossel)</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <ImageUpload label="Foto Esquerda" value={content.centralStatic1Url || ""} onChange={(v) => updateField("centralStatic1Url", v)} />
            <ImageUpload label="Foto Direita" value={content.centralStatic2Url || ""} onChange={(v) => updateField("centralStatic2Url", v)} />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {(content.centralImages || []).map((img) => (
            <div key={img.id} className="relative group rounded-lg overflow-hidden h-32">
              <img src={img.url} className="w-full h-full object-cover" />
              <button type="button" onClick={(e) => { e.preventDefault(); removeCentral(img.id); }} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors z-10">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Galeria Unidade CHARME</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0.75rem", marginBottom: "1rem" }}>
          <Field label="Título" value={titleCharme} onChange={setTitleCharme} placeholder="Ex: Ofurô Privativo" />
          <ImageUpload label="Imagem" value={urlCharme} onChange={setUrlCharme} />
        </div>
        <button type="button" style={BTN_GOLD} onClick={addCharme} disabled={!urlCharme.trim()}>
          <Plus size={15} /> Adicionar ao Carrossel Charme
        </button>

        {/* Fotos estáticas lado a lado */}
        <div style={{ marginTop: "1.5rem" }}>
          <SectionLabel>Fotos Estáticas (Abaixo do Carrossel)</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <ImageUpload label="Foto Esquerda" value={content.charmeStatic1Url || ""} onChange={(v) => updateField("charmeStatic1Url", v)} />
            <ImageUpload label="Foto Direita" value={content.charmeStatic2Url || ""} onChange={(v) => updateField("charmeStatic2Url", v)} />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {(content.charmeImages || []).map((img) => (
            <div key={img.id} className="relative group rounded-lg overflow-hidden h-32">
              <img src={img.url} className="w-full h-full object-cover" />
              <button type="button" onClick={(e) => { e.preventDefault(); removeCharme(img.id); }} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors z-10">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Galeria Unidade FLAT MASTER</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0.75rem", marginBottom: "1rem" }}>
          <Field label="Título" value={titleFlat} onChange={setTitleFlat} placeholder="Ex: Terraço Privativo" />
          <ImageUpload label="Imagem" value={urlFlat} onChange={setUrlFlat} />
        </div>
        <button type="button" style={BTN_GOLD} onClick={addFlat} disabled={!urlFlat.trim()}>
          <Plus size={15} /> Adicionar ao Carrossel Flat Master
        </button>

        {/* Fotos estáticas lado a lado */}
        <div style={{ marginTop: "1.5rem" }}>
          <SectionLabel>Fotos Estáticas (Abaixo do Carrossel)</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <ImageUpload label="Foto Esquerda" value={content.flatStatic1Url || ""} onChange={(v) => updateField("flatStatic1Url", v)} />
            <ImageUpload label="Foto Direita" value={content.flatStatic2Url || ""} onChange={(v) => updateField("flatStatic2Url", v)} />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {(content.flatImages || []).map((img) => (
            <div key={img.id} className="relative group rounded-lg overflow-hidden h-32">
              <img src={img.url} className="w-full h-full object-cover" alt={img.alt} />
              <button type="button" onClick={(e) => { e.preventDefault(); removeFlat(img.id); }} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors z-10">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const EMPTY_ACOM: Omit<Accommodation, "id"> = { title: "", description: "", price: 0, imageUrl: "", imageAlt: "", visible: true };

function TabAcomodacoes() {
  const { content, updateField } = useSiteContent();
  const [form, setForm] = useState<Omit<Accommodation, "id">>({ ...EMPTY_ACOM });
  const [editingId, setEditingId] = useState<string | null>(null);

  const save = () => {
    if (!form.title.trim()) return;
    if (editingId) {
      updateField("accommodations", content.accommodations.map((a) => a.id === editingId ? { ...a, ...form } : a));
      setEditingId(null);
    } else {
      updateField("accommodations", [...content.accommodations, { id: genId(), ...form }]);
    }
    setForm({ ...EMPTY_ACOM });
  };

  const startEdit = (a: Accommodation) => {
    setEditingId(a.id);
    setForm({ title: a.title, description: a.description, price: a.price, imageUrl: a.imageUrl, imageAlt: a.imageAlt, visible: a.visible });
  };

  const cancel = () => { setEditingId(null); setForm({ ...EMPTY_ACOM }); };
  const remove = (id: string) => updateField("accommodations", content.accommodations.filter((a) => a.id !== id));
  const toggleVisible = (id: string) => updateField("accommodations", content.accommodations.map((a) => a.id === id ? { ...a, visible: !a.visible } : a));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={GLASS} className="p-6">
        <SectionLabel>{editingId ? "Editar Acomodacao" : "Adicionar Acomodacao"}</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
            <Field label="Titulo" value={form.title} onChange={(v) => setForm((p) => ({ ...p, title: v }))} placeholder="Ex: Suite Premium" />
            <Field label="Preco por diaria (R$)" value={form.price} onChange={(v) => setForm((p) => ({ ...p, price: Number(v) }))} type="number" placeholder="280" />
          </div>
          <Field label="Descricao" value={form.description} onChange={(v) => setForm((p) => ({ ...p, description: v }))} textarea />
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0.75rem" }}>
            <ImageUpload label="Foto da Acomodacao" value={form.imageUrl} onChange={(v) => setForm((p) => ({ ...p, imageUrl: v }))} />
            <Field label="Alt da foto (descrição para acessibilidade)" value={form.imageAlt} onChange={(v) => setForm((p) => ({ ...p, imageAlt: v }))} />
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.6rem", marginTop: "1rem" }}>
          <button type="button" style={BTN_GOLD} onClick={save} disabled={!form.title.trim()}>
            <Check size={15} /> {editingId ? "Salvar Edicao" : "Adicionar"}
          </button>
          {editingId && <button type="button" style={BTN_GHOST} onClick={cancel}><X size={15} /> Cancelar</button>}
        </div>
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Acomodacoes Cadastradas ({content.accommodations.length})</SectionLabel>
        {content.accommodations.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2.5rem 0", color: "rgba(255,255,255,0.25)" }}>
            <Hotel size={36} style={{ margin: "0 auto 0.75rem", opacity: 0.4 }} />
            <p style={{ fontSize: "0.85rem" }}>Nenhuma acomodacao cadastrada ainda.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {content.accommodations.map((a) => (
              <div key={a.id} style={{ display: "flex", gap: "0.75rem", background: "rgba(255,255,255,0.03)", border: editingId === a.id ? `1px solid ${GOLD}` : "1px solid rgba(255,255,255,0.07)", borderRadius: "0.6rem", padding: "0.8rem", opacity: a.visible ? 1 : 0.45 }}>
                {a.imageUrl && (
                  <div style={{ width: 72, height: 54, borderRadius: "0.4rem", overflow: "hidden", flexShrink: 0 }}>
                    <img src={a.imageUrl} alt={a.imageAlt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: "#fff", fontWeight: 600, fontSize: "0.88rem" }}>{a.title}</p>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", marginTop: 2 }}>{a.description.slice(0, 80)}{a.description.length > 80 ? "..." : ""}</p>
                  <p style={{ color: GOLD, fontSize: "0.8rem", fontWeight: 700, marginTop: 4 }}>R$ {a.price}/diaria</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
                  <button type="button" onClick={() => toggleVisible(a.id)} style={{ background: "none", border: "none", color: a.visible ? GOLD : "rgba(255,255,255,0.3)", cursor: "pointer", padding: 4 }}>
                    {a.visible ? <Eye size={15} /> : <EyeOff size={15} />}
                  </button>
                  <button type="button" onClick={() => startEdit(a)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", padding: 4 }}>
                    <Edit3 size={15} />
                  </button>
                  <button type="button" onClick={() => remove(a.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: 4 }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const EMPTY_SEC: Omit<DynamicSection, "id" | "order"> = { title: "", subtitle: "", text: "", imageUrl: "", imageAlt: "", visible: true };

function TabSecoes() {
  const { content, updateField } = useSiteContent();
  const [form, setForm] = useState<Omit<DynamicSection, "id" | "order">>({ ...EMPTY_SEC });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const save = () => {
    if (!form.title.trim()) return;
    if (editingId) {
      updateField("dynamicSections", content.dynamicSections.map((s) => s.id === editingId ? { ...s, ...form } : s));
      setEditingId(null);
    } else {
      updateField("dynamicSections", [...content.dynamicSections, { id: genId(), order: content.dynamicSections.length, ...form }]);
    }
    setForm({ ...EMPTY_SEC });
  };

  const startEdit = (s: DynamicSection) => { setEditingId(s.id); setExpanded(s.id); setForm({ title: s.title, subtitle: s.subtitle, text: s.text, imageUrl: s.imageUrl, imageAlt: s.imageAlt, visible: s.visible }); };
  const cancel = () => { setEditingId(null); setForm({ ...EMPTY_SEC }); };
  const remove = (id: string) => updateField("dynamicSections", content.dynamicSections.filter((s) => s.id !== id));
  const toggleVis = (id: string) => updateField("dynamicSections", content.dynamicSections.map((s) => s.id === id ? { ...s, visible: !s.visible } : s));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={GLASS} className="p-6">
        <SectionLabel>{editingId ? "Editando Secao" : "Adicionar Nova Secao"}</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
            <Field label="Titulo" value={form.title} onChange={(v) => setForm((p) => ({ ...p, title: v }))} />
            <Field label="Subtitulo" value={form.subtitle} onChange={(v) => setForm((p) => ({ ...p, subtitle: v }))} />
          </div>
          <Field label="Texto" value={form.text} onChange={(v) => setForm((p) => ({ ...p, text: v }))} textarea />
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0.75rem" }}>
            <ImageUpload label="Imagem da Secao" value={form.imageUrl} onChange={(v) => setForm((p) => ({ ...p, imageUrl: v }))} />
            <Field label="Alt imagem (acessibilidade)" value={form.imageAlt} onChange={(v) => setForm((p) => ({ ...p, imageAlt: v }))} />
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.6rem", marginTop: "1rem" }}>
          <button type="button" style={BTN_GOLD} onClick={save} disabled={!form.title.trim()}>
            <Check size={15} /> {editingId ? "Salvar" : "Adicionar"}
          </button>
          {editingId && <button type="button" style={BTN_GHOST} onClick={cancel}><X size={15} /> Cancelar</button>}
        </div>
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Secoes Criadas ({content.dynamicSections.length})</SectionLabel>
        {content.dynamicSections.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2.5rem 0", color: "rgba(255,255,255,0.25)" }}>
            <FileText size={36} style={{ margin: "0 auto 0.75rem", opacity: 0.4 }} />
            <p style={{ fontSize: "0.85rem" }}>Nenhuma secao criada ainda.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {content.dynamicSections.map((sec) => (
              <div key={sec.id} style={{ background: "rgba(255,255,255,0.03)", border: editingId === sec.id ? `1px solid ${GOLD}` : "1px solid rgba(255,255,255,0.07)", borderRadius: "0.6rem", overflow: "hidden", opacity: sec.visible ? 1 : 0.45 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: sec.visible ? GOLD : "#555", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ color: "#fff", fontSize: "0.85rem", fontWeight: 600 }}>{sec.title}</p>
                    {sec.subtitle && <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.72rem" }}>{sec.subtitle}</p>}
                  </div>
                  <button type="button" onClick={() => setExpanded(expanded === sec.id ? null : sec.id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", padding: 4 }}>
                    {expanded === sec.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  <button type="button" onClick={() => toggleVis(sec.id)} style={{ background: "none", border: "none", color: sec.visible ? GOLD : "rgba(255,255,255,0.3)", cursor: "pointer", padding: 4 }}>
                    {sec.visible ? <Eye size={15} /> : <EyeOff size={15} />}
                  </button>
                  <button type="button" onClick={() => startEdit(sec)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", padding: 4 }}>
                    <Edit3 size={15} />
                  </button>
                  <button type="button" onClick={() => remove(sec.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: 4 }}>
                    <Trash2 size={15} />
                  </button>
                </div>
                <AnimatePresence>
                  {expanded === sec.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} style={{ overflow: "hidden" }}>
                      <div style={{ padding: "0 0.75rem 0.75rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem", marginTop: "0.6rem", lineHeight: 1.7 }}>{sec.text}</p>
                        {sec.imageUrl && (
                          <div style={{ marginTop: "0.6rem", width: 120, height: 80, borderRadius: "0.4rem", overflow: "hidden" }}>
                            <img src={sec.imageUrl} alt={sec.imageAlt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function buildFNRH(c: Checkin): string {
  const NA = "[Preencher no Balcao]";
  const checkinDate = c.checkin_date ?? c.checkin ?? NA;
  const checkoutDate = c.checkout ?? NA;
  const catLabel = c.category === "central" ? "WS Central" : c.category === "charme" ? "WS Charme" : (c.room ?? NA);

  const headers = ["FICHA NACIONAL DE REGISTRO DE HOSPEDES (FNRH)", "WS Hotel — Ribeiraozinho MT | +55 66 99602-6736", "", "CAMPO", "DADO"];
  const rows: [string, string][] = [
    ["Nome Completo", c.name ?? NA], ["CPF / Passaporte", c.cpf ?? c.document ?? NA], ["Data de Nascimento", c.birthdate ?? NA],
    ["Genero", c.gender ?? NA], ["Nacionalidade", c.nationality ?? NA], ["Profissao", c.profession ?? NA],
    ["Endereco Completo", c.address ?? NA], ["Telefone / Contato", c.phone ?? NA], ["Procedencia (Cidade de Origem)", c.last_place ?? NA],
    ["Destino (Proxima Cidade)", c.next_place ?? NA], ["Motivo da Viagem", c.trip_reason ?? NA], ["Meio de Transporte", c.transport ?? NA],
    ["Data Check-in", checkinDate], ["Data Check-out", checkoutDate], ["Acomodacao / Quarto", catLabel],
    ["Numero de Hospedes", c.guests ?? "1"], ["Total Estimado (R$)", "Valores a Consultar"], ["Registrado em", c.submittedAt ?? NA],
  ];

  const BOM = "\uFEFF"; const sep = ";"; const q = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines: string[] = [...headers.map((h) => q(h)), "", rows.map(([campo, dado]) => `${q(campo)}${sep}${q(dado)}`).join("\n")];
  return BOM + lines.join("\n");
}

function downloadFNRH(c: Checkin) {
  const csv = buildFNRH(c);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const safeName = (c.name ?? "hospede").replace(/\s+/g, "-").toLowerCase();
  const date = c.checkin_date ?? c.checkin ?? new Date().toISOString().slice(0, 10);
  a.download = `FNRH-${safeName}-${date}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function TabCheckins() {
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCheckins = async () => {
      const { data, error } = await supabase.from('checkins').select('*').order('createdAt', { ascending: false });
      if (data) {
        setCheckins(data.map((d: any) => ({
          id: d.id.toString(),
          name: d.name,
          checkin: d.checkin,
          checkout: d.checkout,
          checkin_date: d.checkinDate,
          category: d.category,
          room: d.room,
          guests: d.guests,
          submittedAt: d.submittedAt,
          cpf: d.cpf,
          birthdate: d.birthdate,
          gender: d.gender,
          nationality: d.nationality,
          profession: d.profession,
          address: d.address,
          document: d.document,
          last_place: d.lastPlace,
          next_place: d.nextPlace,
          trip_reason: d.tripReason,
          transport: d.transport,
          phone: d.phone,
          estimatedTotal: null,
          createdAt: d.createdAt
        })));
      }
      setLoading(false);
    };
    fetchCheckins();

    const sub = supabase.channel('checkins_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'checkins' }, () => {
        fetchCheckins();
      })
      .subscribe();

    return () => { supabase.removeChannel(sub); };
  }, []);

  const filtered = checkins.filter((c) => {
    const q = search.toLowerCase();
    return (c.name?.toLowerCase().includes(q) || c.cpf?.toLowerCase().includes(q) || c.category?.toLowerCase().includes(q) || (c.checkin_date ?? c.checkin ?? "").includes(q) || (c.checkout ?? "").includes(q));
  });

  const exportTodosCSV = useCallback(() => {
    const BOM = "\uFEFF"; const NA = "[Preencher no Balcao]";
    const headers = ["Nome Completo", "CPF", "Nascimento", "Genero", "Nacionalidade", "Profissao", "Endereco", "Telefone", "Procedencia", "Destino", "Motivo", "Transporte", "Check-in", "Check-out", "Acomodacao", "Hospedes", "Total", "Registrado"];
    const rows = filtered.map((c) => [c.name ?? NA, c.cpf ?? c.document ?? NA, c.birthdate ?? NA, c.gender ?? NA, c.nationality ?? NA, c.profession ?? NA, c.address ?? NA, c.phone ?? NA, c.last_place ?? NA, c.next_place ?? NA, c.trip_reason ?? NA, c.transport ?? NA, c.checkin_date ?? c.checkin ?? NA, c.checkout ?? NA, c.category === "central" ? "WS Central" : c.category === "charme" ? "WS Charme" : (c.room ?? NA), c.guests ?? "1", c.estimatedTotal != null ? "A Consultar" : NA, c.submittedAt ?? NA]);
    const q = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = [headers, ...rows].map((row) => row.map(q).join(";")).join("\n");
    const blob = new Blob([BOM + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FNRH-todos-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }, [filtered]);

  const [copied, setCopied] = useState(false);
  const deleteCheckin = async (id: string) => { if (window.confirm("Excluir registro?")) await supabase.from('checkins').delete().eq('id', id); };
  const handleCopyLink = useCallback(() => { const url = `${window.location.origin}/#checkin`; navigator.clipboard.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); }); }, []);

  return (
    <div style={GLASS} className="p-6">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.1rem", flexWrap: "wrap", gap: "0.75rem" }}>
        <div><SectionLabel>Registro de Hospedes — FNRH</SectionLabel></div>
        <div style={{ display: "flex", gap: "0.55rem" }}>
          <button type="button" onClick={handleCopyLink} style={{ ...BTN_GHOST, color: copied ? "#22c55e" : "rgba(255,255,255,0.65)" }}>
            {copied ? <Check size={14} /> : <Link2 size={14} />} {copied ? "Copiado!" : "Copiar Link"}
          </button>
          {checkins.length > 0 && <button type="button" style={BTN_GOLD} onClick={exportTodosCSV}><FileSpreadsheet size={15} /> Exportar Todos</button>}
        </div>
      </div>
      <div style={{ position: "relative", marginBottom: "1.2rem" }}>
        <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "rgba(169,146,125,0.6)" }} />
        <input type="text" placeholder="Buscar por nome, CPF..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ ...INPUT, paddingLeft: "2.2rem" }} />
      </div>
      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem 0", color: "rgba(255,255,255,0.3)" }}><Loader2 size={28} style={{ margin: "0 auto", animation: "spin 1s linear infinite" }} /></div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem 0", color: "rgba(255,255,255,0.25)" }}><BookOpen size={36} style={{ margin: "0 auto", opacity: 0.4 }} /><p>Nenhum hospede encontrado.</p></div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(169,146,125,0.25)" }}>
                {["Nome", "CPF/Doc", "Check-in", "Acomodacao", "Acoes"].map(h => <th key={h} style={{ textAlign: "left", padding: "0.6rem", color: GOLD }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, idx) => (
                <tr key={c.id} style={{ background: idx % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
                  <td style={{ padding: "0.6rem", color: "#fff" }}>{c.name}</td>
                  <td style={{ padding: "0.6rem", color: "rgba(255,255,255,0.55)" }}>{c.cpf ?? c.document ?? "—"}</td>
                  <td style={{ padding: "0.6rem", color: "rgba(255,255,255,0.7)" }}>{c.checkin_date ?? c.checkin ?? "—"}</td>
                  <td style={{ padding: "0.6rem", color: GOLD }}>{c.category || c.room || "—"}</td>
                  <td style={{ padding: "0.6rem", display: "flex", gap: "4px" }}>
                    <button onClick={() => downloadFNRH(c)} style={{ ...BTN_GHOST, padding: "4px 8px" }}><FileSpreadsheet size={13} /></button>
                    <button onClick={() => deleteCheckin(c.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer" }}><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function TabConfig() {
  const { content, updateField } = useSiteContent();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div style={GLASS} className="p-6">
        <SectionLabel>WhatsApp da Recepção</SectionLabel>
        <Field
          label="Número completo (somente dígitos, com DDI 55)"
          value={content.wsWhatsapp || ""}
          onChange={(v) => updateField("wsWhatsapp", v.replace(/\D/g, ""))}
          placeholder="5566996026736"
        />
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Selo do Rodapé</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <ImageUpload label="Imagem do Selo" value={content.footerSealUrl || ""} onChange={(v) => updateField("footerSealUrl", v)} />
          <Field label="Link do selo" value={content.footerSealLink || ""} onChange={(v) => updateField("footerSealLink", v)} />
        </div>
      </div>

      <div style={GLASS} className="p-6">
        <SectionLabel>Descrições no Formulário</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Field label="Descrição WS Central" value={content.centralDescription || ""} onChange={(v) => updateField("centralDescription", v)} textarea />
          <Field label="Descrição WS Charme" value={content.charmeDescription || ""} onChange={(v) => updateField("charmeDescription", v)} textarea />
        </div>
      </div>

      {/* ==================== MÓDULO: CAFÉ DA MANHÃ ==================== */}
      <div className="p-6" style={{ ...GLASS, marginTop: "2rem" }}>
        <SectionLabel>☕ Café da Manhã</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Field
            label="Título Principal"
            value={(content as any).breakfastTitle || ""}
            onChange={(v) => (updateField as any)("breakfastTitle", v)}
            placeholder="Ex: O Sabor de uma Manhã Inesquecível"
          />
          <Field
            label="Subtítulo (Dourado)"
            value={(content as any).breakfastSubtitle || ""}
            onChange={(v) => (updateField as any)("breakfastSubtitle", v)}
            placeholder="Ex: O DESPERTAR DOS SENTIDOS"
          />
          <Field
            label="Texto Descritivo do Café"
            value={(content as any).breakfastDescription || ""}
            onChange={(v) => (updateField as any)("breakfastDescription", v)}
            textarea
          />

          {/* ── Foto Estática ── */}
          <div style={{ marginTop: "0.5rem", padding: "1rem", borderRadius: "12px", background: "rgba(169,146,125,0.07)", border: "1px solid rgba(169,146,125,0.18)" }}>
            <p style={{ color: GOLD, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              📷 Foto Estática (ao lado do texto)
            </p>
            
            
            {(content as any).breakfastStaticImage && (
              <img
                src={(content as any).breakfastStaticImage}
                alt="Preview foto estática"
                style={{ marginTop: "0.75rem", width: "100%", maxHeight: "160px", objectFit: "cover", borderRadius: "10px", border: "1px solid rgba(169,146,125,0.3)" }}
              />
            )}
          </div>

          {/* ── Carrossel ── */}
          <div style={{ marginTop: "0.5rem", padding: "1rem", borderRadius: "12px", background: "rgba(169,146,125,0.07)", border: "1px solid rgba(169,146,125,0.18)" }}>
            <p style={{ color: GOLD, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              🎠 Carrossel de Fotos (abaixo do texto)
            </p>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.72rem", marginBottom: "0.75rem" }}>
              Adicione os links das fotos que vão girar automaticamente no carrossel. Use PNG para melhor qualidade. Recomendado: 3 a 6 fotos.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "0.75rem" }}>
              {((content as any).breakfastCarouselImages || []).map((url: string, index: number) => (
                <div key={index} style={{ display: "flex", flexDirection: "column", gap: "0.4rem", padding: "0.75rem", borderRadius: "10px", background: "rgba(0,0,0,0.15)", border: "1px solid rgba(169,146,125,0.12)" }}>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-end" }}>
                    <div style={{ flex: 1 }}>
                      <Field
                        label={`Foto ${index + 1} do Carrossel`}
                        value={url}
                        onChange={(v) => {
                          const arr = [...((content as any).breakfastCarouselImages || [])];
                          arr[index] = v;
                          (updateField as any)("breakfastCarouselImages", arr);
                        }}
                        placeholder="https://i.postimg.cc/... (PNG recomendado)"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const arr = [...((content as any).breakfastCarouselImages || [])];
                        arr.splice(index, 1);
                        (updateField as any)("breakfastCarouselImages", arr);
                      }}
                      style={{ ...BTN_GHOST, color: "#ef4444", borderColor: "rgba(239,68,68,0.3)", padding: "0 1rem", height: "35px", marginBottom: "2px", flexShrink: 0 }}
                    >
                      Remover
                    </button>
                  </div>
                  {url && (
                    <img
                      src={url}
                      alt={`Preview carrossel ${index + 1}`}
                      style={{ width: "100%", maxHeight: "120px", objectFit: "cover", borderRadius: "8px", border: "1px solid rgba(169,146,125,0.25)" }}
                    />
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                (updateField as any)("breakfastCarouselImages", [
                  ...((content as any).breakfastCarouselImages || []),
                  "",
                ])
              }
              style={BTN_GHOST}
            >
              + Adicionar Foto ao Carrossel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabEventos() {
  const { content, updateField } = useSiteContent();
  const imgs: string[] = (content as any).eventsImages || [];

  const updateImg = (index: number, val: string) => {
    const arr = [...imgs]; arr[index] = val;
    (updateField as any)("eventsImages", arr);
  };
  const removeImg = (index: number) => {
    const arr = [...imgs]; arr.splice(index, 1);
    (updateField as any)("eventsImages", arr);
  };
  const addImg = () => (updateField as any)("eventsImages", [...imgs, ""]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

      {/* ── Textos ── */}
      <div style={GLASS} className="p-6">
        <SectionLabel>🎉 Textos da Seção Eventos</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.5rem" }}>
          <Field
            label="Subtítulo Dourado (acima do título)"
            value={(content as any).eventsSubtitle || ""}
            onChange={(v) => (updateField as any)("eventsSubtitle", v)}
            placeholder="Ex: CELEBRE CONOSCO"
          />
          <Field
            label="Título Principal"
            value={(content as any).eventsTitle || ""}
            onChange={(v) => (updateField as any)("eventsTitle", v)}
            placeholder="Ex: Eventos & Momentos Especiais"
          />
          <Field
            label="Descrição (parágrafo abaixo do título)"
            value={(content as any).eventsDescription || ""}
            onChange={(v) => (updateField as any)("eventsDescription", v)}
            textarea
            placeholder="Ex: O WS Hotel oferece espaços acolhedores para reuniões, confraternizações e celebrações..."
          />
        </div>
      </div>

      {/* ── Fotos do Carrossel ── */}
      <div style={GLASS} className="p-6">
        <SectionLabel>📸 Fotos do Carrossel de Eventos</SectionLabel>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.73rem", marginBottom: "1.25rem", lineHeight: 1.6 }}>
          Cole o link (URL) de cada foto. Use imagens em formato <strong style={{ color: GOLD }}>PNG</strong> para melhor qualidade.
          Recomendado: 4 a 8 fotos. O carrossel troca automaticamente a cada 5 segundos.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1rem" }}>
          {imgs.map((url, i) => (
            <div
              key={i}
              style={{
                padding: "1rem",
                borderRadius: "12px",
                background: "rgba(0,0,0,0.18)",
                border: "1px solid rgba(169,146,125,0.14)",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              {/* Número + campo + botão remover */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span
                  style={{
                    minWidth: 26, height: 26, borderRadius: "50%",
                    background: "rgba(169,146,125,0.18)",
                    color: GOLD, fontSize: "0.72rem", fontWeight: 700,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                <div style={{ flex: 1 }}>
                  <Field
                    label={`URL da Foto ${i + 1}`}
                    value={url}
                    onChange={(v) => updateImg(i, v)}
                    placeholder="https://i.postimg.cc/... (PNG recomendado)"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeImg(i)}
                  style={{
                    ...BTN_GHOST,
                    color: "#ef4444",
                    borderColor: "rgba(239,68,68,0.3)",
                    padding: "0 0.9rem",
                    height: 34,
                    flexShrink: 0,
                    marginBottom: 2,
                    fontSize: "0.75rem",
                  }}
                >
                  Remover
                </button>
              </div>

              {/* Preview ao vivo */}
              {url.trim() && (
                <div style={{ position: "relative" }}>
                  <img
                    src={url}
                    alt={`Preview evento ${i + 1}`}
                    style={{
                      width: "100%",
                      height: 140,
                      objectFit: "cover",
                      borderRadius: 10,
                      border: `1px solid rgba(169,146,125,0.3)`,
                      display: "block",
                    }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                  <span
                    style={{
                      position: "absolute", top: 8, left: 8,
                      background: "rgba(0,0,0,0.55)", color: GOLD,
                      fontSize: "0.65rem", fontWeight: 700,
                      padding: "2px 8px", borderRadius: 6,
                      letterSpacing: "0.08em", textTransform: "uppercase",
                    }}
                  >
                    Foto {i + 1}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <button type="button" onClick={addImg} style={BTN_GOLD}>
          <Plus size={14} /> Adicionar Foto ao Carrossel
        </button>

        {imgs.length > 0 && (
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.7rem", marginTop: "0.75rem" }}>
            {imgs.filter(Boolean).length} foto{imgs.filter(Boolean).length !== 1 ? "s" : ""} adicionada{imgs.filter(Boolean).length !== 1 ? "s" : ""}
            {imgs.filter(Boolean).length < 4 && " — adicione pelo menos 4 para um carrossel bonito"}
          </p>
        )}
      </div>

      {/* ── Preview da seção ── */}
      <div style={{ ...GLASS, padding: "1rem 1.5rem" }}>
        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.72rem", lineHeight: 1.6 }}>
          💡 <strong style={{ color: GOLD }}>Dica:</strong> Após salvar, role até a seção <em>Eventos & Momentos Especiais</em> no site para ver as fotos atualizadas no carrossel.
          O carrossel troca de foto a cada 5 segundos e pausa ao passar o mouse.
        </p>
      </div>
    </div>
  );
}

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "site",       label: "Site / Hero",    icon: <LayoutDashboard size={15} /> },
  { id: "sobre",      label: "Sobre",          icon: <BookOpen size={15} /> },
  { id: "galeria",    label: "Galeria",        icon: <Grid3X3 size={15} /> },
  { id: "acomodacoes",label: "Acomodacoes",    icon: <Hotel size={15} /> },
  { id: "eventos",    label: "Eventos",        icon: <CalendarDays size={15} /> },
  { id: "secoes",     label: "Novas Secoes",   icon: <FileText size={15} /> },
  { id: "checkins",   label: "Check-ins",      icon: <Star size={15} /> },
  { id: "config",     label: "Configuracoes",  icon: <Settings size={15} /> },
];

export default function AdminPage() {
  const { isAdminLoggedIn, logoutAdmin, saveContent, isSaving } = useSiteContent();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<Tab>("site");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  useEffect(() => {
    if (!isAdminLoggedIn) navigate("/admin/login");
  }, [isAdminLoggedIn, navigate]);

  const handleSave = async () => {
    setSaveStatus("saving");
    try {
      await saveContent();
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2800);
    } catch {
      setSaveStatus("error");
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  if (!isAdminLoggedIn) return null;

  const saveLabel = saveStatus === "saving" ? "Salvando..." : saveStatus === "saved" ? "Salvo com sucesso!" : saveStatus === "error" ? "Erro ao salvar" : "SALVAR ALTERACOES";
  const saveBg = saveStatus === "saved" ? "linear-gradient(135deg,#16a34a,#15803d)" : saveStatus === "error" ? "linear-gradient(135deg,#dc2626,#b91c1c)" : `linear-gradient(135deg,${GOLD},${GOLD2})`;

  return (
    <div style={{ minHeight: "100vh", background: DARK_BG, position: "relative" }}>
      <div style={{ position: "fixed", inset: 0, opacity: 0.04, pointerEvents: "none", backgroundImage: "repeating-linear-gradient(45deg,#286B43 0,#286B43 1px,transparent 0,transparent 50%)", backgroundSize: "20px 20px", zIndex: 0 }} />

      <header style={{ position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.85rem 1.5rem", background: "rgba(26,24,22,0.92)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "1px solid rgba(169,146,125,0.22)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
          <span style={{ fontFamily: "Playfair Display, serif", fontSize: "1.25rem", color: "#fff", letterSpacing: "0.05em" }}>WS <span style={{ color: GOLD }}>HOTEL</span></span>
          <span style={{ fontSize: "0.62rem", padding: "0.2rem 0.55rem", borderRadius: "999px", background: "rgba(169,146,125,0.18)", color: GOLD, border: `1px solid rgba(169,146,125,0.35)`, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>Admin</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <a href="/" style={{ ...BTN_GHOST, textDecoration: "none", fontSize: "0.78rem", padding: "0.4rem 0.85rem" }}><Eye size={13} /> Ver Site</a>
          <button type="button" style={{ ...BTN_GHOST, color: "#ef4444", borderColor: "rgba(239,68,68,0.28)", fontSize: "0.78rem", padding: "0.4rem 0.85rem" }} onClick={() => { logoutAdmin(); navigate("/"); }}><LogOut size={13} /> Sair</button>
        </div>
      </header>

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "2rem 1rem 8rem", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontFamily: "Playfair Display, serif", color: "#fff", fontSize: "1.75rem", fontWeight: 700 }}>Painel Administrativo</h1>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.82rem", marginTop: "0.3rem" }}>Gerencie o conteudo do site WS Hotel em tempo real.</p>
        </div>

        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {TABS.map((tab) => (
            <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} style={{ display: "flex", alignItems: "center", gap: "0.45rem", padding: "0.55rem 1rem", borderRadius: "0.6rem", fontSize: "0.8rem", fontWeight: 500, cursor: "pointer", transition: "all 0.2s", border: activeTab === tab.id ? `1px solid rgba(169,146,125,0.7)` : "1px solid rgba(255,255,255,0.08)", background: activeTab === tab.id ? "rgba(169,146,125,0.14)" : "rgba(255,255,255,0.03)", color: activeTab === tab.id ? GOLD : "rgba(255,255,255,0.5)" }}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            {activeTab === "site" && <TabSite />}
            {activeTab === "sobre" && <TabSobre />}
            {activeTab === "galeria" && <TabGaleria />}
            {activeTab === "acomodacoes" && <TabAcomodacoes />}
            {activeTab === "eventos" && <TabEventos />}
            {activeTab === "secoes" && <TabSecoes />}
            {activeTab === "checkins" && <TabCheckins />}
            {activeTab === "config" && <TabConfig />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ position: "fixed", bottom: "1.5rem", right: "1.5rem", zIndex: 200 }}>
        <motion.button type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={handleSave} disabled={saveStatus === "saving" || isSaving} style={{ display: "flex", alignItems: "center", gap: "0.55rem", padding: "0.85rem 1.5rem", borderRadius: "1rem", border: "1px solid rgba(169,146,125,0.35)", background: saveBg, color: "#fff", fontSize: "0.82rem", fontWeight: 700, cursor: saveStatus === "saving" ? "not-allowed" : "pointer", boxShadow: "0 8px 32px rgba(0,0,0,0.45), 0 0 0 1px rgba(169,146,125,0.2)", letterSpacing: "0.04em" }}>
          {saveStatus === "saving" ? <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> : saveStatus === "saved" ? <Check size={16} /> : saveStatus === "error" ? <AlertCircle size={16} /> : <Save size={16} />} {saveLabel}
        </motion.button>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
