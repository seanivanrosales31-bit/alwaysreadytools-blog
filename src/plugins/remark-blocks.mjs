// Fenced blocks that turn into interactive or drawn parts of a post.
//
//   ```calculator
//   slab                      -> live calculator (names in src/lib/calculators.mjs)
//   ```
//
//   ```diagram
//   slab: 20 ft | 20 ft | 4 in | 4.94 cu yd     -> blueprint drawing of a slab with dimension lines
//   caption: text
//   ```
//
//   ```diagram
//   stack: Where the price goes                 -> stacked price bars (values in dollars)
//   row: Label | Direct cost=23291.47 | Overhead=2329.15 | Profit=2794.98
//   marker: Break-even=27949.77
//   caption: text
//   ```
import { renderCalculator } from '../lib/calculators.mjs';
import { fmt } from '../lib/formulas.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parse(src) {
  const out = { rows: [] };
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    const i = line.indexOf(':');
    if (i < 1) continue;
    const key = line.slice(0, i).trim().toLowerCase();
    const val = line.slice(i + 1).trim();
    if (key === 'row') out.rows.push(val);
    else out[key] = val;
  }
  return out;
}

const caption = (c) => (c ? `<figcaption>${esc(c)}</figcaption>` : '');

function slabSvg(spec, cap) {
  const [len = '', wid = '', thick = '', vol = ''] = spec.split('|').map((s) => s.trim());
  // Oblique view, not to scale: front edge = length, receding edge = width, thickness exaggerated.
  const X = 70, Y = 200, L = 340, DX = 150, DY = -100, T = 28;
  const p = (pts) => pts.map(([x, y]) => `${x},${y}`).join(' ');
  const top = [[X, Y], [X + L, Y], [X + L + DX, Y + DY], [X + DX, Y + DY]];
  const front = [[X, Y], [X + L, Y], [X + L, Y + T], [X, Y + T]];
  const side = [[X + L, Y], [X + L + DX, Y + DY], [X + L + DX, Y + DY + T], [X + L, Y + T]];
  const ang = (Math.atan2(DY, DX) * 180) / Math.PI;
  const tick = (x, y) => `<path class="tick" d="M${x - 6},${y + 6} L${x + 6},${y - 6}"/>`;
  // width dimension, offset down-right from the bottom receding edge
  const n = Math.hypot(DX, DY), ox = (-DY / n) * 30, oy = (DX / n) * 30;
  const w1 = [X + L + ox, Y + T + oy], w2 = [X + L + DX + ox, Y + DY + T + oy];
  const wm = [(w1[0] + w2[0]) / 2 + (-DY / n) * 20, (w1[1] + w2[1]) / 2 + (DX / n) * 20];
  const ly = Y + T + 34;
  return `<figure class="diagram diagram-slab">
<svg viewBox="0 0 640 300" role="img" aria-label="${esc(`Slab drawing: ${len} long, ${wid} wide, ${thick} thick${vol ? `, ${vol}` : ''}. Not to scale.`)}">
<defs><pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" class="grid"/></pattern></defs>
<rect width="640" height="300" fill="url(#bp-grid)"/>
<polygon class="face-top" points="${p(top)}"/>
<polygon class="face-front" points="${p(front)}"/>
<polygon class="face-side" points="${p(side)}"/>
${vol ? `<text class="vol" x="${X + (L + DX) / 2}" y="${Y + DY / 2 + 8}" text-anchor="middle">${esc(vol)}</text>` : ''}
<path class="ext" d="M${X},${Y + T + 6} V${ly + 8} M${X + L},${Y + T + 6} V${ly + 8}"/>
<path class="dim" d="M${X},${ly} H${X + L}"/>${tick(X, ly)}${tick(X + L, ly)}
<text class="lbl" x="${X + L / 2}" y="${ly + 30}" text-anchor="middle">${esc(len)}</text>
<path class="ext" d="M${X + L + 4},${Y + T + 6} L${w1[0] + 6},${w1[1] + 9} M${X + L + DX + 4},${Y + DY + T + 6} L${w2[0] + 6},${w2[1] + 9}"/>
<path class="dim" d="M${w1[0]},${w1[1]} L${w2[0]},${w2[1]}"/>${tick(...w1)}${tick(...w2)}
<text class="lbl" x="${wm[0]}" y="${wm[1]}" text-anchor="middle" transform="rotate(${ang.toFixed(1)} ${wm[0]} ${wm[1]})">${esc(wid)}</text>
<path class="ext" d="M${X - 6},${Y} H${X - 34} M${X - 6},${Y + T} H${X - 34}"/>
<path class="dim" d="M${X - 26},${Y} V${Y + T}"/>${tick(X - 26, Y)}${tick(X - 26, Y + T)}
<text class="lbl" x="${X - 34}" y="${Y - 12}" text-anchor="start">${esc(thick)}</text>
</svg>${caption(cap ? cap : 'Not to scale.')}</figure>`;
}

