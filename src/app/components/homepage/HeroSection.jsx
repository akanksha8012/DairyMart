import React from "react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <>
      {/* SECTION 1 */}
      <div className="max-w-7xl bg-white py-10 md:py-20 mx-auto">
        <div className="w-full px-4 md:px-10 relative">
          
          {/* Heading */}
          <h1
            className="text-[#248784] font-bold text-center
                       text-4xl sm:text-6xl md:text-8xl lg:text-9xl"
          >
            Ecofirm & Dairy
          </h1>

          {/* Paragraph */}
          <p
            className="text-md mt-6 md:mt-20 
                       px-4 md:px-10 
                       md:ml-20 
                       md:w-100 
                       text-center md:text-left"
          >
            White shark toadfish cutthroat trout dusky grouper rocket danio bass
            queen parrotfish North American.
          </p>

          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <Image
              src="/logofooter.svg"
              width={149}
              height={149}
              className="mt-5 md:ml-20 md:pl-6"
              alt="footer"
            />
          </div>
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="relative w-full">
        
        {/* Background Image */}
        <Image
          src="/al.jpg"
          alt="Background"
          width={1443}
          height={773}
          className="w-full h-auto object-cover"
          priority
        />

        {/* Overlay Image */}
        <div
          className="absolute inset-0 
                     flex justify-center md:justify-end 
                     items-center 
                     px-4 md:px-20 
                     md:mr-20"
        >
          <Image
            src="/dairimage.png"
            alt="Overlay"
            width={700}
            height={801}
            className="w-[200px] mb-14  md:w-[450px] lg:w-[600px] relative lg:top-[-430]"
          />
        </div>

      </div>
    </>
  );
};

export default HeroSection;
