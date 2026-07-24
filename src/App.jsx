import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Story from "./components/Story.jsx";
import Menu from "./components/Menu.jsx";
import Experience from "./components/Experience.jsx";
import Gallery from "./components/Gallery.jsx";
import Location from "./components/Location.jsx";
import Visit from "./components/Visit.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <div className="noise" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Story />
        <Menu />
        <Experience />
        <Gallery />
        <Location />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
