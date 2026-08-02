import { useRef } from "react";
import Navbar, { SamparkPatti } from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Nikal from "./components/Nikal";
import Bakshis from "./components/Bakshis";
import Batches from "./components/Batches";
import Vaishishtye from "./components/Vaishishtye";
import Gallery from "./components/Gallery";
import Shishyavrutti from "./components/Shishyavrutti";
import Abhipray from "./components/Abhipray";
import Footer, { AavahanPatti } from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";

export default function App() {
  const formRef = useRef(null);
  const nondaniKara = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="min-h-screen bg-cream">
      <SamparkPatti />
      <Navbar onEnroll={nondaniKara} />
      <main>
        <Hero onEnroll={nondaniKara} />
        <Ticker />
        <Nikal />
        <Bakshis />
        <Batches onEnroll={nondaniKara} />
        <Vaishishtye />
        <Gallery />
        <Shishyavrutti sectionRef={formRef} />
        <Abhipray />
        <AavahanPatti onEnroll={nondaniKara} />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
