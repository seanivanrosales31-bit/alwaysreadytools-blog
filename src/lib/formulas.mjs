// Formulas shared by the build (default values rendered into the page) and the live calculators in the
// browser, so both always agree. They follow the BidReady Estimator Pro sheets:
//   slab  -> Quick Calcs (concrete slab)
//   price -> Profit Panel (money steps rounded to cents, like the sheet)

const EPS = 1e-9; // keeps 70.00000000000001 from rounding up to 71
export const ceilTo = (x, step) => Math.ceil(x / step - EPS) * step;
export const cents = (x) => Math.round((x + Number.EPSILON) * 100) / 100;

export function slab({ length, width, thick, waste, yieldPerBag = 0.6 }) {
  const cuft = length * width * (thick / 12);
  const cy = cuft / 27;
  const w = waste / 100;
  return {
    cuft,
    cy,
    order: ceilTo(cy * (1 + w), 0.25),
    bags: ceilTo((cuft * (1 + w)) / yieldPerBag, 1),
  };
}

export function price({ direct, overhead, contingency, profit, target }) {
  const oh = cents(direct * (overhead / 100));
  const ct = cents(direct * (contingency / 100));
  const breakEven = cents(direct + oh + ct);
  const sell = cents(breakEven * (1 + profit / 100));
  const prof = cents(sell - breakEven);
  const t = target / 100;
  const targetPrice = t < 1 ? cents(breakEven / (1 - t)) : NaN;
  return {
    overhead: oh,
    contingency: ct,
    breakEven,
    price: sell,
    profit: prof,
    margin: sell > 0 ? prof / sell : NaN,
    targetPrice,
    gap: cents(targetPrice - sell),
    markupForTarget: t < 1 ? t / (1 - t) : NaN,
  };
}

export const marginFromMarkup = (m) => m / (1 + m);
export const markupFromMargin = (g) => (g < 1 ? g / (1 - g) : NaN);

const nf = (d) => new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmt = {
  money: (x) => (Number.isFinite(x) ? '$' + nf(2).format(x) : '–'),
  num: (x, d = 2) => (Number.isFinite(x) ? nf(d).format(x) : '–'),
  pct: (x, d = 2) => (Number.isFinite(x) ? nf(d).format(x * 100) + '%' : '–'),
};
