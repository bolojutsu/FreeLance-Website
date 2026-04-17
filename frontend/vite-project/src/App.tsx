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
import ChatWidget from "./components/ChatWidget";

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
      <ChatWidget/>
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
