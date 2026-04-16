import "./index.css";
import useScrollReveal from "./useScrollReveal";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  useScrollReveal();

  return (
    <>
      {/* Background effects */}
      <div className="grid-bg" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* Page */}
      <Nav />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
