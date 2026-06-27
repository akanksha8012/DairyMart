import Image from "next/image";

const categories = [
  {
    id: 1,
    title: "Diwali Hamper",
    image: "/shop1.svg", // replace with your image
  },
  {
    id: 2,
    title: "Dairy Essentials",
    image: "/shop2.svg",
  },
  {
    id: 3,
    title: "Gift Hamper",
    image: "/shop3.svg",
  },
  {
    id: 4,
    title: "Classics",
    image: "/shop4.svg",
  },
];

export default function ShopSection() {
  return (
    <section className="bg-white py-16 px-10">
      <div className="container mx-auto px-5">
        {/* Heading */}
        <h2 className="text-xl md:text-4xl font-semibold mb-12 pl-10">
          Shop by Category
        </h2>

        {/* Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-28">
          {categories.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center"
            >
              {/* Image Card */}
              <div className="relative w-[265px] h-[343px] ">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                //   className="object-cover"
                />
              </div>

              {/* Title */}
              <p className="mt-2 text-lg font-medium text-teal-500">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

