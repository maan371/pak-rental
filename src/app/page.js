import Hero from "@/components/Hero";
import SearchBox from "@/components/SearchBox";
import FeaturedCars from "@/components/FeaturedCars";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-slate-100 min-h-screen">
      <Hero />
      <SearchBox />
      <FeaturedCars />
      <Footer />
    </main>
  );
}