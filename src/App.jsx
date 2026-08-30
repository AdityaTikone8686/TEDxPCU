import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Overview from "./components/Overview.jsx";
import Countdown from "./components/Countdown.jsx";
import Speakers from "./components/Speakers.jsx";
import Schedule from "./components/Schedule.jsx";
import Partners from "./components/Partners.jsx";
import Footer from "./components/Footer.jsx";
import TedxIntro from "./components/TedxIntro.jsx";

const MIN_LOADER_MS = 1500;

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => {
      setLoading(false);
    }, MIN_LOADER_MS);

    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      loading ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <div className="overflow-x-hidden bg-black">

      {/* First: your existing Loader */}
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" />
        )}
      </AnimatePresence>

      {/* Then: TEDx particle intro */}
      {!loading && (
        <TedxIntro
          title1="TEDx"
          title2="PCU"
          accentColor="#E62B1E"
          skippable={true}
        >
          <Navbar />

          <main>
            <Hero ready={!loading} />
            <Overview />
            <Countdown />
            <Speakers />
            <Schedule />
            <Partners />
          </main>

          <Footer />
        </TedxIntro>
      )}

    </div>
  );
}