import "./globals.css";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Header from "./components/Header";

export const metadata = {
  title: "Kiemelis prie Laisvės alėjos | Premium butai nuo 3 aukšto",
  description:
    "Rami, premium patirtis miesto centre: kiemelis, terasos, balkonai ir stoglangiai su aiškiu butų pasirinkimu.",
  icons: {
    icon: '/uploads/Favicon-S-AN.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="lt" className="bg-cream text-stone-900">
      <body
        className="font-sans antialiased bg-cream relative min-h-screen"
      >
        <Cursor />
        <ScrollProgress />
        <Header />
        {children}
      </body>
    </html>
  );
}
