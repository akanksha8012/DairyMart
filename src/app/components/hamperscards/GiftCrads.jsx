"use client";
import Image from "next/image";

const gifts = [
  {
    id: 1,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift1.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
  {
    id: 2,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift2.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
  {
    id: 3,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift3.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
  {
    id: 4,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift4.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
  {
    id: 5,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift5.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
  {
    id: 6,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift6.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
  {
    id: 7,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift7.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
  {
    id: 8,
    title: "Pure Diwali Hamper",
    image: "/hamper/gift8.svg",
    oldPrice: "₹1042",
    price: "₹874",
  },
];

export default function GiftCards() {
  return (
    <section className="bg-white py-8 md:py-10">
      <div className="max-w-[1400px] ">
        
        {/* GRID */}
        <div className="grid grid-cols-1  lg:grid-cols-2 lg:gap-12 sm:gap-8">
          {gifts.map((gift) => (
            <div
              key={gift.id}
             className="
  border border-teal-500 rounded-sm
  p-4  lg:p-6
  flex flex-col
  w-full
  max-w-[320px] sm:max-w-[420px] lg:max-w-[520px]
  min-h-[410px] sm:min-h-[480px] lg:min-h-[510px]
"

            >
              {/* IMAGE */}
              <div className="relative w-full  bg-white">
                <Image
                  src={gift.image}
                  alt={gift.title}
                  width={500}
                  height={500}
                  className="object-cover"
                />
              </div>

              {/* TITLE + PRICE */}
              <div className="flex justify-between mt-6">
                <span className="px-4 sm:px-6 py-1.5 sm:py-2 border border-teal-500 rounded-full text-sm sm:text-base text-teal-700 font-medium">
                  {gift.title}
                </span>

                <span className="px-3 sm:px-5 py-1.5 sm:py-2 border border-teal-500 rounded-full text-sm sm:text-base">
                  <span className="line-through text-gray-400 mr-1 sm:mr-2">
                    {gift.oldPrice}
                  </span>
                  <span className="text-teal-700 font-semibold">
                    {gift.price}
                  </span>
                </span>
              </div>

              {/* BUTTONS */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
                <button className="bg-teal-700 text-white py-2.5 sm:py-3 text-sm sm:text-base font-medium hover:bg-teal-800 transition rounded-[5px]">
                  Add to Cart
                </button>
                <button className="bg-teal-700 text-white py-2.5 sm:py-3 text-sm sm:text-base font-medium hover:bg-teal-800 transition rounded-[5px]">
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
