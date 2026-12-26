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

export const HOME_TITLE = "Cleaning Services Darwin & Palmerston | Territory Spotless Cleaning";
export const HOME_DESCRIPTION =
  "Territory Spotless Cleaning Services: Darwin's local cleaners for bond and end of lease cleaning, house and deep cleaning, carpet, rug and couch steam cleaning, tile and grout and office cleaning. Every suburb, fixed price upfront. Call 0450 260 799.";

/** Uses the stronger wording unless the owner has written their own title or description in admin. */
// Earlier titles saved in admin that leave out "cleaning services Darwin"; the stronger title replaces them.
const OLD_TITLES = new Set([OLD_DEFAULT_TITLE, "Territory Spotless Cleaning Services | Darwin carpet, couch, mattress & bond cleaning"]);

export function siteTitle(settings: Settings) {
  return !settings.seoTitle || OLD_TITLES.has(settings.seoTitle.trim()) ? HOME_TITLE : settings.seoTitle;
}

export function siteDescription(settings: Settings) {
  return !settings.seoDescription || settings.seoDescription === OLD_DEFAULT_DESCRIPTION ? HOME_DESCRIPTION : settings.seoDescription;
}

export const SITE_KEYWORDS = [
  "Territory Spotless Cleaning Services",
  "best cleaning services Darwin",
  "cleaning services near me",
  "house cleaning Darwin",
  "house cleaners Darwin",
  "home cleaning Darwin",
  "deep cleaning Darwin",
  "tile and grout cleaning Darwin",
  "grout cleaning Darwin",
  "house cleaning Palmerston",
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
  "cleaning services Darwin",
  "couch cleaning near me",
  "carpet cleaning near me",
  "bond cleaning near me",
  "office cleaners Darwin",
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
  "house-cleaning": {
    title: "House Cleaning Darwin – Regular & One-off Home Cleaners",
    description:
      "House cleaning in every Darwin and Palmerston suburb. Weekly, fortnightly or one-off home cleans: kitchens, bathrooms, floors and dusting. Local cleaners, fixed price upfront. Free quote.",
    heading: "House cleaning across all of Darwin",
    paragraphs: [
      "Looking for reliable house cleaners near you in Darwin? We clean homes in every suburb, from the CBD and northern suburbs to Palmerston and the rural area. Book a regular weekly or fortnightly clean, or a one-off before guests arrive.",
      "We do kitchens, bathrooms, toilets, floors, dusting and the little things like skirting and light switches. Add an oven clean, windows, carpet steam cleaning or tile and grout cleaning at the same visit, all on one fixed price.",
      "We are a local Darwin team, so we understand Top End dust, humidity and mould, and we bring products chosen with kids and pets in mind.",
    ],
    alsoKnownAs: ["House cleaning", "Home cleaning", "House cleaners", "Domestic cleaning", "Regular cleaning", "Cleaners near me"],
    faqs: [
      { question: "How much does house cleaning cost in Darwin?", answer: "It depends on the size of the home and how often we clean. Tell us your bedrooms and bathrooms and we give you a fixed price before we start." },
      { question: "Do you clean homes in Palmerston and the rural area?", answer: "Yes. We clean in every Darwin suburb, Palmerston, and the rural area out to Howard Springs, Humpty Doo and Berry Springs." },
    ],
  },
  "deep-cleaning": {
    title: "Deep Cleaning Darwin – Spring Cleans & Move-in Cleans",
    description:
      "Deep cleaning and spring cleaning in every Darwin suburb. Ovens, rangehoods, bathroom mould, grout, window tracks and fans. Move-in and after-renovation cleans. Fixed price, free quote.",
    heading: "Deep cleaning across all of Darwin",
    paragraphs: [
      "A deep clean is for when a home needs more than a quick tidy. We degrease ovens and rangehoods, treat bathroom mould and soap scum, clean window tracks, fans, skirting and cupboard fronts, and can add carpet steam cleaning and tile and grout cleaning.",
      "It is perfect before moving in, after renovations, after a long wet season, or before selling or leasing. We cover every Darwin suburb, Palmerston and the rural area.",
    ],
    alsoKnownAs: ["Deep cleaning", "Spring cleaning", "Move-in cleaning", "After-renovation cleaning", "Full house clean"],
    faqs: [
      { question: "How long does a deep clean take?", answer: "Most homes take a few hours to a full day, depending on size and condition. We tell you when we quote." },
    ],
  },
  "tile-and-grout-cleaning": {
    title: "Tile & Grout Cleaning Darwin – Shower, Bathroom & Floor Tiles",
    description:
      "Tile and grout cleaning in every Darwin suburb. Dirty, mouldy grout in showers, bathrooms, kitchens and patios scrubbed clean. Local cleaners, fixed price, free quote.",
    heading: "Tile & grout cleaning across all of Darwin",
    paragraphs: [
      "Darwin humidity is hard on grout. Dirt, grease and mould settle into the lines and mopping won't shift it. We treat and scrub tile and grout in showers, bathrooms, kitchens, living areas and outdoor patios so they look fresh again.",
      "Book it on its own, or add it to a bond clean, deep clean or house clean. We cover every Darwin suburb, Palmerston and the rural area.",
    ],
    alsoKnownAs: ["Tile and grout cleaning", "Grout cleaning", "Shower grout cleaning", "Tile cleaning", "Bathroom tile cleaning"],
    faqs: [
      { question: "Can you clean outdoor tiles and patios?", answer: "Yes. We clean outdoor tiles, and can add pressure washing for patios and paths." },
    ],
  },
  "end-of-lease-and-bond-cleaning": {
    title: "Bond Cleaning Darwin – End of Lease Cleaners, All Suburbs",
    description:
      "Bond cleaning and end of lease cleaning in every Darwin suburb, from the CBD and northern suburbs to Palmerston and the rural area. Carpet steam cleaning with receipt, oven, windows and more. Free fixed quote.",
    heading: "Bond cleaning across all of Darwin",
    paragraphs: [
      "Moving out of a rental anywhere in Darwin? Our bond cleaning (also called an end of lease, vacate or move-out clean) is built around your hand-back date. Tell us the bedrooms, bathrooms and living areas, and we give you a fixed price before we start.",
      "Carpets are steam cleaned with commercial hot-water extraction, and you get a receipt to give the property manager. Add the oven, rangehood, fridge, windows and tracks, blinds, garage, balcony or a pressure wash, and we quote it all together.",
      "We are a local Top End crew, so we book around NT rental inspections and humid-weather drying times. The agent decides the bond, but we make sure the cleaning side is done properly.",
    ],
    alsoKnownAs: ["Bond cleaning", "End of lease cleaning", "Vacate cleaning", "Move-out cleaning", "Exit cleaning", "Rental inspection clean"],
    faqs: [
      { question: "How much does bond cleaning cost in Darwin?", answer: "It depends on bedrooms, bathrooms, carpet and extras like the oven or windows. Tell us the property in the chat or quote form and we give you a fixed price before we start." },
      { question: "Do you give a carpet cleaning receipt for the agent?", answer: "Yes. Every bond clean comes with a receipt and a short note of what was cleaned, which most Darwin property managers ask for." },
      { question: "Can you clean on the day I hand back the keys?", answer: "Often, yes. Book as early as you can and tell us your inspection date, and we aim the clean at that day." },
    ],
  },
  "carpet-cleaning": {
    title: "Carpet Cleaning Darwin – Carpet Steam Cleaners, All Suburbs",
    description:
      "Carpet steam cleaning in every Darwin suburb. Hot-water extraction for stains, traffic lanes and red dust, from one room to the whole house or office. Free fixed quote.",
    heading: "Carpet steam cleaning across all of Darwin",
    paragraphs: [
      "Top End carpets take a beating: red dust, sand, humidity, kids and pets. We use commercial hot-water extraction (often called carpet steam cleaning), so the grit and soil come out of the pile and into our tank, not just off the surface.",
      "We clean single rooms, whole houses, rentals before an inspection and office carpet tiles. Before we start you get a fixed price and an honest view of which stains should lift.",
      "We cover every Darwin suburb: the CBD and inner suburbs, the northern suburbs, Palmerston, and the rural area out to Howard Springs and Humpty Doo. Ask about same-day carpet cleaning when we have a gap.",
    ],
    alsoKnownAs: ["Carpet steam cleaning", "Carpet cleaners", "Carpet stain removal", "Carpet shampoo", "Bond carpet cleaning"],
    faqs: [
      { question: "How long does carpet take to dry in Darwin?", answer: "Usually a few hours. In the wet season it can take longer, so we leave a drying guide for the weather on the day. Fans and air-con help a lot." },
      { question: "Is steam cleaning better than dry carpet cleaning?", answer: "For heavy soil, red dust and spills, hot-water extraction rinses more out of the carpet. It is also the method most agents expect for a bond clean." },
    ],
  },
  "rug-cleaning": {
    title: "Rug Cleaning Darwin – Wool & Synthetic Rugs, All Suburbs",
    description:
      "Rug cleaning in every Darwin suburb. On-site cleaning for wool and synthetic rugs, with a fibre check first, stain treatment and drying advice. Free fixed quote.",
    heading: "Rug cleaning across all of Darwin",
    paragraphs: [
      "Floor rugs hold dust, pet hair and spills more than carpet does. We clean wool and synthetic rugs at your home anywhere in Darwin, so you don’t have to carry them anywhere.",
      "Every rug gets a fibre and backing check first. If a rug is silk, viscose or likely to run, we tell you straight rather than risk it. You get a fixed price before we start.",
    ],
    alsoKnownAs: ["Rug cleaning", "Wool rug cleaning", "Area rug cleaning", "Rug stain removal"],
    faqs: [
      { question: "Do you clean rugs at my house?", answer: "Yes. We clean most wool and synthetic rugs on site, and tell you how to lay them so they dry well." },
    ],
  },
  "office-and-commercial-cleaning": {
    title: "Office Cleaning Darwin – Commercial Cleaners, All Suburbs",
    description:
      "General office and commercial cleaning in every Darwin suburb. Regular or one-off office cleans, kitchens, carpets and chairs, before or after hours. Free fixed quote.",
    heading: "Office & commercial cleaning across Darwin",
    paragraphs: [
      "Looking for a reliable office cleaning contractor in Darwin? We do general office cleaning for offices, clinics and small businesses in every Darwin suburb, and we can work before or after hours so your team isn’t disturbed.",
      "Book a regular weekly, fortnightly or monthly clean, or a one-off. Kitchens, fridges, windows, office carpet and carpet-tile steam cleaning, fabric chairs and pressure washing can all be added, with one fixed price.",
    ],
    alsoKnownAs: ["Office cleaning", "Commercial cleaning", "Office cleaners", "Office carpet cleaning", "Cleaning contractor"],
    faqs: [
      { question: "Can you clean our office after hours?", answer: "Yes. Tell us when the office is quiet and we work around it." },
      { question: "Do you do regular office cleaning?", answer: "Yes. We do general office cleaning weekly, fortnightly or monthly, or as a one-off clean, anywhere in Darwin." },
    ],
  },
  "couch-and-sofa-cleaning": {
    title: "Couch Cleaning Darwin – Sofa & Lounge Cleaners, All Suburbs",
    description:
      "Couch and sofa cleaning in every Darwin suburb. Fabric, leather and microfibre lounges cleaned on site, with stain, pet and odour treatment. Free fixed quote.",
    heading: "Couch & sofa cleaning in Darwin",
    paragraphs: [
      "Fabric lounges in the Top End soak up sweat, humidity, food and pets. We clean couches, sofas, modulars and recliners in your home anywhere in Darwin, without soaking the foam.",
    ],
    alsoKnownAs: ["Couch cleaning", "Sofa cleaning", "Lounge cleaning", "Upholstery steam cleaning"],
    faqs: [],
  },
  "mattress-cleaning": {
    title: "Mattress Cleaning Darwin – Stains & Odours, All Suburbs",
    description: "Mattress cleaning in every Darwin suburb. Sweat, urine and odour treatment for single to king mattresses, cleaned at your home. Free fixed quote.",
    heading: "Mattress cleaning in Darwin",
    paragraphs: ["Humid nights mean sweaty mattresses. We clean single, double, queen and king mattresses at your home anywhere in Darwin, and treat stains and odours from kids, pets and sweat."],
    alsoKnownAs: ["Mattress cleaning", "Mattress steam cleaning", "Mattress stain removal"],
    faqs: [],
  },
  "upholstery-cleaning": {
    title: "Upholstery Cleaning Darwin – Chairs, Ottomans & Bed Heads",
    description: "Upholstery cleaning in every Darwin suburb for dining chairs, armchairs, ottomans and bed heads. Fabric checked first, fixed quote before we start.",
    heading: "Upholstery cleaning in Darwin",
    paragraphs: ["Dining chairs, armchairs, office chairs, ottomans and bed heads, cleaned in your home or office anywhere in Darwin. We check the fabric first and quote by the piece."],
    alsoKnownAs: ["Upholstery cleaning", "Chair cleaning", "Fabric cleaning"],
    faqs: [],
  },
  "pet-stain-and-odour-removal": {
    title: "Pet Stain & Odour Removal Darwin – Urine Smell from Carpet",
    description: "Pet urine stain and odour removal for carpet, rugs, couches and mattresses in every Darwin suburb. Honest advice on what will come out. Free fixed quote.",
    heading: "Pet stain & odour removal in Darwin",
    paragraphs: ["Dog and cat urine soaks deep in Darwin’s heat. We find the spots, treat them and flush what we can reach in carpet, rugs, couches and mattresses, and we tell you straight if the smell has reached the underlay."],
    alsoKnownAs: ["Pet urine removal", "Pet odour removal", "Dog smell carpet"],
    faqs: [],
  },
  "emergency-and-urgent-cleaning": {
    title: "Emergency Carpet Cleaning Darwin – Spills & Water Extraction",
    description: "Urgent carpet and upholstery cleaning anywhere in Darwin for spills, small floods and last-minute bond inspections. Call 0450 260 799.",
    heading: "Emergency & same-day cleaning in Darwin",
    paragraphs: ["Spilled wine, a burst pipe or a bond inspection tomorrow? Call us. When we have a gap, we come out the same day anywhere in Darwin to extract water and treat spills before they set."],
    alsoKnownAs: ["Emergency carpet cleaning", "Same-day cleaning", "Water extraction"],
    faqs: [],
  },
};

