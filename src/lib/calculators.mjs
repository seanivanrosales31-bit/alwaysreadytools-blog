// Live calculators. One definition drives both the HTML (rendered at build time with the default
// values already worked out, so the numbers are right even without JavaScript) and the browser update.
// Yellow cells are inputs and gray cells are results, the same convention as the spreadsheets.
import { slab, price, marginFromMarkup, markupFromMargin, fmt } from './formulas.mjs';

export const CALCULATORS = {
  slab: {
    title: 'Concrete slab calculator',
    fields: [
      { key: 'length', label: 'Length', unit: 'ft', value: 20 },
      { key: 'width', label: 'Width', unit: 'ft', value: 20 },
      { key: 'thick', label: 'Thickness', unit: 'in', value: 4 },
      { key: 'waste', label: 'Waste allowance', unit: '%', value: 5 },
    ],
    run: (v) => slab(v),
    outputs: [
      { key: 'cuft', label: 'Volume', show: (r) => fmt.num(r.cuft) + ' cu ft' },
      { key: 'cy', label: 'Concrete needed', show: (r) => fmt.num(r.cy) + ' cu yd' },
      { key: 'order', label: 'Order (rounded up to ¼ yd)', show: (r) => fmt.num(r.order) + ' cu yd', main: true },
      { key: 'bags', label: 'Or 80-lb bags (0.6 cu ft each)', show: (r) => fmt.num(r.bags, 0) + ' bags' },
    ],
    note: 'Same math as the Quick Calcs sheet. Check the yield printed on your bags.',
  },
  price: {
    title: 'Price and margin calculator',
    fields: [
      { key: 'direct', label: 'Direct cost', unit: '$', value: 23291.47, step: 0.01 },
      { key: 'overhead', label: 'Overhead', unit: '%', value: 10 },
      { key: 'contingency', label: 'Contingency', unit: '%', value: 10 },
      { key: 'profit', label: 'Profit (markup on break-even)', unit: '%', value: 10 },
      { key: 'target', label: 'Margin you want', unit: '%', value: 20 },
    ],
    run: (v) => price(v),
    outputs: [
      { key: 'breakEven', label: 'Break-even price', show: (r) => fmt.money(r.breakEven) },
      { key: 'price', label: 'Your price', show: (r) => fmt.money(r.price) },
      { key: 'profit', label: 'Profit', show: (r) => fmt.money(r.profit) },
      { key: 'margin', label: 'True margin (profit ÷ price)', show: (r) => fmt.pct(r.margin), main: true },
      { key: 'targetPrice', label: 'Price for the margin you want', show: (r) => fmt.money(r.targetPrice), main: true },
      { key: 'markupForTarget', label: 'Profit % to enter for it', show: (r) => fmt.pct(r.markupForTarget) },
    ],
    note: 'Same math as the Profit Panel sheet: overhead and contingency on direct cost, profit on break-even.',
  },
  convert: {
    title: 'Markup to margin',
    fields: [
      { key: 'markup', label: 'Your markup on cost', unit: '%', value: 20 },
      { key: 'want', label: 'Margin you want', unit: '%', value: 20 },
    ],
    run: (v) => ({ margin: marginFromMarkup(v.markup / 100), needed: markupFromMargin(v.want / 100) }),
    outputs: [
      { key: 'margin', label: 'That is a true margin of', show: (r) => fmt.pct(r.margin), main: true },
      { key: 'needed', label: 'Markup you need for it', show: (r) => fmt.pct(r.needed), main: true },
    ],
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function defaults(def) {
  return Object.fromEntries(def.fields.map((f) => [f.key, f.value]));
}

/** Static HTML for a calculator, with results for the default inputs filled in. */
export function renderCalculator(name, { id = name, heading = true } = {}) {
  const def = CALCULATORS[name];
  if (!def) throw new Error(`Unknown calculator "${name}"`);
  const r = def.run(defaults(def));
  const fields = def.fields
    .map((f) => {
      const fid = `${id}-${f.key}`;
      const pre = f.unit === '$' ? '<span class="calc-unit calc-unit-pre">$</span>' : '';
      const post = f.unit !== '$' ? `<span class="calc-unit">${esc(f.unit)}</span>` : '';
      return `<div class="live-field"><label for="${fid}">${esc(f.label)}</label><span class="live-input">${pre}<input id="${fid}" name="${f.key}" type="number" inputmode="decimal" min="0" step="${f.step ?? 'any'}" value="${f.value}">${post}</span></div>`;
    })
    .join('');
  const outs = def.outputs
    .map((o) => `<div class="live-out${o.main ? ' is-main' : ''}"><dt>${esc(o.label)}</dt><dd data-out="${o.key}">${esc(o.show(r))}</dd></div>`)
    .join('');
  return (
    `<form class="live" data-calculator="${name}" id="${esc(id)}" aria-label="${esc(def.title)}">` +
    (heading ? `<p class="live-title">${esc(def.title)}<span>Type your own numbers. Yellow cells are inputs.</span></p>` : '') +
    `<div class="live-fields">${fields}</div>` +
    `<dl class="live-outs" style="--cols:${def.outputs.length % 3 === 0 ? 3 : 2}" aria-live="polite">${outs}</dl>` +
    (def.note ? `<p class="live-note">${esc(def.note)}</p>` : '') +
    `</form>`
  );
}
