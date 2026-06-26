import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import TrustedCompanies from "@/components/TrustedCompanies";
import ProblemSection from "@/components/ProblemSection";
import AISolution from "@/components/AISolution";
import FeatureShowcase from "@/components/FeatureShowcase";
import AIDashboard from "@/components/AIDashboard";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import UniqueEffects from "@/components/UniqueEffects";

export default function Home() {
  return (
    <>
      <UniqueEffects />
      <Navigation />
      
      <main className="flex-1">
        <Hero />
        <TrustedCompanies />
        <ProblemSection />
        <AISolution />
        <FeatureShowcase />
        <AIDashboard />
        <Pricing />
        <ComparisonTable />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      
      <Footer />
    </>
  );
}
