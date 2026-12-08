import { contact } from "./content";

// Main public address of the site. Canonical URLs, the sitemap and
// share previews all point here.
export const SITE_URL = "https://www.vanguardtruckers.com";
export const SITE_NAME = "Vanguard Truckers";
export const OG_IMAGE = "/img/og-image.jpg";

const [street, cityLine, country] = contact.address;
// "Orange Beach, AL 36561" -> city, state, zip
const [, city = "", state = "", zip = ""] = cityLine.match(/^(.+),\s*([A-Z]{2})\s+(\d{5})$/) ?? [];

// schema.org data so Google can show the business name, phone, address and hours.
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Vanguard Truckers LLC",
  alternateName: SITE_NAME,
  description:
    "Alabama-based trucking company moving drop-and-hook freight across all 48 states, with 24/7 dispatch. Hiring CDL-A team and solo drivers.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/img/logo-dark.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  telephone: contact.phoneHref.replace("tel:", ""),
  email: contact.email,
  foundingDate: "2025",
  address: {
    "@type": "PostalAddress",
    streetAddress: street,
    addressLocality: city,
    addressRegion: state,
    postalCode: zip,
    addressCountry: country === "United States" ? "US" : country,
  },
  areaServed: { "@type": "Country", name: "United States" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  identifier: [
    { "@type": "PropertyValue", propertyID: "MC", value: contact.mc },
    { "@type": "PropertyValue", propertyID: "USDOT", value: contact.usdot },
  ],
};

// Tells Google the site's name, so results show "Vanguard Truckers"
// instead of the bare domain.
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["Vanguard Truckers LLC", "vanguardtruckers.com"],
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#business` },
};
