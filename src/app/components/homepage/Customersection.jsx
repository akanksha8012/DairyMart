
// import React from "react";
// import Image from "next/image";

// const Customersection = () => {
//   return (
//     <div className="max-w-7xl mx-auto flex flex-nowrap items-center overflow-hidden px-4 sm:px-8 md:px-16 gap-6 md:gap-16 py-10 md:py-20">
      
//       {/* Image Section */}
//       <div className="w-1/2 relative h-[420px]">
        
//         {/* Main Image */}
//         <Image
//           src="/foods/customerbg.svg"
//           alt="Customer"
//           width={860}
//           height={390}
//           className="w-full h-auto"
//           priority
//         />

//         {/* Floating Image 1 */}
//         <Image
//           src="/foods/sample1.svg"
//           alt="Milk"
//           width={160}
//           height={140}
//           className="absolute left-45 bottom-20"
//         />

//         {/* Floating Image 2 */}
//         <Image
//           src="/foods/sample2.svg"
//           alt="Curd"
//           width={220}
//           height={140}
//           className="absolute left-89 top-25"
//         />

//         {/* Floating Image 3 */}
//         <Image
//           src="/foods/sample4.svg"
//           alt="Curd"
//           width={160}
//           height={120}
//           className="absolute left-45 -top-7"
//         />

//         {/* Floating Image 4 */}
//         <Image
//           src="/foods/sample3.svg"
//           alt="Milk"
//           width={160}
//           height={140}
//           className="absolute left-5 bottom-50"
//         />
//       </div>

//       {/* Content Section */}
//       <div className="w-1/2 px-2 sm:px-6 md:px-10">
//         <p className="text-sm sm:text-base md:text-xl leading-relaxed text-[#575757]">
//           "The quality of products from the Patna Dairy Project has truly exceeded
//           our expectations. Their dedication to maintaining high standards in every
//           step of production, from sourcing the finest milk to ensuring its freshness,
//           has set them apart in the market.”
//         </p>

//         <h2 className="mt-4 md:mt-6 text-base sm:text-lg md:text-xl font-semibold">
//           Mr. Anuj Sharma
//         </h2>

//         <p className="text-[#51CDC9] text-sm sm:text-base">
//           Customer
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Customersection;

import React from "react";
import Image from "next/image";

const Customersection = () => {
  return (
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center overflow-hidden px-4 sm:px-8 md:px-16 gap-8 md:gap-16 py-10 md:py-20">

      {/* Image Section */}
      <div className="w-full md:w-1/2 relative h-[300px] sm:h-[360px] md:h-[420px]">

        {/* Main Image */}
        <Image
          src="/foods/customerbg.svg"
          alt="Customer"
          width={860}
          height={390}
          className="w-full h-auto"
          priority
        />

        {/* Floating Image 1 (Milk) */}
        <Image
          src="/foods/sample1.svg"
          alt="Milk"
          width={160}
          height={140}
          className="
            absolute
            bottom-6 left-1/2 -translate-x-1/2
            md:left-[260px] md:bottom-[75px]
          "
        />

        {/* Floating Image 2 (Curd) */}
        <Image
          src="/foods/sample2.svg"
          alt="Curd"
          width={220}
          height={140}
          className="
            absolute
            top-4 right-4
            md:top-[100px] md:left-[360px]
          "
        />

        {/* Floating Image 3 */}
        <Image
          src="/foods/sample4.svg"
          alt="Curd"
          width={160}
          height={120}
          className="
            absolute
            top-0 left-4
            md:-top-[28px] md:left-[180px]
          "
        />

        {/* Floating Image 4 */}
        <Image
          src="/foods/sample3.svg"
          alt="Milk"
          width={160}
          height={140}
          className="
            absolute
            bottom-2 left-4
            md:bottom-[200px] md:left-[20px]
          "
        />
      </div>

      {/* Content Section */}
      <div className="w-full md:w-1/2 px-2 sm:px-6 md:px-10 text-center md:text-left">
        <p className="text-sm sm:text-base md:text-xl leading-relaxed text-[#575757]">
          “The quality of products from the Patna Dairy Project has truly exceeded
          our expectations. Their dedication to maintaining high standards in every
          step of production, from sourcing the finest milk to ensuring its freshness,
          has set them apart in the market.”
        </p>

        <h2 className="mt-4 md:mt-6 text-base sm:text-lg md:text-xl font-semibold">
          Mr. Anuj Sharma
        </h2>

        <p className="text-[#51CDC9] text-sm sm:text-base">
          Customer
        </p>
      </div>
    </div>
  );
};

export default Customersection;
