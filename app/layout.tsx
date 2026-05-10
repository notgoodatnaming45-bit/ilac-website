import type { Metadata } from "next";
import "@fontsource/poppins";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "I LAC Nutrition | Premium Infant & Maternal Nutrition",
  description:
    "Premium nutritional support for infants, toddlers and mothers by I LAC Nutrition.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}