import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LandingShowcase } from "@/components/landing/LandingShowcase";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <LandingShowcase />
      </div>
      <Footer />
    </div>
  );
}
