export default function OurValues() {
  return (
    <section className="w-full bg-[#E4FFFE] py-14 md:py-24 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl lg:ml-10 text-left">
        
        {/* Header */}
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-urbanist text-gray-900">
            Our Values
          </h2>

          <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            To make pure and wholesome dairy accessible to every home,
            because purity is not just a choice but everyone’s right.
          </p>
        </div>

        {/* Values Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          
          <ValueItem
            title="CUSTOMER CENTRICITY"
            description="Dedicated to delivering pure, fresh and high-quality products, focusing on customer satisfaction."
          />

          <ValueItem
            title="COLLABORATION"
            description="Believes in the power of collaboration to thrive, evolve and conquer the market together."
          />

          <ValueItem
            title="RESPECT"
            description="Values and respects people, community and needs, fostering a positive work culture."
          />

          <ValueItem
            title="QUALITY"
            description="From farm to table, we ensure each product meets our stringent standards for purity and freshness."
          />

          <ValueItem
            title="INNOVATION"
            description="Driven by a hunger for innovation, adopting cutting-edge technology to create value in the dairy industry."
          />
        </div>
      </div>
    </section>
  );
}

function ValueItem({ title, description }) {
  return (
    <div className="max-w-md text-left">
      <h3 className="text-sm sm:text-base md:text-2xl font-semibold tracking-wide text-gray-900 uppercase">
        {title}
      </h3>
      <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
