
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function GallerySection() {
  const images = [
    "/galleryimage1.png",
    "/galleryimage2.png",
    "/galleryimage3.png",
    "/galleryimage4.png",
    "/galleryimage1.png",
    "/galleryimage2.png",
    "/galleryimage3.png",
    "/galleryimage4.png",
  ];

  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);

  const itemWidth = 280;
  const totalWidth = images.length * itemWidth;

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => {
        const newPosition = prev + direction * 2;

        if (newPosition >= totalWidth - window.innerWidth && direction === 1) {
          setDirection(-1);
          return prev;
        }

        if (newPosition <= 0 && direction === -1) {
          setDirection(1);
          return 0;
        }

        return newPosition;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [direction, totalWidth]);

  return (
    <section className="bg-[#E9FEFC] py-12 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto ">
        
        {/* Heading */}
        <div className="text-start px-7 mb-10 md:mb-16 md:pl-15 md:ml-10">
          <p className="text-[#248784] text-base sm:text-lg md:text-xl">
            Pure Dairy Project Social Media Posts
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mt-3">
            Gallery Of Our Products
          </h2>

          <div className="flex items-center gap-3 mt-4">
            <span className="h-[2px] w-16 md:w-24 bg-teal-600"></span>
            <span className="h-[2px] w-6 md:w-10 bg-teal-600"></span>
          </div>
        </div>

        {/* Gallery */}
        <section className="py-4 overflow-hidden">
          <div className="relative w-full ease-linear gallery">
            <div
              className="relative  flex gap-4 md:gap-6 transition-transform duration-100"
              style={{ transform: `translateX(-${position}px)` }}
            >
              {images.map((src, i) => (
                <div
                  key={i}
                  className="w-[200px] sm:w-[240px] md:w-[280px] flex-shrink-0"
                >
                  <Image
                    src={src}
                    alt="Gallery"
                    width={350}
                    height={350}
                    className="w-full h-auto object-cover rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:items-center">
          
          <div className="relative flex items-center justify-center md:justify-start">
            <Image
              src="/gallerybg.svg"
              alt="Decoration"
              width={287}
              height={120}
              className="absolute -left-8 top-1/2 -translate-y-1/2 hidden md:block"
            />

            <div className="text-center md:text-left px-4 md:px-24 md:ml-30">
              <p className="text-teal-600 text-sm md:text-xl uppercase mb-2 md:mb-3">
                Achievements
              </p>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
                Delivering value <br className="hidden sm:block" /> since 1956
              </h3>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 text-center md:pr-24">
              <div>
                <h4 className="text-2xl md:text-3xl font-semibold text-teal-700">250M</h4>
                <p className="text-gray-600">Growth of Harvest</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-semibold text-teal-700">98%</h4>
                <p className="text-gray-600">Happy Clients</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-semibold text-teal-700">688K</h4>
                <p className="text-gray-600">Sales of Products</p>
              </div>
            </div>

            <Image
              src="/cow.svg"
              alt="Cow"
              width={200}
              height={120}
              className="absolute -right-6 top-0 hidden md:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
