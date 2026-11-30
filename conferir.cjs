// Conferência da LP +100 Receitas de Refrigerante Natural de Kombucha (v2, 29/11/2026):
// arquivos que faltam (img, vídeos, fontes), ids, âncoras, checkouts dos 2 planos, TROCAR, seletor do gateway.
//   node conferir.cjs
const fs = require('fs');
process.chdir(__dirname);
const h = fs.readFileSync(process.argv[2] || 'index.html', 'utf8');
const sem = h.replace(/<!--[\s\S]*?-->/g, '');

const refs = new Set();
for (const m of sem.matchAll(/(?:src|poster|href|data-zoom|content)="([^"]+)"/g)) { const u = m[1]; if (u.startsWith('img/') || u.startsWith('fonts/')) refs.add(u); }
for (const m of sem.matchAll(/url\((fonts\/[^)]+)\)/g)) refs.add(m[1]);
const falta = [...refs].filter(r => !fs.existsSync(r));
let peso = 0; for (const r of refs) if (fs.existsSync(r)) peso += fs.statSync(r).size;
console.log('arquivos referenciados:', refs.size, '| faltando:', falta.length ? falta : 'nenhum', '| peso total:', (peso / 1024).toFixed(0), 'KB');

const ids = {};
for (const m of sem.matchAll(/id="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
const dup = Object.entries(ids).filter(([, v]) => v > 1);
console.log('ids duplicados:', dup.length ? dup : 'nenhum');
const precisa = ['planos', 'barra-fixa', 'trilho', 'c-dots', 'c-ant', 'c-prox', 'lb', 'lb-img', 'lb-fechar'];
console.log('ids que os scripts usam e sumiram:', precisa.filter(i => !ids[i]).join(', ') || 'nenhum');
const anc = [...new Set([...sem.matchAll(/href="#([^"]+)"/g)].map(m => m[1]))].filter(a => !ids[a]);
console.log('âncoras sem destino:', anc.length ? anc : 'nenhuma');

const planos = [...sem.matchAll(/data-plano="(\w+)"/g)].map(m => m[1]);
const ck = {}; for (const p of ['basico', 'completo']) ck[p] = (h.match(new RegExp(p + ":\\s*'((?:TROCAR|https?)[^']*)'")) || [])[1];
console.log('\nbotões por plano:', planos.join(', '));
for (const p in ck) console.log(`checkout ${p}:`, ck[p], /^https?:/.test(ck[p]) ? 'ok' : '(AINDA SEM LINK: o botão avisa em vez de ir)');
console.log('seletor do back redirect (pay.wiapy.com):', /a\[href\*="pay\.wiapy\.com"\]/.test(h) ? 'ok' : 'FALTA');

console.log('\nAinda com TROCAR:');
sem.split(/\r?\n/).forEach((l, i) => { if (/TROCAR/.test(l) && !/indexOf\('TROCAR'\)/.test(l)) console.log('  linha ' + (i + 1) + ': ' + l.trim().slice(0, 100)); });
console.log('\ntravessão longo:', (sem.match(/—/g) || []).length || 'nenhum', '| "zero álcool":', /zero álcool/i.test(sem) ? 'ATENÇÃO' : 'não', '| emagrecer:', /emagre/i.test(sem) ? 'ATENÇÃO' : 'não');
