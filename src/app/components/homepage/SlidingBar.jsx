"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const items = [
  {
    id: 1,
    title: "24/7 Support as always there for you",
    img: "/icons/shoplogo.png",
  },
  {
    id: 2,
    title: "Safe payment with any bank card",
    img: "/icons/cheeselogo.png",
  },
  {
    id: 3,
    title: "Discount 20% on Hampers",
    img: "/icons/discountlogo.png",
  },
  {
    id: 4,
    title: "Free delivery on order above ₹299",
    img: "/icons/shoplogo.png",
  },
  {
    id: 5,
    title: "Fresh products daily",
    img: "/icons/cheeselogo.png",
  },
  {
    id: 6,
    title: "Quality guaranteed",
    img: "/icons/productlogo.png",
  },
   {
    id: 7,
    title: "Discount 20% on Hampers",
    img: "/icons/discountlogo.png",
  },
  {
    id: 8,
    title: "Free delivery on order above ₹299",
    img: "/icons/shoplogo.png",
  },
];

const SlidingBar = () => {
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);

  const itemWidth = 280; // width of one item
  const totalWidth = items.length * itemWidth;

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => {
        const next = prev + direction * 1.5;

        // reverse when reaching the end
        if (next >= totalWidth - window.innerWidth && direction === 1) {
          setDirection(-1);
          return next;
        }

        // reverse when reaching the start
        if (next <= 0 && direction === -1) {
          setDirection(1);
          return 0;
        }

        return next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [direction, totalWidth]);

  return (
    <section className="bg-[#248784] py-2 overflow-hidden">
      <div className="relative w-full overflow-hidden">
        <div
          className="flex gap-8 will-change-transform"
          style={{ transform: `translateX(-${position}px)` }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 px-4 py-1 shrink-0"
              style={{ minWidth: itemWidth }}
            >
              {/* ICON */}
              <Image
                src={item.img}
                alt={item.title}
                width={28}
                height={28}
                className="object-contain"
                priority
              />

              {/* TEXT */}
              <p className="text-sm sm:text-base font-medium text-white whitespace-nowrap">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SlidingBar;
