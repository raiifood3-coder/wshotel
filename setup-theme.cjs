const fs = require('fs');

let css = fs.readFileSync('./src/index.css', 'utf8');

// Update custom colors inside @theme inline
css = css.replace(/--color-gold: #A9927D;/g, '--color-gold: #8B7D6B;\n  --color-nature: #8cc63f;\n  --color-nature-dark: #7ab332;');
css = css.replace(/--color-charcoal: #2C2A29;/g, '--color-charcoal: #333333;');

// Add utilities for text-nature and bg-nature
css += `
/* Estilos Resort Natureza */
.text-nature { color: #8cc63f; }
.bg-nature { background-color: #8cc63f; }
.bg-nature-dark { background-color: #7ab332; }

/* Mascara de Pincel (Brush Stroke) */
.mask-brush {
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg width='100' height='100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,5 Q10,0 20,8 T40,5 T60,10 T80,2 T100,5 L100,95 Q90,100 80,92 T60,95 T40,90 T20,98 T0,95 Z'/%3E%3C/svg%3E");
  -webkit-mask-size: 100% 100%;
  mask-image: url("data:image/svg+xml,%3Csvg width='100' height='100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,5 Q10,0 20,8 T40,5 T60,10 T80,2 T100,5 L100,95 Q90,100 80,92 T60,95 T40,90 T20,98 T0,95 Z'/%3E%3C/svg%3E");
  mask-size: 100% 100%;
}

.mask-brush-heavy {
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg width='100' height='100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M5,0 Q25,15 50,0 T95,0 L100,100 Q75,85 50,100 T5,100 Z'/%3E%3C/svg%3E");
  -webkit-mask-size: 100% 100%;
}
`;

fs.writeFileSync('./src/index.css', css);
console.log('index.css updated');
