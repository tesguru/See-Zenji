import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import DiscoverBanner from "@/components/home/DiscoverBanner";
import ExploreCollection from "@/components/home/ExploreCollection";
import ExploreZanzibar from "@/components/home/ExploreZanzibar";
import HandpickedVillas from "@/components/home/HandpickedVillas";
import SearchBar from "@/components/home/SearchBar";
import { SearchDockProvider } from "@/components/home/SearchDock";
import TrustSection from "@/components/home/TrustSection";
import VillaGallery from "@/components/home/VillaGallery";
import VillaSpecialist from "@/components/home/VillaSpecialist";

export default function Home() {
  return (
    <SearchDockProvider>
      <Navbar />
      <main>
        <div className="bg-linear-to-b from-[#deecf3] via-[#edf5f7] via-45% to-white to-90%">
          <div className="mx-auto max-w-[1440px] px-[18px] pb-16 md:px-10 lg:px-[67px]">
            <h1 className="animate-fade-up mx-auto max-w-sm pt-8 text-center text-[28px] leading-[1.25] font-semibold md:max-w-none md:pt-14 md:text-4xl">
              Find your <em>perfect</em> stay in Zanzibar
            </h1>
            <div className="animate-fade-up-delay-1 relative z-40">
              <SearchBar />
            </div>
            <div className="animate-fade-up-delay-2 relative z-0">
              <VillaGallery />
            </div>
          </div>
        </div>
        <TrustSection />
        <HandpickedVillas />

        {/* Pinned "More to Zanzibar" section; content below scrolls over it. */}
        <ExploreZanzibar />
        <div className="relative z-10 bg-white lg:motion-safe:-mt-[100svh]">
          <ExploreCollection />
          <DiscoverBanner />
          <VillaSpecialist />
          <Footer />
        </div>
      </main>
    </SearchDockProvider>
  );
}
