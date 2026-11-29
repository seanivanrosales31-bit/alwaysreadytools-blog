// Updates every live calculator on the page as the reader types.
import { CALCULATORS } from '../lib/calculators.mjs';

for (const form of document.querySelectorAll('form[data-calculator]')) {
  const def = CALCULATORS[form.dataset.calculator];
  if (!def) continue;
  const update = () => {
    const v = {};
    for (const f of def.fields) {
      // querySelector, not form.elements[key]: a field named "length" would return the collection size
      const n = parseFloat(form.querySelector(`input[name="${f.key}"]`).value);
      v[f.key] = Number.isFinite(n) ? n : NaN;
    }
    const r = def.run(v);
    for (const o of def.outputs) {
      const el = form.querySelector(`[data-out="${o.key}"]`);
      if (el) el.textContent = o.show(r);
    }
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
}
