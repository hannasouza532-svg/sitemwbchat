import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.brand} — Sites e landing pages que valorizam o seu trabalho`,
    template: `%s · ${SITE.brand}`,
  },
  description: SITE.description,
  keywords: [
    "criação de sites",
    "landing page profissional",
    "site para autônomo",
    "portfolio online",
    "Mwebchat",
    "Next.js",
  ],
  authors: [{ name: SITE.brand }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE.url,
    siteName: SITE.brand,
    title: `${SITE.brand} — Sites profissionais sob medida`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} — Sites profissionais sob medida`,
    description: SITE.description,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
