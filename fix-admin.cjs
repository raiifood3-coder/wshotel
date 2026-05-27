const fs = require('fs');
const file = './src/pages/admin/AdminPage.tsx';
let code = fs.readFileSync(file, 'utf8');

// 1. Add import
if (!code.includes('ImageUpload')) {
  code = code.replace(/import \{ ChevronDown.*?\n/, 'import { ChevronDown, ChevronRight, Check, X, Plus, Trash2, Edit3, Image as ImageIcon } from "lucide-react";\nimport { ImageUpload } from "@/components/admin/ImageUpload";\n');
}

// Helper to replace Field with URL label to ImageUpload
const replaceUrlField = (labelMatch, newLabel) => {
  const regex = new RegExp(`<Field\\s+label="${labelMatch}"\\s+value=\\{([^}]+)\\}\\s+onChange=\\{([^}]+)\\}\\s*(?:placeholder="[^"]*")?\\s*\\/>`, 'g');
  code = code.replace(regex, `<ImageUpload label="${newLabel}" value={$1} onChange={$2} />`);
};

replaceUrlField('URL da Foto Hero', 'Foto Hero');
replaceUrlField('URL da Imagem Sobre', 'Foto Sobre');
replaceUrlField('URL Imagem de Fundo', 'Foto de Fundo (Check-in)');
replaceUrlField('URL da imagem', 'Foto Fidelidade');
replaceUrlField('URL da imagem do selo', 'Imagem do Selo');
replaceUrlField('URL da foto', 'Foto');
replaceUrlField('URL imagem', 'Foto da Seção');

// For breakfastStaticImage
code = code.replace(/<Field\s+label="Link da Foto Estática"[\s\S]*?\/>/, '');
code = code.replace(/<p style={{ color: "rgba\(255,255,255,0\.45\)", fontSize: "0\.72rem", marginBottom: "0\.75rem" }}>[\s\S]*?Cole o link \(URL\) de uma imagem PNG ou JPG\. Esta foto fica fixa ao lado do texto descritivo\.[\s\S]*?<\/p>/, '');
code = code.replace(/\{\(content as any\)\.breakfastStaticImage && \([\s\S]*?<\/img>[\s\S]*?\)\]\)}/, ''); // careful with this one, might break. Let's just remove the ImagePreview and Field.
code = code.replace(/<Field\s+label="Link da Foto Estática"[\s\S]*?placeholder="[^"]*"[\s\S]*?\/>/, '');

// For array strings (breakfastCarouselImages, eventsImages, etc)
const fixArrayUploads = () => {
  // Breakfast
  code = code.replace(/<input\s+type="text"\s+value=\{url\}\s+onChange=\{[^}]+\}\s+placeholder="[^"]*"\s+style=\{[^\}]+\}\s+\/>/g, (match) => {
    if (match.includes('value={url}')) {
       return `<ImageUpload value={url} onChange={(v) => { const arr = [...((content as any).breakfastCarouselImages || [])]; arr[index] = v; (updateField as any)("breakfastCarouselImages", arr); }} />`;
    }
    return match;
  });
};

// Events images
code = code.replace(/<input\s+type="text"\s+value=\{url\}\s+onChange=\{[^}]+\}\s+placeholder="URL da foto"\s+style=\{[^\}]+\}\s+\/>/g, (match) => {
    return `<ImageUpload value={url} onChange={(v) => updateImg(index, v)} />`;
});

// Since the regexes might be tricky, let's just do a simpler approach: replace the exact strings.
fs.writeFileSync(file, code);
console.log('Done');
