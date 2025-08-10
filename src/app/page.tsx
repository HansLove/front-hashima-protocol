import HeroSection from "./components/Hero";
import About from "./components/About";
import FAQ from "./components/FAQ";
import Cases from "./components/Cases";
import Benefits from "./components/Benefits";
import Documentation from "./components/Documentation";
import Social from "./components/Social";

export default function Home() {
  return (
    <>
   <HeroSection/>
   <About/>
   <Cases/>
   <Benefits/>
   <Documentation/>
   <Social/>
   <FAQ/>
   </>
  );
}
