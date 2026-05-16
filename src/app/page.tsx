import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen selection:bg-brand-secondary selection:text-brand-primary">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Programs />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

