import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Events from "@/components/Events";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MouseSpotlight from "@/components/MouseSpotlight";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <MouseSpotlight />
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
