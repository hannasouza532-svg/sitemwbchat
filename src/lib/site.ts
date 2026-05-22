/**
 * Site-wide constants (brand, contact, navigation).
 * Pulls sensitive bits from env at build time so they're easy to swap per environment.
 */

export const SITE = {
  brand: "Mwebchat",
  domain: "mwebchat.com.br",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mwebchat.com.br",
  tagline: "Sites, landing pages e portfólios profissionais.",
  description:
    "Criamos landing pages e sites completos que valorizam o trabalho de profissionais autônomos, criadores e pequenas empresas.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5500000000000",
  instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "mwebchat",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contato@mwebchat.com.br",
};

export const NAV = [
  { href: "#why",      label: "Por quê" },
  { href: "#how",      label: "Como funciona" },
  { href: "#platform", label: "Plataforma" },
  { href: "#pricing",  label: "Preços" },
  { href: "#faq",      label: "FAQ" },
] as const;

export const whatsappUrl = (message?: string) => {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const instagramUrl = `https://instagram.com/${SITE.instagramHandle}`;
export const mailtoUrl = `mailto:${SITE.email}`;
