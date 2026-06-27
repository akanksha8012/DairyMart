import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";

const products = [
  {
    id: 1,
    tag: "Pure & Simple",
    name: "Cow Ghee",
    image: "/product/product1.png",
    price: 720,
    oldPrice: 800,
  },
  {
    id: 2,
    tag: "Smooth & Milky",
    name: "Malai Kulfi",
    image: "/product/product2.png",
    price: 145,
    oldPrice: 200,
  },
  {
    id: 3,
    tag: "Delicate & Sweet",
    name: "Suterfeni",
    image: "/product/product3.png",
    price: 720,
    oldPrice: 800,
  },
  {
    id: 4,
    tag: "Fresh & Dense",
    name: "Classic Curd",
    image: "/product/product4.png",
    price: 720,
    oldPrice: 800,
  },
  {
    id: 5,
    tag: "Fresh & Dense",
    name: "Classic Curd",
    image: "/product/product5.png",
    price: 720,
    oldPrice: 800,
  },
  {
    id: 6,
    tag: "Fresh & Dense",
    name: "Classic Curd",
    image: "/product/product6.png",
    price: 720,
    oldPrice: 800,
  },
  {
    id: 7,
    tag: "Fresh & Dense",
    name: "Classic Curd",
    image: "/product/product7.png",
    price: 720,
    oldPrice: 800,
  },
  {
    id: 8,
    tag: "Fresh & Dense",
    name: "Classic Curd",
    image: "/product/product8.png",
    price: 720,
    oldPrice: 800,
  },
];

export default function DairyCategory() {
  return (
    <section className="bg-[#E9FFFF] py-16">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 px-10">
          Dairy dreams are made of these
        </h2>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 gap-10 sm:gap-8 px-4 sm:px-6 lg:px-2">
          {products.map((item) => (
            <div key={item.id} className="flex flex-col">
              {/* Card */}
              <div className="rounded-2xl border border-teal-600 bg-white p-3 sm:p-4">
                {/* Image */}
                <div className="relative w-full h-[170px] sm:h-[200px] md:h-[220px] rounded-xl overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="mt-3 space-y-1">
                  <p className="text-xs text-gray-500">{item.tag}</p>

                  <h3 className="text-base sm:text-lg font-semibold leading-snug">
                    {item.name}
                  </h3>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xs sm:text-sm text-gray-400 line-through">
                      ₹{item.oldPrice}
                    </span>
                    <span className="text-lg sm:text-xl font-semibold text-gray-900">
                      ₹{item.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 mt-3">
                <button className="flex-1 flex items-center justify-center gap-2 bg-teal-700 text-white py-2.5 sm:py-3 rounded-full hover:bg-teal-800 transition text-sm sm:text-base">
                  Add to Cart
                  <ShoppingBag size={18} />
                </button>

                <button className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border border-teal-700 flex items-center justify-center text-teal-700 hover:bg-teal-700 hover:text-white transition">
                  <Heart size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
