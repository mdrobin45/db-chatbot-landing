import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import BackgroundAnimations from "./components/BackgroundAnimations";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-indigo-500 selection:text-white relative">
      <BackgroundAnimations />
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] -z-10"></div>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Ready to unlock your <br />
            <span className="text-indigo-400">database&apos;s potential?</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Join 500+ companies already using DataChat to empower their teams with instant insights. 
            No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="btn-primary px-10 py-5 text-xl font-bold w-full sm:w-auto">
              Get Started for Free
            </button>
            <button className="px-10 py-5 text-xl font-bold glass rounded-full hover:bg-white/10 transition-all w-full sm:w-auto">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
