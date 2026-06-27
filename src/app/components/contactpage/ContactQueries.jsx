// "use client";
// import React from "react";

// export default function ContactQueries() {
//   return (
//     <section className="bg-[#E9FEFC] py-8 sm:py-14">
//       <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        
//         {/* GRID */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          
//           {/* LEFT: FORM */}
//           <div className="w-full max-w-[620px] mx-auto">
//             <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
//               Your Queries
//             </h2>

//             <form className="space-y-4">
//               {/* Name */}
//               <input
//                 type="text"
//                 placeholder="Name"
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:outline-none focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Phone */}
//               <div className="flex gap-3">
//                 <div className="flex items-center gap-2 px-3 border border-[#248784] rounded-md bg-white">
//                   🇮🇳
//                   <svg
//                     className="w-4 h-4 text-gray-500"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     viewBox="0 0 24 24"
//                   >
//                     <path d="M6 9l6 6 6-6" />
//                   </svg>
//                 </div>

//                 <input
//                   type="text"
//                   placeholder="Phone Number"
//                   className="flex-1 px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:outline-none focus:ring-2 focus:ring-[#248784]"
//                 />
//               </div>

//               {/* Email */}
//               <input
//                 type="email"
//                 placeholder="Email"
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:outline-none focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Address */}
//               <input
//                 type="text"
//                 placeholder="Address"
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:outline-none focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Requirement */}
//               <textarea
//                 rows={4}
//                 placeholder="Requirement"
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:outline-none focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Submit */}
//               <button
//                 type="submit"
//                 className="w-full bg-[#248784] text-white py-3 rounded-md font-medium text-lg hover:bg-teal-800 transition"
//               >
//                 Submit
//               </button>
//             </form>
//           </div>

//           {/* RIGHT: CONTACT INFO */}
//           <div className="w-full max-w-[420px] mx-auto">
//             <div className="space-y-8 text-left">
              
//               {/* EXPORTS */}
//               <div>
//                 <h3 className="text-xl sm:text-2xl font-semibold text-[#248784] mb-2">
//                   For Exports
//                 </h3>
//                 <p className="text-base text-gray-800">
//                   Contact: +91 98676 64568
//                 </p>
//                 <p className="text-base text-gray-800">
//                   Email: exports@parsidairyfarm.com
//                 </p>
//               </div>

//               {/* CORPORATE */}
//               <div>
//                 <h3 className="text-xl sm:text-2xl font-semibold text-[#248784] mb-2">
//                   For Corporate Orders
//                 </h3>
//                 <p className="text-base text-gray-800">
//                   Contact: +91 98676 64568
//                 </p>
//                 <p className="text-base text-gray-800">
//                   Email: exports@parsidairyfarm.com
//                 </p>
//               </div>

//               {/* JOBS */}
//               <div>
//                 <h3 className="text-xl sm:text-2xl font-semibold text-[#248784] mb-2">
//                   For Jobs
//                 </h3>
//                 <p className="text-base text-gray-800">
//                   Contact: +91 98676 64568
//                 </p>
//                 <p className="text-base text-gray-800">
//                   Email: exports@parsidairyfarm.com
//                 </p>
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";
// import React, { useState } from "react";

// export default function ContactQueries() {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     address: "",
//     requirement: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

// const handleChange = (e) => {
//   const { name, value } = e.target;
//   setForm((prev) => ({
//     ...prev,
//     [name]: value,
//   }));
// };


//  const handleSubmit = (e) => {
//   e.preventDefault();
//   setError("");

//   if (!form.name || !form.phone || !form.email) {
//     setError("Please fill in all required fields.");
//     return;
//   }

//   // submit logic here
// };


//     setLoading(true);

//     // Simulate API call
//     setTimeout(() => {
//       console.log("Form submitted:", form);
//       setLoading(false);
//       alert("Query submitted successfully!");
//       setForm({
//         name: "",
//         phone: "",
//         email: "",
//         address: "",
//         requirement: "",
//       });
//     }, 1200);
//   }

//   return (
//     <section className="bg-[#E9FEFC] py-8 sm:py-14">
//       <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

//           {/* LEFT: FORM */}
//           <div className="w-full max-w-[620px] mx-auto">
//             <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
//               Your Queries
//             </h2>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               {/* Name */}
//               <input
//                 name="name"
//                 type="text"
//                 placeholder="Name *"
//                 value={form.name}
//                 onChange={handleChange}
//                 autoComplete="name"
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Phone */}
//               <div className="flex gap-3">
//                 <div className="flex items-center gap-2 px-3 border border-[#248784] rounded-md bg-white">
//                   🇮🇳
//                 </div>

