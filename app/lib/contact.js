export const PHONE_DISPLAY = "+91 98119 94701";
export const PHONE_TEL = "+919811994701";
export const WHATSAPP_NUMBER = "919811994701";
export const EMAIL = "manasmaini28oct@gmail.com";

export const whatsappLink = (text = "Hello Manas Bags, I'd like to enquire about bulk orders.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
