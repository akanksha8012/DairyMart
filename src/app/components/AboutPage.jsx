import Image from "next/image";
import SlidingBar from "./homepage/SlidingBar";
import DairyStatsSection from "./aboutpagesection/DairyStatsSection";
import OurValues from "./aboutpagesection/OurValues";
import ContactSection from "./ContactSection";
import GallerySection from "./homepage/GallerySection";
import OurVision from "./aboutpagesection/OurVision";
import RetailPartnersSlider from "./contactpage/RetailPartnersSlider";

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full">
        {/* Background Image */}
        <Image
          src="/about/aboutbgimage.png"
          alt="Village Background"
          fill
          priority
          className="object-cover"
        />

        {/* Gradient Overlay (for readability) */}
        <div className="absolute inset-0 bg-black/30" />

        {/* HERO CONTENT */}
        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <div className="max-w-xl text-center text-white space-y-4 sm:space-y-6">
            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold font-urbanist drop-shadow-2xl">
              Bringing tradition
            </h1>

            {/* Subheading */}
            <p
              className="
                text-base sm:text-xl md:text-3xl
                font-semibold font-urbanist
                bg-gradient-to-l from-yellow-100 via-yellow-300 to-yellow-500
                bg-clip-text text-transparent
              "
            >
              At your table,
              <br />
              one product at a time
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base leading-relaxed text-white/90">
              Welcome to Gyan Dairy, where tradition meets excellence.
              Since our inception, we have been crafting a legacy of purity
              and quality in the heart of Uttar Pradesh. We aim to redefine
              freshness, elevate standards and enrich lives with each
              product we deliver.
            </p>
          </div>
        </div>
      </section>

      {/* REST OF PAGE */}
      <section className="relative z-10 bg-white">
        <SlidingBar />
        <DairyStatsSection />
        <OurValues />
        <ContactSection />
        <GallerySection />
        <OurVision />
        <RetailPartnersSlider />
      </section>
    </main>
  );
}
