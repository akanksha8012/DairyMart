import Image from "next/image";

export default function OurVision() {
  return (
    <section className="w-full bg-[#248784] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-15">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Content */}
          <div className="lg:mb-15 ml-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-black">
              Our Vision
            </h2>

            <ul className="mt-8 space-y-6">
              <VisionItem text="To provide fresh and pure dairy products to consumers every day" />
              <VisionItem text="To grow the income of farmers and create self-employment opportunities for them." />
              <VisionItem text="To help our partners build and grow their business." />
              <VisionItem text="To create a vibrant work environment that provides people opportunities to develop and grow with the organisation." />
            </ul>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[320px] sm:h-[400px]  md:h-[460px] lg:h-[520px]">
            <Image
              src="/about/cowimg.png" // place image in public folder
              alt="Fresh Milk Vision"
              fill
              className="object-contain"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}

function VisionItem({ text }) {
  return (
    <li className="flex items-start gap-4">
      <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full border border-white text-white">
        🐄
      </span>
      <p className="text-sm sm:text-base text-white leading-relaxed">
        {text}
      </p>
    </li>
  );
}
