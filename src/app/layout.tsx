import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Space_Grotesk,
  Caveat,
  Barlow_Condensed,
  DM_Mono,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const caveat = Caveat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-condensed",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinay Joshi — Software Engineer",
  description:
    "Portfolio of Vinay Joshi, a Software Engineer focused on building modern web applications, intelligent systems, and meaningful digital experiences.",
};

export const viewport: Viewport = {
  themeColor: "#F7F4EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} ${caveat.variable} ${barlowCondensed.variable} ${dmMono.variable}`}
    >
      <body className="bg-[#F7F4EC] text-[#403047] antialiased selection:bg-[#F18B79]/40 selection:text-[#403047] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
