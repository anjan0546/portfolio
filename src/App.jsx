import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills"
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Experience from "./components/Experience";
import Contact from "./components/contact";
import Footer from "./components/footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills/>
      <Projects />
      <Leadership/>
      <Experience/>
      <Contact />
      <Footer/>
    </>
  );
}

export default App;