/** The searches we want the home page to answer, each linking to the page that serves it. */
export const HOME_SEARCH_LINKS = [
  { label: "House cleaning Darwin", href: "/services/house-cleaning" },
  { label: "Deep cleaning Darwin", href: "/services/deep-cleaning" },
  { label: "Tile & grout cleaning Darwin", href: "/services/tile-and-grout-cleaning" },
  { label: "Bond cleaning Darwin", href: "/services/end-of-lease-and-bond-cleaning" },
  { label: "End of lease cleaning Darwin", href: "/services/end-of-lease-and-bond-cleaning" },
  { label: "Carpet cleaning Darwin", href: "/services/carpet-cleaning" },
  { label: "Carpet steam cleaning Darwin", href: "/services/carpet-cleaning" },
  { label: "Rug cleaning Darwin", href: "/services/rug-cleaning" },
  { label: "Couch cleaning Darwin", href: "/services/couch-and-sofa-cleaning" },
  { label: "Office cleaning Darwin", href: "/services/office-and-commercial-cleaning" },
  { label: "Mattress cleaning Darwin", href: "/services/mattress-cleaning" },
];

/**
 * Answers from the original starter content that no longer match what the business offers.
 * If the stored answer is still the untouched starter text, the corrected one is shown instead;
 * anything the owner has rewritten in admin is left alone.
 */
