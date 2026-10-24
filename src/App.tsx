import Nav from "./components/Nav";
import SectionNav from "./components/SectionNav";
import Hero from "./components/Hero";
import WhySpotlight from "./components/WhySpotlight";
import LauncherFeatures from "./components/LauncherFeatures";
import Clipboard from "./components/Clipboard";
import WindowManagement from "./components/WindowManagement";
import Snippets from "./components/Snippets";
import HyperKey from "./components/HyperKey";
import AIChat from "./components/AIChat";
import Extras from "./components/Extras";
import Requirements from "./components/Requirements";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <SectionNav />
      <main>
        <Hero />
        <WhySpotlight />
        <LauncherFeatures />
        <Clipboard />
        <WindowManagement />
        <Snippets />
        <HyperKey />
        <AIChat />
        <Extras />
        <FAQ />
        <Requirements />
      </main>
      <Footer />
    </>
  );
}
