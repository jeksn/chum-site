import Nav from "./components/Nav";
import Hero from "./components/Hero";
import WhySpotlight from "./components/WhySpotlight";
import LauncherFeatures from "./components/LauncherFeatures";
import WindowManagement from "./components/WindowManagement";
import Snippets from "./components/Snippets";
import HyperKey from "./components/HyperKey";
import Extras from "./components/Extras";
import Requirements from "./components/Requirements";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhySpotlight />
        <LauncherFeatures />
        <WindowManagement />
        <Snippets />
        <HyperKey />
        <Extras />
        <Requirements />
      </main>
      <Footer />
    </>
  );
}