const OUTDATED_FAQ_ANSWERS: Record<string, string> = {
  "This visit is focused on carpet and the soft furnishings you add. Ask if you need a broader vacate clean and we will say if we can help.":
    "Yes. Our bond cleans can include the oven, stovetop, rangehood, bathrooms, fridge, windows, blinds and more. Add them when you get your quote and we price it all together.",
  "No. This is a periodic carpet and upholstery clean, not a daily contract cleaner.":
    "Yes. We do general office cleaning weekly, fortnightly or monthly, or as a one-off clean, anywhere in Darwin.",
  "After-hours or quiet-time carpet and chair cleaning for small Darwin offices.":
    "General office cleaning for Darwin offices, clinics and small businesses, regular or one-off, before or after hours.",
  "We clean office carpet, carpet tiles and fabric chairs. Most small offices are quoted from an approximate size and a photo. We can work outside busy hours when you need the desks clear.":
    "We do general office cleaning for offices, clinics and small businesses in every Darwin suburb, weekly, fortnightly, monthly or as a one-off. We can also steam clean office carpet, carpet tiles and fabric chairs, and add kitchens and windows. Most offices are quoted from an approximate size and a photo, and we work outside busy hours when you need us to.",
};

export function currentFaqAnswer(answer: string) {
  return OUTDATED_FAQ_ANSWERS[answer] ?? answer;
}
