import { useEffect, useState } from "react";
import InvitationOpening from "./components/InvitationOpening.jsx";
import CoupleIntroduction from "./components/CoupleIntroduction.jsx";
import WeddingEvents from "./components/WeddingEvents.jsx";
import Countdown from "./components/Countdown.jsx";
import VenueSection from "./components/VenueSection.jsx";
import InvitationFooter from "./components/InvitationFooter.jsx";
import { prefersReducedMotion } from "./config/dateUtils.js";
import Gallery from "./components/Gallery.jsx";
// closed → opening (envelope animation) → revealing (page mounts, cover fades) → revealed
export default function App() {
  const [stage, setStage] = useState("closed");

  useEffect(() => {
    const quick = prefersReducedMotion();
    let timer;
    if (stage === "opening") {
      timer = setTimeout(() => setStage("revealing"), quick ? 150 : 2400);
    } else if (stage === "revealing") {
      window.scrollTo(0, 0);
      timer = setTimeout(() => setStage("revealed"), quick ? 0 : 900);
    }
    return () => clearTimeout(timer);
  }, [stage]);

  const pageMounted = stage === "revealing" || stage === "revealed";
  const coverMounted = stage !== "revealed";

  return (
    <>
      {pageMounted && (
        <main className="invitation">
          <CoupleIntroduction />
          <WeddingEvents />
          <Countdown />
          <Gallery />
          <VenueSection />
          <InvitationFooter />
        </main>
      )}
      {coverMounted && <InvitationOpening stage={stage} onOpen={() => setStage("opening")} />}
    </>
  );
}
