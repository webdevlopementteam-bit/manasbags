import { Outfit, Manrope } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "Manas Bags — Premium Bags & Corporate Gifts | Wholesale & Bulk Supply",
  description:
    "Manas Bags supplies premium travel bags, laptop bags, backpacks, gym bags and corporate gift sets. Ready stock, wholesale pricing, bulk orders and custom branding.",
  keywords: [
    "Manas Bags",
    "wholesale bags",
    "bulk bags supplier",
    "laptop bags",
    "travel bags",
    "backpacks",
    "gym bags",
    "corporate gifts",
    "custom branded bags",
  ],
  openGraph: {
    title: "Manas Bags — Bags for Every Journey",
    description:
      "Premium bags and corporate gifts. Ready stock, bulk orders and custom branding.",
    images: ["/bags/laptop-1.png"],
    type: "website",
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
