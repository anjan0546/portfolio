import BackgroundEffects from "./components/BackgroundEffects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Experience from "./components/Experience";
import Contact from "./components/contact";
import Footer from "./components/footer";

function App() {
  return (
    <div className="relative min-h-screen text-slate-100">
      <BackgroundEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Leadership />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
