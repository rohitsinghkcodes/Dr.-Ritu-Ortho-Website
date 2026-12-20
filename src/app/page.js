import { GameProvider } from "../context/GameContext";
import Nav from "../sections/Nav/Nav";
import Hero from "../sections/Hero/Hero";
import FamilyCard from "../sections/FamilyCard/FamilyCard";
import SmilePlan from "../sections/SmilePlan/SmilePlan";
import Treatments from "../sections/Treatments/Treatments";
import SmileTips from "../sections/SmileTips/SmileTips";
import WhyUs from "../sections/WhyUs/WhyUs";
import MythBusters from "../sections/MythBusters/MythBusters";
import Faq from "../sections/Faq/Faq";
import MeetOrthodontist from "../sections/MeetOrthodontist/MeetOrthodontist";
import BookVisit from "../sections/BookVisit/BookVisit";
import BracesGame from "../sections/BracesGame/BracesGame";
import Footer from "../sections/Footer/Footer";

// ═══════════════════════════════════════════════════════════════════════════
// The whole site is this one page. Sections in page order, each in
// src/sections/<Name>/ with its own .css. The game pop-up and its floating
// button come just before the footer, where they were in the original page.
// ═══════════════════════════════════════════════════════════════════════════
const Home = () => {
  return (
    // lets Myth busters and the floating button open the same game
    <GameProvider>
      <Nav />
      <Hero />
      <FamilyCard />
      <SmilePlan />
      <Treatments />
      <SmileTips />
      {/* also renders the #dlg image pop-up just before its section */}
      <WhyUs />
      <MythBusters />
      <Faq />
      <MeetOrthodontist />
      <BookVisit />
      <BracesGame />
      <Footer />
    </GameProvider>
  );
};

export default Home;
