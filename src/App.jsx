import Navbar from "./components/Navbar";
import ProgressBar from "./components/ProgressBar";
import SideRail from "./components/SideRail";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import WorkExperience from "./components/WorkExperience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import LeadershipExperience from "./components/LeadershipExperience";
import Interests from "./components/Interests";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useReveal from "./hooks/useReveal";
import useSpotlight from "./hooks/useSpotlight";
import useScrollSpy from "./hooks/useScrollSpy";
import { sectionIds } from "./data/sections";

export default function App() {
  const active = useScrollSpy(sectionIds);
  useReveal();
  useSpotlight();

  return (
    <>
      <ProgressBar />
      <Navbar active={active} />
      <Hero />
      <Stats />
      <About />
      <WorkExperience />
      <Projects />
      <Skills />
      <Certifications />
      <LeadershipExperience />
      <Interests />
      <Contact />
      <SideRail active={active} />
      <Footer />
    </>
  );
}
