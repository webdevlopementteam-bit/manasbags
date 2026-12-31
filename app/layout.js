import { Outfit, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./lib/site";

/* Google Tag Manager container (GA4 is configured inside this container). */
const GTM_ID = "GTM-T2PZ3PLG";
const gtmInit = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
`;

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Bulk Bags & Corporate Gifts Supplier | Manas Bags",
  description:
    "Manas Bags supplies laptop bags, backpacks, travel bags, gym bags and corporate gifts with your logo. Minimum 100 pieces, delivered. Get a quote.",
  alternates: { canonical: "/" },
  verification: { google: "Ay6JPlJGEnN-L3XSt16AU1Ds3jENyH6VbjlbqjMhNY8" },
  openGraph: {
    title: "Bulk Bags & Corporate Gifts Supplier | Manas Bags",
    description:
      "Laptop bags, backpacks, travel bags, gym bags and corporate gifts with your logo. Minimum 100 pieces, delivered.",
    url: "/",
    images: ["/bags/laptop-1.png"],
    type: "website",
    siteName: "Manas Bags",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: gtmInit }} />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      </head>
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
