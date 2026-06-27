"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const partners = [
  { id: 1, name: "BigBasket", src: "/contact/bigbasket.svg" },
  { id: 2, name: "Society Stores", src: "/contact/dmart.svg" },
  { id: 3, name: "Google", src: "/contact/bigbasket.svg" },
  { id: 4, name: "Amazon", src: "/contact/amazon.svg" },
  { id: 5, name: "Zomato", src: "/contact/zomato.svg" },
  { id: 6, name: "Nature’s Basket", src: "/contact/natureBasket.svg" },
  { id: 7, name: "Reliance Retail", src: "/contact/reliance.svg" },
  { id: 8, name: "BigBasket", src: "/contact/bigbasket.svg" },
  { id: 9, name: "Society Stores", src: "/contact/dmart.svg" },
  { id: 10, name: "Google", src: "/contact/bigbasket.svg" },
  { id: 11, name: "Amazon", src: "/contact/amazon.svg" },
  { id: 12, name: "Zomato", src: "/contact/zomato.svg" },
];

const RetailPartnersSlider = () => {
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1); // 1 → right, -1 → left

  const itemWidth = 200; // width per logo item
  const totalWidth = partners.length * itemWidth;

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => {
        const next = prev + direction * 1.5;

        // reached end → reverse
        if (next >= totalWidth - window.innerWidth && direction === 1) {
          setDirection(-1);
          return next;
        }

        // reached start → reverse
        if (next <= 0 && direction === -1) {
          setDirection(1);
          return 0;
        }

        return next;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [direction, totalWidth]);

  return (
    <section className="bg-white py-16 overflow-hidden">
      <h2 className="text-4xl font-semibold text-start px-10  mb-15">
        Retail Partners
      </h2>

      <div className="relative w-full overflow-hidden fade-layout">
        <div
          className="flex gap-16 items-center transition-transform duration-75 ease-linear"
          style={{ transform: `translateX(-${position}px)` }}
        >
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="min-w-[200px] flex justify-center items-center"
            >
              <Image
                src={partner.src}
                alt={partner.name}
                width={160}
                height={80}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RetailPartnersSlider;