//                 <input
//                   name="phone"
//                   type="tel"
//                   placeholder="Phone Number *"
//                   value={form.phone}
//                   onChange={handleChange}
//                   autoComplete="tel"
//                   className="flex-1 px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:ring-2 focus:ring-[#248784]"
//                 />
//               </div>

//               {/* Email */}
//               <input
//                 name="email"
//                 type="email"
//                 placeholder="Email *"
//                 value={form.email}
//                 onChange={handleChange}
//                 autoComplete="email"
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Address */}
//               <input
//                 name="address"
//                 type="text"
//                 placeholder="Address"
//                 value={form.address}
//                 onChange={handleChange}
//                 autoComplete="street-address"
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Requirement */}
//               <textarea
//                 name="requirement"
//                 rows={4}
//                 placeholder="Requirement"
//                 value={form.requirement}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-[#248784] rounded-md text-[#248784] bg-white focus:ring-2 focus:ring-[#248784]"
//               />

//               {/* Error */}
//               {error && (
//                 <p className="text-red-600 text-sm">{error}</p>
//               )}

//               {/* Submit */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className={`w-full py-3 rounded-md font-medium text-lg transition
//                   ${loading
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-[#248784] text-white hover:bg-teal-800"}
//                 `}
//               >
//                 {loading ? "Submitting..." : "Submit"}
//               </button>
//             </form>
//           </div>

//           {/* RIGHT: CONTACT INFO */}
//           <div className="w-full max-w-[420px] mx-auto">
//             <div className="space-y-8">
//               {[
//                 "For Exports",
//                 "For Corporate Orders",
//                 "For Jobs",
//               ].map((title) => (
//                 <div key={title}>
//                   <h3 className="text-xl sm:text-2xl font-semibold text-[#248784] mb-2">
//                     {title}
//                   </h3>
//                   <a
//                     href="tel:+919867664568"
//                     className="block text-gray-800 hover:underline"
//                   >
//                     Contact: +91 98676 64568
//                   </a>
//                   <a
//                     href="mailto:exports@parsidairyfarm.com"
//                     className="block text-gray-800 hover:underline"
//                   >
//                     Email: exports@parsidairyfarm.com
//                   </a>
//                 </div>
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );


//
"use client";
import React, { useState } from "react";

export default function ContactQueries() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    requirement: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.phone || !form.email) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    // Simulated API call
    setTimeout(() => {
      console.log("Form submitted:", form);
      setLoading(false);
      alert("Query submitted successfully!");

      setForm({
        name: "",
        phone: "",
        email: "",
        address: "",
        requirement: "",
      });
    }, 1200);
  };

  return (
    <section className="bg-[#E9FEFC] py-8 sm:py-14">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* LEFT: FORM */}
          <div className="w-full max-w-[620px] mx-auto">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
              Your Queries
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                type="text"
                placeholder="Name *"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                className="w-full px-4 py-3 border border-[#248784] rounded-md bg-white focus:ring-2 focus:ring-[#248784]"
              />

              <div className="flex gap-3">
                <div className="flex items-center px-3 border border-[#248784] rounded-md bg-white">
                  🇮🇳
                </div>

                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  className="flex-1 px-4 py-3 border border-[#248784] rounded-md bg-white focus:ring-2 focus:ring-[#248784]"
                />
              </div>

              <input
                name="email"
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                className="w-full px-4 py-3 border border-[#248784] rounded-md bg-white focus:ring-2 focus:ring-[#248784]"
              />

              <input
                name="address"
                type="text"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                autoComplete="street-address"
                className="w-full px-4 py-3 border border-[#248784] rounded-md bg-white focus:ring-2 focus:ring-[#248784]"
              />

              <textarea
                name="requirement"
                rows={4}
                placeholder="Requirement"
                value={form.requirement}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#248784] rounded-md bg-white focus:ring-2 focus:ring-[#248784]"
              />

              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-md font-medium text-lg transition
                  ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-[#248784] text-white hover:bg-teal-800"
                  }`}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>

          {/* RIGHT: CONTACT INFO */}
          <div className="w-full max-w-[420px] mx-auto mt-12">
            <div className="space-y-8">
              {[
                "For Exports",
                "For Corporate Orders",
                "For Jobs",
              ].map((title) => (
                <div key={title}>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#248784] mb-2">
                    {title}
                  </h3>
                  <a
                    href="tel:+919867664568"
                    className="block text-gray-800 hover:underline"
                  >
                    Contact: +91 98676 64568
                  </a>
                  <a
                    href="mailto:exports@parsidairyfarm.com"
                    className="block text-gray-800 hover:underline"
                  >
                    Email: exports@parsidairyfarm.com
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
