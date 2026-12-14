import type { Settings } from "@/lib/types";

/**
 * Search wording, kept in code so it ships with every deploy whatever is stored in the database.
 *
 * Target searches (Darwin, Palmerston and the rural area): bond cleaning, end of lease / vacate /
 * move-out cleaning, carpet (steam) cleaning, rug cleaning, house cleaning, office / commercial
 * cleaning, and "best cleaning contractor / cleaning services / cleaners near me".
 */

const OLD_DEFAULT_TITLE = "Territory Spotless Cleaning Services | Darwin carpet, couch and mattress cleaning";
const OLD_DEFAULT_DESCRIPTION =
  "Carpet, couch, mattress, rug and end-of-lease cleaning for Darwin and surrounding Northern Territory suburbs. Fixed quotes before we start. Call 0450 260 799.";

export const HOME_TITLE = "Bond, Carpet, Rug & House Cleaning Darwin | Territory Spotless Cleaners";
export const HOME_DESCRIPTION =
  "Local Darwin & Palmerston cleaning contractor: bond and end of lease cleaning, carpet steam cleaning, rug, couch, house and office cleaning. Fixed price upfront. Call 0450 260 799.";

/** Uses the stronger wording unless the owner has written their own title or description in admin. */
export function siteTitle(settings: Settings) {
  return !settings.seoTitle || settings.seoTitle === OLD_DEFAULT_TITLE ? HOME_TITLE : settings.seoTitle;
}

export function siteDescription(settings: Settings) {
  return !settings.seoDescription || settings.seoDescription === OLD_DEFAULT_DESCRIPTION ? HOME_DESCRIPTION : settings.seoDescription;
}

export const SITE_KEYWORDS = [
  "bond cleaning Darwin",
  "end of lease cleaning Darwin",
  "vacate cleaning Darwin",
  "carpet cleaning Darwin",
  "carpet steam cleaning Darwin",
  "rug cleaning Darwin",
  "house cleaning Darwin",
  "office cleaning Darwin",
  "commercial cleaning Darwin",
  "couch cleaning Darwin",
  "mattress cleaning Darwin",
  "cleaning services Palmerston",
  "carpet cleaning Palmerston",
  "bond cleaning Palmerston",
  "best cleaning contractor Darwin",
  "cleaners near me",
];

export type ServiceSeo = {
  /** Page <title>; the site name is added after it. Keep it under about 60 characters. */
  title: string;
  description: string;
  /** Heading and paragraphs for the "local" section on the service page. */
  heading: string;
  paragraphs: string[];
  /** Other names people search for, shown as a short list on the page. */
  alsoKnownAs: string[];
  faqs: { question: string; answer: string }[];
};

