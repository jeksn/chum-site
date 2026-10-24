import Nav from "./components/Nav";
import Hero from "./components/Hero";
import WhySpotlight from "./components/WhySpotlight";
import LauncherFeatures from "./components/LauncherFeatures";
import WindowManagement from "./components/WindowManagement";
import Snippets from "./components/Snippets";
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
        <Extras />
        <Requirements />
      </main>
      <Footer />
    </>
  );
}
