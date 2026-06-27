"use client";
import React from "react";
import Image from "next/image";
import GiftCards from "./hamperscards/GiftCrads";
import CustomiseGift from "./hamperscards/CustomiseGift";
import FAQSection from "./FAQSection";

const Hampers = () => {
  return (
    <div className="w-full max-w-7xl mx-auto overflow-hidden">
      {/* HERO IMAGE */}
      <div className="relative w-full">
        <Image
          src="/hamper/hamperbg.png"
          alt="Hampers Banner"
          width={2000}
          height={570}
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* GIFT SECTION */}
      <div className="w-full flex flex-col items-center justify-center  sm:py-12 px-5 mt-5">
        {/* Heading Row */}
        <div className="flex items-center justify-center gap-6">
          <Image
            src="/hamper/giftlogoleft.svg"
            width={100}
            height={40}
            alt="Left logo"
            className="hidden sm:block"
          />

          <p className="font-semibold text-xl sm:text-2xl md:text-3xl font-Urbanist text-center">
            Diwali Gift Hampers
          </p>

          <Image
            src="/hamper/giftlogoright.svg"
            width={100}
            height={40}
            alt="Right logo"
            className="hidden sm:block"
          />
        </div>

        {/* Description */}
        <p className="mt-3 sm:mt-4 max-w-[680px] text-center text-sm sm:text-base md:text-xl font-Raleway text-gray-700">
          Celebrate Diwali with our curated gift hampers of premium sweets and
          dairy products. Perfect for clients, friends, or family, these hampers
          create lasting memories!
        </p>

        {/* Gift Cards */}
        <div className=" mt-6 sm:mt-10">
          <GiftCards />
        </div>
      </div>

      {/* CUSTOMISE SECTION */}
      <CustomiseGift />

      {/* FAQ */}
      <FAQSection />
    </div>
  );
};

export default Hampers;
