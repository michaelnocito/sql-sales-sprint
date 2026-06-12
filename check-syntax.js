// Dev-only: syntax-check the inline script in index.html (node check-syntax.js)
const fs = require('fs');
const html = fs.readFileSync(require('path').join(__dirname, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) { console.error('No inline script found'); process.exit(1); }
try {
  scripts.forEach(src => new Function(src));
  console.log(`OK — ${scripts.length} inline script(s) parse cleanly`);
} catch (e) {
  console.error('SYNTAX ERROR:', e.message);
  process.exit(1);
}
