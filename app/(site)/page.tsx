import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, MapPin, MessageSquareText, PenLine, Phone, ShieldCheck, Star, ThumbsUp } from "lucide-react";
import { CtaBand, FaqList, GoogleReviewButton, SectionHeading, ServiceCard, Steps, TeamVisual } from "@/components/content";
import { FadeIn } from "@/components/fade-in";
import { Bubbles } from "@/components/clean/effects";
import { ServiceIcon } from "@/components/icons";
import type { IconName } from "@/lib/types";
import { SuburbChecker } from "@/components/home/interactive";
import { BackgroundVideo, Photo } from "@/components/photo";
import { OfferCard } from "@/components/offers";
import { ReviewMarquee } from "@/components/review-marquee";
import { ReviewTicker } from "@/components/review-ticker";
import { whatsappHref } from "@/components/social";
import { serviceStock, STOCK, STOCK_CLIPS } from "@/lib/stock";
import { getDb } from "@/lib/store";
import { areaSlug, mainAreas } from "@/lib/areas";
import { HOME_SEARCH_LINKS, currentFaqAnswer } from "@/lib/seo";
import { byOrder, filled } from "@/lib/utils";
import { isOfferLive } from "@/lib/validators";

const BOND_SLUG = "end-of-lease-and-bond-cleaning";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Every main service, shown together in the hero so visitors see them all at a glance. */
const HERO_SERVICES: { label: string; slug: string; icon: IconName }[] = [
  { label: "House cleaning", slug: "house-cleaning", icon: "home" },
  { label: "Carpet cleaning", slug: "carpet-cleaning", icon: "layers" },
  { label: "Rug cleaning", slug: "rug-cleaning", icon: "rug" },
  { label: "Bond cleaning", slug: "end-of-lease-and-bond-cleaning", icon: "key" },
  { label: "Couch cleaning", slug: "couch-and-sofa-cleaning", icon: "sofa" },
  { label: "Office cleaning", slug: "office-and-commercial-cleaning", icon: "building" },
  { label: "Deep cleaning", slug: "deep-cleaning", icon: "sparkles" },
  { label: "Tile & grout", slug: "tile-and-grout-cleaning", icon: "grid" },
];

