import { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import CustomCursor from "./components/customCursor"
import AboutMe from "./components/AboutMe"
import ProjectSection from "./components/ProjectSection"
import ContactSection from "./components/ContactSection"
import FooterSection from "./components/FooterSection"
import ProgressBar from "./components/ProgressBar"

export default function App() {
useEffect(() => {
  // so scroll horizontal animation runs only once //
  gsap.registerPlugin(ScrollTrigger)
  // now refresh scrolltrigger when page fully loaded //
  ScrollTrigger.refresh()
  // finally clean up scrolltrigger component //
  return ()=> {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }
}, [])

  return (
    <> 
      <Header />
      <section id="home">
      < Hero />
      </section>
      <  CustomCursor />
      <section id="about">
      <  AboutMe />
      </section>
      <section id="projects">
      <  ProjectSection />
      </section>
      <section id="contacts">
      <  ContactSection />
      </section>
      <  FooterSection />
      <  ProgressBar />

    </>
  )
}