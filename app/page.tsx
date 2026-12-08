import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Apply from "@/components/Apply";
import Contact from "@/components/Contact";
import { Hero, About, Services, Drivers, Pay, Fleet, Dispatch, Steps, Testimonials, Join } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Dispatch />
        <Drivers />
        <Fleet />
        <Pay />
        <Steps />
        <Testimonials />
        <Join />
        <Apply />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
