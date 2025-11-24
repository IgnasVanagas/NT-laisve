import "./globals.css";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"]
});

export const metadata = {
  title: "Naujos kartos namai mieste",
  description: "Premium real-estate patirtis su interaktyvia aukštų ir butų atranka."
};

export default function RootLayout({ children }) {
  return (
    <html lang="lt" className="bg-[#f7f8fb] text-slate-900">
      <body
        className={`${manrope.variable} font-sans antialiased bg-[radial-gradient(circle_at_top,#ebf6ff_0%,#f7f8fb_45%,#f0f4ff_100%)] relative min-h-screen`}
      >
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(120%_120%_at_20%_20%,rgba(23,144,217,0.12),transparent),radial-gradient(80%_80%_at_80%_0%,rgba(15,64,95,0.12),transparent)] mix-blend-normal opacity-90" />
        <div className="noise-overlay pointer-events-none fixed inset-0 opacity-[0.25]" />
        {children}
      </body>
    </html>
  );
}