function stackHtml(d) {
  const rows = d.rows.map((r) => {
    const [label, ...segs] = r.split('|').map((s) => s.trim());
    const parts = segs.map((s) => {
      const [name, v] = s.split('=');
      return { name: name.trim(), value: parseFloat(v) };
    });
    return { label, parts, total: parts.reduce((a, b) => a + b.value, 0) };
  });
  const max = Math.max(...rows.map((r) => r.total));
  const names = [...new Set(rows.flatMap((r) => r.parts.map((p) => p.name)))];
  const cls = (name) => (/profit/i.test(name) ? 'seg-profit' : `seg-${names.indexOf(name) + 1}`);
  let marker = '';
  if (d.marker) {
    const [mName, mv] = d.marker.split('=');
    const v = parseFloat(mv);
    marker = `<div class="stack-marker" style="left:${((v / max) * 100).toFixed(2)}%"><span>${esc(mName.trim())} ${esc(fmt.money(v))}</span></div>`;
  }
  const body = rows
    .map((r) => {
      const prof = r.parts.find((p) => /profit/i.test(p.name));
      const segs = r.parts
        .map((p) => `<span class="seg ${cls(p.name)}" style="flex-grow:${p.value}" title="${esc(`${p.name} ${fmt.money(p.value)}`)}"></span>`)
        .join('');
      return `<div class="stack-row">
<p class="stack-label"><span>${esc(r.label)}</span><strong>${esc(fmt.money(r.total))}</strong></p>
<div class="stack-bar" style="width:${((r.total / max) * 100).toFixed(2)}%">${segs}</div>
${prof ? `<p class="stack-profit">Profit ${esc(fmt.money(prof.value))}, ${esc(fmt.pct(prof.value / r.total))} of the price</p>` : ''}
</div>`;
    })
    .join('');
  const legend = names.map((n) => `<li><i class="seg ${cls(n)}"></i>${esc(n)}</li>`).join('');
  return `<figure class="diagram diagram-stack">
${d.stack ? `<p class="diagram-title">${esc(d.stack)}</p>` : ''}
<div class="stack-rows">${marker}${body}</div>
<ul class="stack-legend">${legend}</ul>${caption(d.caption)}</figure>`;
}

function render(node) {
  if (node.lang === 'calculator') return renderCalculator(node.value.trim(), { id: `try-${node.value.trim()}` });
  const d = parse(node.value);
  if (d.slab) return slabSvg(d.slab, d.caption);
  if (d.stack !== undefined && d.rows.length) return stackHtml(d);
  throw new Error(`Unknown diagram:\n${node.value}`);
}

function walk(node) {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type === 'code' && (child.lang === 'calculator' || child.lang === 'diagram')) {
      return { type: 'html', value: render(child) };
    }
    walk(child);
    return child;
  });
}

export default function remarkBlocks() {
  return (tree) => walk(tree);
}
