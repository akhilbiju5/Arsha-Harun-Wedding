import { useEffect, useState } from "react";
import InvitationOpening from "./components/InvitationOpening.jsx";
import CoupleIntroduction from "./components/CoupleIntroduction.jsx";
import WeddingEvents from "./components/WeddingEvents.jsx";
import Countdown from "./components/Countdown.jsx";
import Gallery from "./components/Gallery.jsx";
import VenueSection from "./components/VenueSection.jsx";
import Families from "./components/Families.jsx";
import InvitationFooter from "./components/InvitationFooter.jsx";
import MusicButton from "./components/MusicButton.jsx";
import useBgm from "./hooks/useBgm.js";
import { bgmTrack } from "./config/assets.js";
import { prefersReducedMotion } from "./config/dateUtils.js";

// closed → opening (envelope animation) → revealing (page mounts, cover fades) → revealed
export default function App() {
  const [stage, setStage] = useState("closed");
  const bgm = useBgm(bgmTrack);
    // console.log("bgmTrack =", bgmTrack);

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

  const handleOpen = () => {
    bgm.play(); // the tap on "Open Invitation" is what allows the music to start
    setStage("opening");
  };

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
          <Families />
          <InvitationFooter />
        </main>
      )}
      {pageMounted && bgm.available && <MusicButton playing={bgm.playing} onToggle={bgm.toggle} />}
      {coverMounted && <InvitationOpening stage={stage} onOpen={handleOpen} />}
    </>
  );
}