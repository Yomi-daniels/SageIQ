import Header from "@/components/site/Header"
import Hero from "@/components/site/Hero"
import About, { Ticker } from "@/components/site/About"
import Services from "@/components/site/Services"
import Training from "@/components/site/Training"
import LabVideo from "@/components/site/LabVideo"
import Testimonials from "@/components/site/Testimonials"
import Faq from "@/components/site/Faq"
import Contact from "@/components/site/Contact"
import Footer from "@/components/site/Footer"
import Reveal from "@/components/site/Reveal"

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Ticker />
        <About />
        <Services />
        <Training />
        <LabVideo />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  )
}
