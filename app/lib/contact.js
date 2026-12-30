export const PHONE_DISPLAY = "+91 98119 94701";
export const PHONE_TEL = "+919811994701";
export const WHATSAPP_NUMBER = "919811994701";
/* Web3Forms public access key (safe to ship in the browser; it only allows sending to the owner's inbox). */
export const WEB3FORMS_ACCESS_KEY = "697571bf-f354-42a6-8ddd-a650f6bc4f02";

export const EMAIL = "manasmaini28oct@gmail.com";

export const whatsappLink = (text = "Hello Manas Bags, I'd like to enquire about bulk orders.", number = WHATSAPP_NUMBER) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/* Head office */
export const ADDRESS_LINES = [
  "70A, First Floor, Main Rama Road",
  "Opp. Kirti Nagar Metro Station",
  "New Delhi – 110015",
];
const LAT = 28.6588134765625;
const LNG = 77.15068054199219;
export const MAP_LINK = `https://www.google.com/maps?q=${LAT},${LNG}&z=17&hl=en`;
export const MAP_EMBED = `https://maps.google.com/maps?q=${LAT},${LNG}&z=17&hl=en&output=embed`;

/* Team contacts */
export const TEAM = [
  { name: "Manas Maini", display: "+91 98119 94701", tel: "+919811994701", wa: "919811994701" },
  { name: "Varun Maini", display: "+91 92126 64701", tel: "+919212664701", wa: "919212664701" },
  { name: "Shashi Pahwa", display: "+91 93507 67216", tel: "+919350767216", wa: "919350767216" },
];