export const SERVICE_SEO: Record<string, ServiceSeo> = {
  "end-of-lease-and-bond-cleaning": {
    title: "Bond Cleaning Darwin & Palmerston – End of Lease Cleaners",
    description:
      "Bond cleaning and end of lease cleaning in Darwin, Palmerston and the rural area. Carpet steam cleaning with receipt for the agent, plus oven, windows and more. Free fixed quote.",
    heading: "Bond cleaning in Darwin & Palmerston",
    paragraphs: [
      "Moving out of a rental in Darwin, Palmerston or the rural area? Our bond cleaning (also called an end of lease, vacate or move-out clean) is built around your hand-back date. Tell us the bedrooms, bathrooms and living areas, and we give you a fixed price before we start.",
      "Carpets are steam cleaned with commercial hot-water extraction, and you get a receipt to give the property manager. Add the oven, rangehood, fridge, windows and tracks, blinds, garage, balcony or a pressure wash, and we quote it all together.",
      "We are a local Top End crew, so we book around NT rental inspections and humid-weather drying times. The agent decides the bond, but we make sure the cleaning side is done properly.",
    ],
    alsoKnownAs: ["Bond cleaning", "End of lease cleaning", "Vacate cleaning", "Move-out cleaning", "Exit cleaning", "Rental inspection clean"],
    faqs: [
      { question: "How much does bond cleaning cost in Darwin?", answer: "It depends on bedrooms, bathrooms, carpet and extras like the oven or windows. Tell us the property in the chat or quote form and we give you a fixed price before we start." },
      { question: "Do you give a carpet cleaning receipt for the agent?", answer: "Yes. Every bond clean comes with a receipt and a short note of what was cleaned, which most Darwin and Palmerston property managers ask for." },
      { question: "Can you clean on the day I hand back the keys?", answer: "Often, yes. Book as early as you can and tell us your inspection date, and we aim the clean at that day." },
    ],
  },
  "carpet-cleaning": {
    title: "Carpet Cleaning Darwin & Palmerston – Carpet Steam Cleaners",
    description:
      "Carpet steam cleaning in Darwin, Palmerston and the rural area. Hot-water extraction for stains, traffic lanes and red dust, from one room to the whole house. Free fixed quote.",
    heading: "Carpet steam cleaning in Darwin & Palmerston",
    paragraphs: [
      "Top End carpets take a beating: red dust, sand, humidity, kids and pets. We use commercial hot-water extraction (often called carpet steam cleaning), so the grit and soil come out of the pile and into our tank, not just off the surface.",
      "We clean single rooms, whole houses, rentals before an inspection and office carpet tiles. Before we start you get a fixed price and an honest view of which stains should lift.",
      "We cover Darwin city, the northern suburbs, Palmerston, Howard Springs, Humpty Doo and the rural area. Ask about same-day carpet cleaning when we have a gap.",
    ],
    alsoKnownAs: ["Carpet steam cleaning", "Carpet cleaners", "Carpet stain removal", "Carpet shampoo", "Bond carpet cleaning"],
    faqs: [
      { question: "How long does carpet take to dry in Darwin?", answer: "Usually a few hours. In the wet season it can take longer, so we leave a drying guide for the weather on the day. Fans and air-con help a lot." },
      { question: "Is steam cleaning better than dry carpet cleaning?", answer: "For heavy soil, red dust and spills, hot-water extraction rinses more out of the carpet. It is also the method most agents expect for a bond clean." },
    ],
  },
  "rug-cleaning": {
    title: "Rug Cleaning Darwin & Palmerston – Wool & Synthetic Rugs",
    description:
      "Rug cleaning in Darwin and Palmerston. On-site cleaning for wool and synthetic rugs, with a fibre check first, stain treatment and drying advice. Free fixed quote.",
    heading: "Rug cleaning in Darwin & Palmerston",
    paragraphs: [
      "Floor rugs hold dust, pet hair and spills more than carpet does. We clean wool and synthetic rugs at your home in Darwin, Palmerston and the rural area, so you don’t have to carry them anywhere.",
      "Every rug gets a fibre and backing check first. If a rug is silk, viscose or likely to run, we tell you straight rather than risk it. You get a fixed price before we start.",
    ],
    alsoKnownAs: ["Rug cleaning", "Wool rug cleaning", "Area rug cleaning", "Rug stain removal"],
    faqs: [
      { question: "Do you clean rugs at my house?", answer: "Yes. We clean most wool and synthetic rugs on site, and tell you how to lay them so they dry well." },
    ],
  },
  "office-and-commercial-cleaning": {
    title: "Office Cleaning Darwin – Commercial Cleaning Contractor",
    description:
      "Office and commercial cleaning in Darwin and Palmerston. Carpet and carpet-tile cleaning, chairs, kitchens and windows, one-off or on a regular schedule. Free fixed quote.",
    heading: "Office & commercial cleaning in Darwin",
    paragraphs: [
      "Looking for a reliable commercial cleaning contractor in Darwin or Palmerston? We clean offices, clinics and small businesses, and we can work before or after hours so your team isn’t disturbed.",
      "We steam clean office carpet and carpet tiles and clean fabric chairs. Kitchens, windows and pressure washing can be added. Book a one-off clean or a regular weekly, fortnightly or monthly visit, with one fixed price.",
    ],
    alsoKnownAs: ["Office cleaning", "Commercial cleaning", "Office carpet cleaning", "Cleaning contractor"],
    faqs: [
      { question: "Can you clean our office after hours?", answer: "Yes. Tell us when the office is quiet and we work around it." },
    ],
  },
  "couch-and-sofa-cleaning": {
    title: "Couch Cleaning Darwin & Palmerston – Sofa & Lounge Cleaners",
    description:
      "Couch and sofa cleaning in Darwin and Palmerston. Fabric, leather and microfibre lounges cleaned on site, with stain, pet and odour treatment. Free fixed quote.",
    heading: "Couch & sofa cleaning in Darwin",
    paragraphs: [
      "Fabric lounges in the Top End soak up sweat, humidity, food and pets. We clean couches, sofas, modulars and recliners in your home across Darwin, Palmerston and the rural area, without soaking the foam.",
    ],
    alsoKnownAs: ["Couch cleaning", "Sofa cleaning", "Lounge cleaning", "Upholstery steam cleaning"],
    faqs: [],
  },
  "mattress-cleaning": {
    title: "Mattress Cleaning Darwin & Palmerston – Stains & Odours",
    description: "Mattress cleaning in Darwin and Palmerston. Sweat, urine and odour treatment for single to king mattresses, cleaned at your home. Free fixed quote.",
    heading: "Mattress cleaning in Darwin",
    paragraphs: ["Humid nights mean sweaty mattresses. We clean single, double, queen and king mattresses at your home in Darwin, Palmerston and the rural area, and treat stains and odours from kids, pets and sweat."],
    alsoKnownAs: ["Mattress cleaning", "Mattress steam cleaning", "Mattress stain removal"],
    faqs: [],
  },
  "upholstery-cleaning": {
    title: "Upholstery Cleaning Darwin – Chairs, Ottomans & Bed Heads",
    description: "Upholstery cleaning in Darwin and Palmerston for dining chairs, armchairs, ottomans and bed heads. Fabric checked first, fixed quote before we start.",
    heading: "Upholstery cleaning in Darwin",
    paragraphs: ["Dining chairs, armchairs, office chairs, ottomans and bed heads, cleaned in your home or office across Darwin and Palmerston. We check the fabric first and quote by the piece."],
    alsoKnownAs: ["Upholstery cleaning", "Chair cleaning", "Fabric cleaning"],
    faqs: [],
  },
  "pet-stain-and-odour-removal": {
    title: "Pet Stain & Odour Removal Darwin – Urine Smell from Carpet",
    description: "Pet urine stain and odour removal for carpet, rugs, couches and mattresses in Darwin and Palmerston. Honest advice on what will come out. Free fixed quote.",
    heading: "Pet stain & odour removal in Darwin",
    paragraphs: ["Dog and cat urine soaks deep in Darwin’s heat. We find the spots, treat them and flush what we can reach in carpet, rugs, couches and mattresses, and we tell you straight if the smell has reached the underlay."],
    alsoKnownAs: ["Pet urine removal", "Pet odour removal", "Dog smell carpet"],
    faqs: [],
  },
  "emergency-and-urgent-cleaning": {
    title: "Emergency Carpet Cleaning Darwin – Spills & Water Extraction",
    description: "Urgent carpet and upholstery cleaning in Darwin and Palmerston for spills, small floods and last-minute bond inspections. Call 0450 260 799.",
    heading: "Emergency & same-day cleaning in Darwin",
    paragraphs: ["Spilled wine, a burst pipe or a bond inspection tomorrow? Call us. When we have a gap, we come out the same day in Darwin and Palmerston to extract water and treat spills before they set."],
    alsoKnownAs: ["Emergency carpet cleaning", "Same-day cleaning", "Water extraction"],
    faqs: [],
  },
};

/** The searches we want the home page to answer, each linking to the page that serves it. */
export const HOME_SEARCH_LINKS = [
  { label: "Bond cleaning Darwin", href: "/services/end-of-lease-and-bond-cleaning" },
  { label: "End of lease cleaning Palmerston", href: "/services/end-of-lease-and-bond-cleaning" },
  { label: "Carpet cleaning Darwin", href: "/services/carpet-cleaning" },
  { label: "Carpet steam cleaning Palmerston", href: "/services/carpet-cleaning" },
  { label: "Rug cleaning Darwin", href: "/services/rug-cleaning" },
  { label: "Couch cleaning Darwin", href: "/services/couch-and-sofa-cleaning" },
  { label: "Office cleaning Darwin", href: "/services/office-and-commercial-cleaning" },
  { label: "Mattress cleaning Darwin", href: "/services/mattress-cleaning" },
];
