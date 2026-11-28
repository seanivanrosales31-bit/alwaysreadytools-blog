// Turns ```calc fenced blocks into an engineering-style calculation sheet.
// Line syntax inside a calc block:
//   # Heading text            -> step title
//   Label: formula            -> formula row (label on the left)
//   = substitution            -> substitution row (continues the formula above)
//   => answer                 -> answer row (highlighted)
//   Note: text                -> small note under the step
// Blank lines separate steps.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function renderCalc(src) {
  const steps = src.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
  const out = ['<div class="calc" role="group" aria-label="Worked calculation">'];
  for (const step of steps) {
    out.push('<div class="calc-step">');
    for (const raw of step.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('# ')) {
        out.push(`<p class="calc-title">${esc(line.slice(2))}</p>`);
      } else if (line.startsWith('=>')) {
        out.push(`<p class="calc-row calc-answer"><span class="calc-eq">=</span><span class="calc-expr">${esc(line.slice(2).trim())}</span></p>`);
      } else if (line.startsWith('=')) {
        out.push(`<p class="calc-row calc-sub"><span class="calc-eq">=</span><span class="calc-expr">${esc(line.slice(1).trim())}</span></p>`);
      } else if (/^note:/i.test(line)) {
        out.push(`<p class="calc-note">${esc(line.slice(5).trim())}</p>`);
      } else {
        const i = line.indexOf(':');
        if (i > 0) {
          out.push(`<p class="calc-row calc-formula"><span class="calc-label">${esc(line.slice(0, i).trim())}</span><span class="calc-expr">${esc(line.slice(i + 1).trim())}</span></p>`);
        } else {
          out.push(`<p class="calc-row calc-formula"><span class="calc-expr">${esc(line)}</span></p>`);
        }
      }
    }
    out.push('</div>');
  }
  out.push('</div>');
  return out.join('');
}

function walk(node) {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type === 'code' && child.lang === 'calc') {
      return { type: 'html', value: renderCalc(child.value) };
    }
    walk(child);
    return child;
  });
}

export default function remarkCalc() {
  return (tree) => walk(tree);
}
