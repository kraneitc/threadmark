import product from "./product.json";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const productConfig = {
  ...product,
  title: `${product.name} — ${product.tagline}`,
  siteUrl: configuredSiteUrl || "http://localhost:3000",
} as const;
