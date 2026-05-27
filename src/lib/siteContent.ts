export interface GalleryImage {
  id: string;
  title: string;
  url: string;
  alt: string;
}

export interface DynamicSection {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
  order: number;
}

export interface Accommodation {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  imageAlt: string;
  visible: boolean;
}

export interface SiteContent {
  logoUrl: string;
  heroImageUrl: string;
  heroAnnouncementActive: boolean;
  heroAnnouncementText: string;
  aboutText: string;
  aboutImageUrl: string;
  loyaltyImageUrl: string;
  galleryImages: GalleryImage[];
 staticImages: GalleryImage[];
  accommodations: Accommodation[];
  centralImages: GalleryImage[];
  charmeImages: GalleryImage[];
  flatImages: [
      { id: "flat-1", title: "Terraço Privativo", url: "https://i.postimg.cc/RV77ySby/IMG-20260429-WA0068.jpg", alt: "Terraço com rede" },
      { id: "flat-2", title: "Sala de Estar", url: "https://i.postimg.cc/bNxxWyF4/IMG-20260429-WA0069.jpg", alt: "Sala de estar ampla" },
      { id: "flat-3", title: "Suíte Master", url: "https://i.postimg.cc/kXQQzJhp/IMG-20260429-WA0070.jpg", alt: "Quarto com cama de casal" },
      { id: "flat-4", title: "Sala de Jantar", url: "https://i.postimg.cc/MK77N6rd/IMG-20260429-WA0071.jpg", alt: "Mesa de jantar e cozinha" }
    ],
  checkinBg: string;
  footerSealUrl: string;
  dynamicSections: DynamicSection[];
  wsWhatsapp: string;
  centralPrice: number;
  charmePrice: number;
  centralDescription: string;
  charmeDescription: string;
  centralStatic1Url: string;
  centralStatic2Url: string;
  charmeStatic1Url: string;
  charmeStatic2Url: string;
  flatStatic1Url: string;
  flatStatic2Url: string;
}

export const DEFAULT_CONTENT: SiteContent = {
  logoUrl: "",
  heroImageUrl: "/images/hero-lobby.webp",
  heroAnnouncementActive: false,
  heroAnnouncementText: "Oferta especial: 20% de desconto nas diarias de segunda a quinta!",
  aboutText: "O WS Hotel nasceu com um proposito simples e verdadeiro: oferecer acolhimento de qualidade para quem passa por Ribeiraozinho - MT. Com duas unidades distintas, o WS Central e o WS Charme, o hotel atende diferentes perfis de hospedes sem abrir mao do mesmo padrao de excelencia. Mais do que dividir espacos, o WS Hotel conecta formas de hospedar, mantendo um unico padrao: qualidade, organizacao e cuidado.",
  aboutImageUrl: "/images/about-exterior.webp",
  loyaltyImageUrl: "/images/loyalty.webp",
  galleryImages: [
    { id: "g1", title: "Quarto WS Charme", url: "/images/gallery-1.webp", alt: "Quarto WS Charme" },
    { id: "g2", title: "Area Comum", url: "/images/gallery-2.webp", alt: "Area comum" },
    { id: "g3", title: "Cafe da Manha", url: "/images/gallery-3.webp", alt: "Cafe da manha" },
    { id: "g4", title: "Quarto WS Central", url: "/images/gallery-4.webp", alt: "Quarto WS Central" },
    { id: "g5", title: "Vista da Propriedade", url: "/images/gallery-5.webp", alt: "Vista da propriedade" },
           { id: "g6", title: "Recepcao", url: "/images/gallery-6.webp", alt: "Recepcao" },
    ],
    carouselImages: [],
     staticImages: [],centralImages: [],
  charmeImages: [],
  flatImages: [],
  accommodations: [
    {
      id: "a1",
      title: "WS Central",
      description: "Praticidade e conforto para quem precisa de agilidade. Quartos funcionais, cafe da manha incluso e Wi-Fi de alta velocidade.",
      price: 180,
      imageUrl: "/images/gallery-4.webp",
      imageAlt: "Quarto WS Central",
      visible: true,
    },
    {
      id: "a2",
      title: "WS Charme",
      description: "Uma experiencia exclusiva para quem busca sofisticacao e tranquilidade. Design cuidadoso, atendimento personalizado e momentos inesqueciveis.",
      price: 280,
      imageUrl: "/images/gallery-1.webp",
      imageAlt: "Quarto WS Charme",
      visible: true,
    },
  ],
  footerSealUrl: "",
  dynamicSections: [],
  wsWhatsapp: "5566996026736",
  centralPrice: 180,
  charmePrice: 280,
  centralDescription: "Praticidade e conforto para quem precisa de agilidade. Quartos funcionais, cafe da manha incluso e Wi-Fi de alta velocidade.",
  charmeDescription: "Uma experiência exclusiva para quem busca sofisticação e tranquilidade. Design cuidadoso, atendimento personalizado e momentos inesquecíveis.",
  checkinBg: "https://i.postimg.cc/qRcyxLKR/IMG-20260413-WA0022.jpg",
  centralStatic1Url: "",
  centralStatic2Url: "",
  charmeStatic1Url: "",
  charmeStatic2Url: "",
  flatStatic1Url: "",
  flatStatic2Url: "",
};
