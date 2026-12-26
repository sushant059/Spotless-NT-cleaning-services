import { RevealObserver } from "@/components/fade-in";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { OfferBanner } from "@/components/layout/offer-banner";
import { ScrollProgress } from "@/components/clean/scroll-progress";
import { SpotlightTracker } from "@/components/clean/effects";
import { SiteWidgets } from "@/components/layout/site-widgets";
import { getDb } from "@/lib/store";
import { SITE_KEYWORDS, siteDescription } from "@/lib/seo";
import { byOrder, filled, safeHttpUrl, siteUrl } from "@/lib/utils";
import { isOfferLive } from "@/lib/validators";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const db = await getDb();
  const banner = db.offers.find((offer) => offer.showOnBanner && isOfferLive(offer) && offer.bannerText);
  const services = byOrder(db.services)
    .filter((service) => service.visible)
    .map(({ slug, title, icon, category }) => ({ slug, title, icon, category }));
  const approved = db.reviews.filter((review) => review.status === "approved" && review.source !== "sample");
  const sameAs = [db.settings.facebook, db.settings.instagram, db.settings.tiktok, db.settings.youtube, db.settings.google].filter((url) => safeHttpUrl(url));
  const hours = db.settings.openingHours.flatMap(({ day, hours: text }) => {
    const times = parseHours(text);
    return times ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: day, opens: times[0], closes: times[1] }] : [];
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl()}/#business`,
    name: db.settings.businessName,
    alternateName: db.settings.shortName,
    description: siteDescription(db.settings),
    keywords: SITE_KEYWORDS.join(", "),
    knowsAbout: ["Cleaning services", "House cleaning", "Deep cleaning", "Tile and grout cleaning", "Bond cleaning", "End of lease cleaning", "Carpet cleaning", "Carpet steam cleaning", "Rug cleaning", "House cleaning", "Office cleaning", "Commercial cleaning", "Couch cleaning", "Mattress cleaning", "Upholstery cleaning"],
    telephone: db.settings.phoneTel,
    email: db.settings.email,
    url: siteUrl(),
    image: `${siteUrl()}/territory-spotless-mark.png`,
    logo: `${siteUrl()}/territory-spotless-app-icon.png`,
    areaServed: [
      { "@type": "City", name: "Darwin" },
      { "@type": "City", name: "Palmerston" },
      { "@type": "AdministrativeArea", name: "Litchfield" },
      ...db.settings.serviceAreas.map((area) => ({ "@type": "Place", name: `${area}, NT` })),
    ],
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    priceRange: "$$",
    makesOffer: services.map((service) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.title, url: `${siteUrl()}/services/${service.slug}` } })),
    ...(sameAs.length ? { sameAs } : {}),
    ...(approved.length >= 3
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: (approved.reduce((sum, review) => sum + review.rating, 0) / approved.length).toFixed(1), reviewCount: approved.length } }
      : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Darwin",
      addressRegion: "NT",
      addressCountry: "AU",
      ...(filled(db.settings.address) ? { streetAddress: db.settings.address } : {}),
    },
  };
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:text-navy">Skip to content</a>
      <ScrollProgress />
      <div className="sticky top-0 z-40">
        {banner && <OfferBanner id={banner.id} text={banner.bannerText} href={banner.href || "/offers"} settings={db.settings} />}
        <Header settings={db.settings} services={services} />
      </div>
      <main id="content" className="pb-16 md:pb-0">{children}</main>
      <Footer settings={db.settings} services={db.services} />
      <SiteWidgets settings={db.settings} services={services} />
      <RevealObserver />
      <SpotlightTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}

/** "7:00am – 6:00pm" → ["07:00", "18:00"]; anything else (Closed, By appointment) → null. */
function parseHours(text: string): [string, string] | null {
  const match = text.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s*[–-]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
  if (!match) return null;
  const to24 = (h: string, m: string | undefined, ap: string) => {
    let hour = Number(h) % 12;
    if (ap.toLowerCase() === "pm") hour += 12;
    return `${String(hour).padStart(2, "0")}:${m ?? "00"}`;
  };
  return [to24(match[1], match[2], match[3]), to24(match[4], match[5], match[6])];
}
