import "./index.css";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import TrustBar from "./components/TrustBar";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import ProcessSection from "./components/ProcessSection";
import WhyUsSection from "./components/WhyUsSection";
import ResultsSection from "./components/ResultsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import BlogSection from "./components/BlogSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

function App() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <TrustBar />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
      <WhyUsSection />
      <ResultsSection />
      <TestimonialsSection />
      <BlogSection />
      <CtaSection />
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;
