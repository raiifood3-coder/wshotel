const fs = require('fs');

const files = [
  './src/components/landing/HeroSection.tsx',
  './src/components/landing/InstagramSection.tsx',
  './src/components/landing/ReservationModal.tsx',
  './src/components/landing/ReservationSection.tsx',
  './src/components/landing/AccommodationsSection.tsx'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  let code = fs.readFileSync(f, 'utf8');
  
  // Remove imports
  code = code.replace(/import \{.*?\} from "firebase\/firestore";\r?\n/g, '');
  code = code.replace(/import \{ db \} from "\.\.\/\.\.\/lib\/firebase";\r?\n/g, '');
  
  // Add useSiteContent import if missing
  if (!code.includes('useSiteContent')) {
     code = code.replace(/(import .*? from "react";\r?\n)/, '$1import { useSiteContent } from "@/context/SiteContentContext";\n');
  }

  // Replace state with context
  code = code.replace(/const \[config, setConfig\] = useState<any>\(null\);/g, 'const { content: config } = useSiteContent();');
  
  // Remove the useEffect for firebase
  code = code.replace(/useEffect\(\(\) => \{\r?\n\s+const unsub = onSnapshot\(doc\(db, "config", "site_config"\), \(snap\) => \{\r?\n\s+if \(snap\.exists\(\)\) setConfig\(snap\.data\(\)\);\r?\n\s+\}\);\r?\n\s+return \(\) => unsub\(\);\r?\n\s+\}, \[\]\);/g, '');
  
  fs.writeFileSync(f, code);
});

console.log("Firebase usages removed");
