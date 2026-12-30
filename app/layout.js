import { Outfit, Manrope } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./lib/site";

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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
