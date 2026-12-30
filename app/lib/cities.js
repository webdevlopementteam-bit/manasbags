import content from "./cities-content.json";

/* Location pages. Copy lives in cities-content.json; paragraph links use [text](href). */
export const cities = content;

export const cityLinks = cities.map(({ slug, city }) => ({ slug, city }));

export const getCity = (slug) => cities.find((c) => c.slug === slug);

/* Split "text [link](/href) more" into strings and { text, href } parts. */
export function parseLinks(text) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ text: m[1], href: m[2] });
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export const stripLinks = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/* Home page FAQ */
export const homeFaqs = [
  {
    q: "What is the minimum order quantity at Manas Bags?",
    a: "The minimum order is 100 pieces. We supply and deliver the order to your address.",
  },
  {
    q: "Which products can I order in bulk?",
    a: "You can order laptop bags, backpacks, travel bags, gym bags, diaries, drinkware sets and corporate gift boxes.",
  },
  {
    q: "Can you add our company logo?",
    a: "Yes. We can print, emboss or patch your logo. You approve a mock-up before production starts.",
  },
  {
    q: "Which cities do you deliver to?",
    a: "We supply and deliver to Noida, Delhi, Gurgaon, Faridabad, Ghaziabad, Greater Noida, Manesar, Chandigarh, Bangalore and Ahmedabad.",
  },
  {
    q: "Do you supply retailers and distributors as well as companies?",
    a: "Yes. We take bulk orders from retailers, distributors, companies and institutions.",
  },
  {
    q: "How can I get a price quote?",
    a: "Call or WhatsApp +91 98119 94701 with the product, quantity, city and logo file. The price depends on the design, material, quantity and branding.",
  },
];
