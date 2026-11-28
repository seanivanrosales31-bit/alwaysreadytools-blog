export const SITE_NAME = 'AlwaysReadyTools';
export const SITE_TAGLINE = 'Estimating and money math for contractors and small service businesses, worked out in full.';
export const SITE_DESCRIPTION =
  'Plain guides with real worked examples for contractors and small service businesses: estimating, job costing, pricing and bookkeeping. Built by a civil engineer.';
export const SHOP_URL = 'https://www.etsy.com/shop/AlwaysReadyTools';
export const listingUrl = (id: number | string) => `https://www.etsy.com/listing/${id}`;

/** Prefix the base path to a site path ("/about/" -> "/alwaysreadytools-blog/about/"). */
export const url = (path = '/') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
};
