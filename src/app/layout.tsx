import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import ScrollToTop from "../components/ScrollToTop";
import Footer from "@/components/sections/Footer";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Jay's Kitchen",
  url: "https://jayskitchen.com.ng",
  logo: "https://jayskitchen.com.ng/logo-black.png?v=2",
  image: "https://jayskitchen.com.ng/logo-black.png?v=2",
  servesCuisine: "Nigerian",
  priceRange: "₦₦",
  telephone: "+23408149927763",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nsukka",
    addressRegion: "Enugu",
    addressCountry: "NG",
  },
  areaServed: {
    "@type": "City",
    name: "Nsukka",
  },
  hasMenu: "https://jayskitchen.com.ng/menu",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jayskitchen.com.ng"),
  title: {
    default: "Jay's Kitchen | Food Delivery & Catering in Nsukka",
    template: "%s | Jay's Kitchen Nsukka",
  },
  description:
    "Order freshly cooked Nigerian meals delivered hot across Nsukka, Enugu State. Party jollof rice, Egusi soup, peppered chicken, and more—easy ordering.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jay's Kitchen | Fresh Nigerian Food Delivery in Nsukka",
    description:
      "Freshly cooked Nigerian meals delivered hot right to your doorstep in Nsukka. Browse our menu and order straight on our website.",
    url: "https://jayskitchen.com.ng",
    siteName: "Jay's Kitchen",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/logo-black.png?v=2",
        width: 1200,
        height: 630,
        alt: "Jay's Kitchen Nsukka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay's Kitchen | Food Delivery in Nsukka",
    description:
      "Freshly cooked Nigerian meals delivered hot across Nsukka. Order easily on our website.",
    images: ["/logo-black.png?v=2"],
  },
  icons: [
    {
      media: "(prefers-color-scheme: light)",
      url: "/logo-black.png?v=2",
      href: "/logo-black.png?v=2",
    },
    {
      media: "(prefers-color-scheme: dark)",
      url: "/logo-white.png?v=2",
      href: "/logo-white.png?v=2",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/logo-black.png?v=2" type="image/png" />
        <link rel="apple-touch-icon" href="/logo-black.png?v=2" />
      </head>
      <body className="antialiased bg-[#050505] text-[#FAFAFA] selection:bg-brand-gold/30 flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
        <CartProvider>
          <ScrollToTop />
          <div className="flex-1">{children}</div>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}