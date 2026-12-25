import { useEffect } from "react"
import { Layout } from "@/components/layout"
import { Hero } from "@/sections/hero"
import { LinkedInStrip } from "@/sections/linkedin"
import { Services } from "@/sections/services"
import { SelectedWork } from "@/sections/selected-work"
import { Experiments } from "@/sections/experiments"
import { Capabilities } from "@/sections/capabilities"
import { About } from "@/sections/about"
import { Experience } from "@/sections/experience"
import { Contact } from "@/sections/contact"
import { SiteFooter } from "@/sections/site-footer"

function App() {
  // When arriving at the home route with a hash (e.g. /#work from a project
  // page), scroll to that section once the page has mounted.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const el = document.querySelector(hash)
    if (el) {
      requestAnimationFrame(() => el.scrollIntoView({ behavior: "auto" }))
    }
  }, [])

  return (
    <Layout>
      <Hero />
      <SelectedWork />
      <LinkedInStrip />
      <Services />
      <Experiments />
      <About />
      <Experience />
      <Capabilities />
      <Contact />
      <SiteFooter />
    </Layout>
  )
}

export default App
