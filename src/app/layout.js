import { Comic_Neue, Luckiest_Guy, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SvgSprite from "../components/SvgSprite/SvgSprite";

// Same Google fonts and weights as the original page. The CSS reads them
// through these variables (var(--font-luckiest-guy) etc.). No adjusted
// fallback font, so a missing glyph falls back to the CSS fallbacks
// (Impact, sans-serif, cursive) exactly as before.
const luckiestGuy = Luckiest_Guy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-luckiest-guy",
  adjustFontFallback: false,
});

const comicNeue = Comic_Neue({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-comic-neue",
  adjustFontFallback: false,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  adjustFontFallback: false,
});

export const metadata = {
  title: "Dr. Ritu Kumari, orthodontist",
  // The site has no favicon. An empty icon stops the browser asking for
  // /favicon.ico (a 404 in the console); the tab looks the same.
  icons: { icon: "data:," },
  description:
    "A playful pink illustrated website for an orthodontist, with cartoon characters that pop out of panels. Visitors switch hero characters, read a family-care card, follow a three-step smile plan, open treatment cards, flip through a Monday-to-Saturday set of daily braces tips, read why to choose her, bust braces myths, play a braces-safe food game, read FAQs and request an appointment. Deep pink and baby pink with yellow buttons, game-landing-page style with overlapping cards, wavy sections and doodles.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en" className={`${luckiestGuy.variable} ${comicNeue.variable} ${plusJakartaSans.variable}`}>
      <body>
        {/* <symbol>s used by the doodles in every section */}
        <SvgSprite />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
