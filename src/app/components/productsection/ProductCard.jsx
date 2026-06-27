import React from "react";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Cow Ghee",
    subtitle: "Pure & Simple",
    price: "₹720",
    image: "/product/product1.png",
  },
  {
    id: 2,
    title: "Malai Kulfi",
    subtitle: "Smooth & Milky",
    price: "₹145",
    image: "/product/product2.png",
  },
  {
    id: 3,
    title: "Surfereni",
    subtitle: "Delicate & Sweet",
    price: "₹720",
    image: "/product/product3.png",
  },
  {
    id: 4,
    title: "Classic Curd",
    subtitle: "Fresh & Dense",
    price: "₹720",
    image: "/product/product4.png",
  },
  {
    id: 5,
    title: "Unsalted Butter",
    subtitle: "Pure & Wholesome",
    price: "₹65",
    image: "/product/product5.png",
  },
  {
    id: 6,
    title: "Milk",
    subtitle: "Pure & Wholesome",
    price: "₹65",
    image: "/product/product6.png",
  },
  {
    id: 7,
    title: "Milky Toffee",
    subtitle: "Rich & Chewy",
    price: "₹720",
    image: "/product/product7.png",
  },
  {
    id: 8,
    title: "Malai Paneer",
    subtitle: "Made with whole Milk",
    price: "₹720",
    image: "/product/product8.png",
  },
];

const ProductCard = () => {
  return (
    <section className="w-full bg-white py-15 px-8  lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-8 sm:mb-10 text-center sm:text-left">
          Dairy dreams are made of these
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              {/* Card */}
              <div
                className="
                  w-full rounded-[20px] border border-teal-400 p-4
                  transition-all duration-300 ease-out
                  hover:shadow-xl hover:-translate-y-1 hover:border-teal-500
                "
              >
                <div className="relative w-full h-48 sm:h-56 rounded-[15px] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Text */}
                <div className="mt-4">
                  <p className="text-xs text-gray-500">{item.subtitle}</p>
                  <div className="flex justify-between items-center mt-1">
                    <h3 className="text-sm sm:text-base font-medium">
                      {item.title}
                    </h3>
                    <span className="text-sm sm:text-base font-semibold">
                      {item.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className=" w-full flex justify-between px-3 mt-5">
                <button className="flex items-center gap-2 bg-teal-600 text-white px-5 py-2 rounded-full text-sm hover:bg-teal-700 transition">
                  Add to Cart
                  <ShoppingBag size={16} />
                </button>

                <button className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-600 text-white hover:bg-teal-700 transition">
                  <Heart size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCard;
