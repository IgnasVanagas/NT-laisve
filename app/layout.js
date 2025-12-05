import "./globals.css";
import { Manrope, Playfair_Display } from "next/font/google";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Header from "./components/Header";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"]
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"]
});

export const metadata = {
  title: "Kiemelis prie Laisvės alėjos | Premium butai nuo 3 aukšto",
  description:
    "Rami, premium patirtis miesto centre: kiemelis, terasos, balkonai ir stoglangiai su aiškiu butų pasirinkimu."
};

export default function RootLayout({ children }) {
  return (
    <html lang="lt" className="bg-sand-50 text-stone-900">
      <body
        className={`${manrope.variable} ${playfair.variable} font-sans antialiased bg-sand-50 relative min-h-screen`}
      >
        <Cursor />
        <ScrollProgress />
        <Header />
        {children}
      </body>
    </html>
  );
}
