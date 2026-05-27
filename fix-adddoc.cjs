const fs = require('fs');
const files = [
  './src/components/landing/ReservationModal.tsx',
  './src/components/landing/ReservationSection.tsx',
  './src/components/landing/InstagramSection.tsx'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  let code = fs.readFileSync(f, 'utf8');
  
  code = code.replace(/import \{ db \} from "@\/lib\/firebase";\r?\n/g, 'import { supabase } from "@/lib/supabase";\n');
  code = code.replace(/import \{ db \} from "\.\.\/\.\.\/lib\/firebase";\r?\n/g, '');
  code = code.replace(/await addDoc\(collection\(db, "checkins"\), \{/g, 'await supabase.from("checkins").insert({');
  code = code.replace(/serverTimestamp\(\)/g, 'new Date().toISOString()');
  
  fs.writeFileSync(f, code);
});
console.log('Fixed');
