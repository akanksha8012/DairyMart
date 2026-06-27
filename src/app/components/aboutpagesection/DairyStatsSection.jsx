export default function DairyStatsSection() {
  return (
    <section className="w-full bg-white py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        
        {/* Heading */}
        <div className="max-w-3xl lg:ml-15">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-urbanist text-gray-900">
            Crafting Dairy Goodness <br className=" sm:block" />
            with Passion
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-500 ">
            Established in 2007 Pure Dairy began with two products – Pure Skimmed
            Milk Powder and Gyan Desi Ghee. Under the leadership of Mr. Jai Agarwal
            and Mr. Anuj Agarwal, Gyan is now the largest private dairy in eastern
            UP, ranking among the top 3 brands of Fresh Milk and Milk Products.
            With over 15 years of dynamic growth, Gyan has transformed into a
            trusted dairy brand. Employing 1000+ people and operating 4 facilities
            across UP, we are dedicated to delivering premium dairy products,
            supporting farmers, and providing consumers with safe, hygienic,
            top-quality dairy products.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-10 text-center">
          
          <StatItem value="3K+" label="Village level collection" />
          <StatItem value="20K+" label="Pure Fresh home deliveries" />
          <StatItem value="60K+" label="Pure Fresh stores" />

          <StatItem value="35K+" label="Retail points" />
          <StatItem value="500K+" label="Distributors" />
          <StatItem value="250K+" label="Dairy farmers" />

        </div>
      </div>
    </section>
  );
}

function StatItem({ value, label }) {
  return (
    <div>
      <div className="text-4xl md:text-5xl font-bold text-gray-900">
        {value}
      </div>
      <div className="mt-2 text-base text-teal-600 font-medium">
        {label}
      </div>
    </div>
  );
}
