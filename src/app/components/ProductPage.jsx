import React from "react";
import Image from "next/image";
import SlidingBar from "./homepage/SlidingBar";
import ProductCard from "./productsection/ProductCard";
import FAQ from "./productsection/FAQ";
import ReadMore from "./productsection/ReadMore";

const ProductPage = () => {
  // Example product list (can come from API later)
  const products = [1, 2, 3];

  return (
    <main className="w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-b from-[#2EBDB8]/0 to-[#2EBDB8]">
        {/* Heading */}
        <div className="max-w-7xl mx-auto flex flex-col items-center px-2 pt-6 pb-4 sm:pt-10 sm:pb-6">
          <h1
            className="
              text-[#248784] font-semibold
              text-3xl sm:text-4xl md:text-6xl lg:text-7xl
              text-center
            "
          >
            Our Products
          </h1>
        </div>

        {/* HERO IMAGE */}
        <div className="relative top-10 w-full h-[290px]  md:h-[700px]">
          <Image
            src="/product/productbg.png"
            alt="Products background"
            fill
            priority
            className="object-cover "
          />
        </div>
      </section>

      {/* SLIDING BAR */}
      <section className="mt-8">
        <SlidingBar />
      </section>

      {/* PRODUCT SECTIONS */}
      <section className="space-y-10 sm:space-y-16 px-2 py-8 sm:py-14">
        {products.map((_, index) => (
          <ProductCard key={index} />
        ))}
      </section>

      {/* FAQ */}
      <section className="py-10 sm:py-16">
        <FAQ />
      </section>

      {/* READ MORE */}
      <section className="pb-12 sm:pb-20">
        <ReadMore />
      </section>
    </main>
  );
};

export default ProductPage;