export default async function HomePage() {
  const db = await getDb();
  const s = db.settings;
  const offers = byOrder(db.offers).filter((offer) => isOfferLive(offer));
  const services = byOrder(db.services).filter((service) => service.visible);
  const reviews = byOrder(db.reviews).filter((review) => review.status === "approved" && review.source !== "sample");
  const rating = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  const faqs = byOrder(db.faqs).slice(0, 5);
  const bond = services.find((service) => service.slug === BOND_SLUG);
  // Admin can set the hero to their own photo, or to a video file, which then plays instead of the stock clip.
  const heroIsPhoto = filled(s.heroImage) && !/\.(mp4|webm|mov)(\?|$)/i.test(s.heroImage);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-white">
        {heroIsPhoto ? (
          <Photo src={s.heroImage} fill priority sizes="100vw" className="-z-20" />
        ) : (
          <BackgroundVideo clip={STOCK_CLIPS[1]} src={s.heroImage} className="-z-20" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy-deep/75 to-navy-deep/30" aria-hidden />
        <Bubbles />
        <div className="container-x grid items-center gap-10 pb-20 pt-12 sm:pb-24 sm:pt-16 lg:min-h-[620px] lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-16">
          <div className="min-w-0 animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white/90 ring-1 ring-white/15 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-leaf" /> All Darwin suburbs · locally owned
            </p>
            <h1 className="mt-6">
              <span className="block text-base font-bold uppercase tracking-[0.14em] text-leaf sm:text-lg">Cleaning services in Darwin &amp; Palmerston</span>
              <span className="mt-3 block text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[62px]">{s.heroHeadline}</span>
            </h1>
            <p className="mt-5 text-lg font-bold text-white sm:text-xl">Darwin’s local team for:</p>
            <ul className="mt-3 flex max-w-xl flex-wrap gap-2 sm:gap-2.5" aria-label="Our services">
              {HERO_SERVICES.map((item, index) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="hero-chip"
                    style={{ animationDelay: `${150 + index * 110}ms, ${1.4 + index * 1.1}s` }}
                  >
                    <ServiceIcon name={item.icon} className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-xl text-lg text-white/80 md:text-xl">{s.heroSubtext}</p>
            {/* Reviews, right at the top: live quotes gliding past, plus one-tap review buttons */}
            <div className="mt-6 min-w-0 max-w-xl rounded-[24px] bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1.5">
                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                  <span className="flex text-[#FFC93C]" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
                  {reviews.length ? <><b className="text-base">{rating.toFixed(1)}</b> <span className="text-white/75">from local customers</span></> : "Happy with your clean?"}
                </span>
                <span className="flex gap-2">
                  <Link href="/reviews#write" className="press inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#FFC93C] px-3.5 text-[13px] font-bold text-navy transition hover:bg-[#FFD866]"><Star className="h-3.5 w-3.5 fill-navy" aria-hidden /> Leave a review</Link>
                  <GoogleReviewButton settings={s} label="Google" className="min-h-10 border-0 px-3.5 text-[13px] font-bold" />
                </span>
              </div>
              {reviews.length > 0 && <div className="mt-3"><ReviewTicker reviews={reviews.map(({ id, name, text, rating: stars, suburb }) => ({ id, name, text, rating: stars, suburb }))} /></div>}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-quote" className="press btn-shine inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-leaf px-7 text-lg font-bold text-white shadow-[0_10px_30px_-10px_rgba(47,158,79,.8)] transition hover:-translate-y-0.5 hover:bg-leaf-dark">Get a free quote <ArrowRight className="h-5 w-5" aria-hidden /></Link>
              <button type="button" data-open-chat className="press inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-7 text-lg font-bold text-navy transition hover:bg-brand-light"><MessageSquareText className="h-5 w-5" aria-hidden /> Book in chat</button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-medium text-white/85">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-leaf" aria-hidden /> Fixed price upfront</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-leaf" aria-hidden /> Kid & pet safe</span>
              <a href={`tel:${s.phoneTel}`} className="flex items-center gap-2 hover:text-white"><Phone className="h-5 w-5 text-leaf" aria-hidden /> {s.phoneDisplay}</a>
            </div>
          </div>

          {/* Photo collage with gentle motion */}
          <div className="relative mx-auto hidden h-[480px] w-full max-w-[520px] lg:block" aria-hidden>
            <div className="absolute right-0 top-0 h-[300px] w-[260px] animate-floaty overflow-hidden rounded-[28px] shadow-soft ring-4 ring-white/10">
              <Photo stock={STOCK.carpet} fill sizes="260px" />
            </div>
            <div className="absolute left-0 top-24 h-[260px] w-[230px] animate-floaty overflow-hidden rounded-[28px] shadow-soft ring-4 ring-white/10 [animation-delay:-2s]">
              <Photo stock={STOCK.sofa} fill sizes="230px" />
            </div>
            <div className="absolute bottom-0 right-10 h-[190px] w-[250px] animate-floaty overflow-hidden rounded-[28px] shadow-soft ring-4 ring-white/10 [animation-delay:-4s]">
              <Photo stock={STOCK.mattress} fill sizes="250px" />
            </div>
            <div className="absolute left-6 top-4 flex animate-pop items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-ink shadow-lift [animation-delay:.5s]">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-leaf-soft text-leaf-dark"><ShieldCheck className="h-5 w-5" /></span>
              <span className="text-sm font-bold leading-tight text-navy">Kid & pet safe<span className="block text-xs font-medium text-slate">products</span></span>
            </div>
            <div className="absolute bottom-12 left-2 flex animate-pop items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-ink shadow-lift [animation-delay:.9s]">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-light text-brand"><CalendarCheck className="h-5 w-5" /></span>
              <span className="text-sm font-bold leading-tight text-navy">Fixed quote<span className="block text-xs font-medium text-slate">before we start</span></span>
            </div>
          </div>
        </div>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-8 w-full md:h-14" aria-hidden><path d="M0 60V30C240 0 480 0 720 22s480 30 720 0v38Z" fill="#fff" /></svg>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our services" title="What can we clean for you?" lede="Carpets, lounges, mattresses, rentals and offices. Every job gets a fixed price before we start." action={<Link href="/services" className="link-arrow">All services <ArrowRight className="h-4 w-4" aria-hidden /></Link>} />

          {/* Phones: compact cards */}
          <ul className="mt-8 grid gap-3 sm:hidden">
            {services.map((service, index) => (
              <li key={service.id}>
                <FadeIn from={index % 2 ? "right" : "left"}>
                  <Link href={`/services/${service.slug}`} className="card press flex items-center gap-3 p-2.5 pr-4 transition active:shadow-lift">
                    <span className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[14px] bg-mist"><Photo src={service.image} stock={serviceStock(service.slug)} fill sizes="72px" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-bold leading-snug text-navy">{service.title}</span>
                      <span className="mt-0.5 block line-clamp-2 text-[14px] leading-snug text-slate">{currentFaqAnswer(service.summary)}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                  </Link>
                </FadeIn>
              </li>
            ))}
          </ul>

          {/* Tablet and up: photo cards */}
          <div className="mt-10 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service.id} from="zoom" delay={(index % 3) * 110}><ServiceCard service={service} /></FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bond cleaning spotlight */}
      {bond && (
        <section className="section bg-sand">
          <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn from="left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-soft">
                <Photo src={bond.image} stock={STOCK.bond} alt="An empty rental ready for inspection" fill sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute bottom-4 left-4 flex animate-floaty items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lift">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-leaf-soft text-leaf-dark"><CheckCircle2 className="h-5 w-5" aria-hidden /></span>
                  <span className="text-sm font-bold leading-tight text-navy">Inspection ready<span className="block text-xs font-medium text-slate">receipt for your agent</span></span>
                </div>
              </div>
            </FadeIn>
            <FadeIn from="right">
              <p className="eyebrow"><span className="h-0.5 w-5 rounded-full bg-current" aria-hidden /> Moving out?</p>
              <h2 className="h-section mt-3">Bond cleaning, done right.</h2>
              <p className="lede">Inspection-ready carpets for your rental hand-back, with a receipt and a short job note you can pass to the property manager.</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Hot-water extraction, every room you book", "Lounge & mattress add-ons", "Receipt & job note for the agent", "Timed for your hand-back day"].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-medium text-navy"><CheckCircle2 className="h-5 w-5 shrink-0 text-leaf" aria-hidden /> {item}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`/free-quote?service=${bond.slug}`} className="press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 font-bold text-white hover:bg-navy-deep">Quote my bond clean <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                <Link href={`/services/${bond.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-white px-6 font-bold text-navy hover:border-navy">What’s included</Link>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Why us */}
      <section className="section overflow-hidden">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <FadeIn from="left"><TeamVisual photo={s.teamPhoto} /></FadeIn>
          <div>
            <SectionHeading eyebrow="Why Territory Spotless" title="A local crew you’ll be happy to let in." lede="Uniformed, friendly and careful in your home. We work in Top End humidity every day, so our drying advice actually fits." />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {[
                [ShieldCheck, "Commercial-grade gear", "Truck-quality extractors, not a hire-shop machine."],
                [ThumbsUp, "Honest, fixed pricing", "You hear the price before we start."],
                [CalendarCheck, "Flexible times", "Early starts, Saturdays and same-day when free."],
                [Star, "Straight talk", "If a stain is permanent, we tell you up front."],
              ].map(([Icon, title, text], index) => {
                const I = Icon as typeof ShieldCheck;
                return (
                  <FadeIn key={title as string} from="zoom" delay={index * 90}>
                    <div className="card h-full p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-5">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-soft text-leaf-dark sm:h-11 sm:w-11"><I className="h-5 w-5" aria-hidden /></span>
                      <h3 className="mt-3 text-base font-bold leading-snug text-navy sm:mt-4 sm:text-lg">{title as string}</h3>
                      <p className="mt-1 text-sm text-slate sm:text-[15px]">{text as string}</p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-mist">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Booked in four easy steps." align="center" />
          <div className="mt-10"><Steps /></div>
        </div>
      </section>

      {/* Offers */}
      {offers.length > 0 && (
        <section className="section bg-sand">
          <div className="container-x">
            <SectionHeading eyebrow="Current offers" title="Specials running right now" action={<Link href="/offers" className="link-arrow">All offers <ArrowRight className="h-4 w-4" aria-hidden /></Link>} />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {offers.slice(0, 3).map((offer, index) => <FadeIn key={offer.id} from="zoom" delay={index * 100}><OfferCard offer={offer} featured={index === 0} /></FadeIn>)}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      <section className="section overflow-hidden bg-gradient-to-b from-white via-[#FFFBF0] to-white">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow"><span className="h-0.5 w-5 rounded-full bg-current" aria-hidden /> Reviews</p>
              <h2 className="h-section mt-3">{reviews.length ? "Loved by Top End homes." : "Had a clean with us?"}</h2>
              {reviews.length > 0 ? (
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-display text-5xl font-extrabold leading-none text-navy">{rating.toFixed(1)}</span>
                  <span>
                    <span className="flex text-[#F5A623]" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-6 w-6 fill-current" aria-hidden />)}</span>
                    <span className="mt-1 block text-sm font-medium text-slate">from {reviews.length} verified customer review{reviews.length === 1 ? "" : "s"} · <Link href="/reviews" className="font-semibold text-brand hover:underline">read them all</Link></span>
                  </span>
                </div>
              ) : (
                <p className="lede">We’re a local business and every review helps other Darwin families find us. It takes about a minute.</p>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:w-[440px]">
              <Link href="/reviews#write" className="press inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-navy px-6 text-[17px] font-bold text-white shadow-card transition hover:bg-navy-deep"><PenLine className="h-5 w-5" aria-hidden /> Leave a review</Link>
              <GoogleReviewButton settings={s} label="Google review" className="min-h-14 border-0 text-[17px] font-bold shadow-card ring-1 ring-line" />
            </div>
          </div>
        </div>
        {reviews.length > 0 && (
          <div className="mt-8 space-y-1 sm:mt-10">
            <ReviewMarquee reviews={reviews} />
            {reviews.length >= 8 && <ReviewMarquee reviews={[...reviews].reverse()} reverse />}
            <p className="pt-2 text-center text-sm text-slate">Hover or tap a review to pause it.</p>
          </div>
        )}
      </section>

      {/* Areas */}
      <section className="section bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Service area" title="All over Darwin, every suburb." lede="From the CBD and northern suburbs to Palmerston and Humpty Doo. If you’re just outside, ask. We’ll give you a straight yes or no." />
            <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {mainAreas(s.serviceAreas).map((area) => (
                <li key={area.name}>
                  <Link href={`/areas/${areaSlug(area.name)}`} className="group flex min-h-12 items-center gap-2 rounded-2xl bg-white px-3.5 font-semibold text-navy shadow-card ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-brand/40">
                    <MapPin className="h-4 w-4 shrink-0 text-leaf-dark transition group-hover:scale-110" aria-hidden /> <span className="leading-tight">{area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/areas" className="link-arrow mt-6">See all {s.serviceAreas.length} suburbs we clean <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <FadeIn from="right"><SuburbChecker areas={s.serviceAreas} /></FadeIn>
        </div>
      </section>

      {/* Local search: plain words people type into Google, each linked to the page that answers it */}
      <section className="section" aria-labelledby="local-cleaning-heading">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div>
            <p className="eyebrow">Local cleaners, near you</p>
            <h2 id="local-cleaning-heading" className="h-section mt-3">Carpet, rug, bond, couch & office cleaning in every Darwin suburb</h2>
            <p className="lede">Looking for a cleaning contractor near you that turns up on time and charges what they quoted? {s.shortName} is a locally owned Darwin cleaning company. We clean in every suburb across Darwin: the CBD and inner suburbs, the northern suburbs, Palmerston and the rural area.</p>
            <ul className="mt-6 space-y-3 text-slate">
              <li><Link href="/services/end-of-lease-and-bond-cleaning" className="font-bold text-navy hover:text-brand">Bond cleaning & end of lease cleaning</Link>: vacate and move-out house cleans with carpet steam cleaning and a receipt for the agent.</li>
              <li><Link href="/services/carpet-cleaning" className="font-bold text-navy hover:text-brand">Carpet cleaning</Link>: hot-water extraction (carpet steam cleaning) that lifts red dust, stains and traffic lanes.</li>
              <li><Link href="/services/rug-cleaning" className="font-bold text-navy hover:text-brand">Rug cleaning</Link>: wool and synthetic rugs cleaned at your home.</li>
              <li><Link href="/services/couch-and-sofa-cleaning" className="font-bold text-navy hover:text-brand">Couch & sofa cleaning</Link>: fabric, leather and microfibre lounges, plus mattresses and upholstery.</li>
              <li><Link href="/services/office-and-commercial-cleaning" className="font-bold text-navy hover:text-brand">General office cleaning</Link>: regular or one-off office and commercial cleans, before or after hours.</li>
            </ul>
            <p className="mt-6 text-slate">Every job gets a fixed price before we start. Call <a href={`tel:${s.phoneTel}`} className="font-semibold text-brand underline">{s.phoneDisplay}</a> or get a <Link href="/free-quote" className="font-semibold text-brand underline">free quote</Link>.</p>
          </div>
          <div className="glow-border rounded-card p-6 shadow-card">
            <p className="font-bold text-navy">Popular searches</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {HOME_SEARCH_LINKS.map((item) => (
                <li key={item.label}><Link href={item.href} className="inline-flex rounded-full bg-mist px-3.5 py-2 text-sm font-semibold text-navy ring-1 ring-line hover:bg-brand-light">{item.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="FAQs" title="Good questions, straight answers." />
            <p className="mt-4 text-slate">Can’t see yours? Ask our chat assistant or message us on <a href={whatsappHref(s)} className="font-semibold text-brand underline" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
            <Link href="/faqs" className="link-arrow mt-6">All FAQs <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CtaBand settings={s} />
    </>
  );
}
