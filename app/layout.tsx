import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ToastProvider } from "@/components/ui/toaster";
import { getDb } from "@/lib/store";
import { SITE_KEYWORDS, siteDescription, siteTitle } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

// One clean, friendly typeface for everything; headings just use heavier weights.
const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const viewport: Viewport = { themeColor: "#0F2D4F" };

export async function generateMetadata(): Promise<Metadata> {
  const db = await getDb();
  const image = db.settings.ogImage || "/territory-spotless-mark.png";
  const title = siteTitle(db.settings);
  const description = siteDescription(db.settings);
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s | ${db.settings.shortName}` },
    description,
    keywords: SITE_KEYWORDS,
    category: "Cleaning services",
    formatDetection: { telephone: true },
    applicationName: db.settings.businessName,
    openGraph: {
      title,
      description,
      url: "/",
      type: "website",
      locale: "en_AU",
      siteName: db.settings.businessName,
      images: [{ url: image, alt: db.settings.businessName }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }, { url: "/territory-spotless-mark.svg", type: "image/svg+xml" }], shortcut: "/favicon.ico", apple: "/territory-spotless-app-icon.png" },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${body.variable} font-sans antialiased`}>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
