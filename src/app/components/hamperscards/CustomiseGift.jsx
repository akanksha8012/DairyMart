"use client";
import Image from "next/image";

export default function CustomiseGift() {
  return (
    <section className="bg-[#E9FEFC] min-h-screen flex items-center py-16">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-15 lg:py-16">
        
        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          
          {/* LEFT IMAGE */}
          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[580px] aspect-square">
              <Image
                src="/hamper/customisecard.png"
                alt="Custom Gift Box"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="flex justify-center items-center px-5">
            <div className="w-full max-w-[520px] text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6">
                Customise your gift boxes with us!
              </h2>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 bg-white text-[#248784] border border-[#248784] rounded-md"
                />

                <div className="flex gap-3">
                  <div className="flex items-center px-3 bg-white text-[#248784] border border-[#248784] rounded-md">
                    🇮🇳
                  </div>
                  <input
                    type="text"
                    placeholder="Phone Number"
                    className="flex-1 px-4 py-3 bg-white text-[#248784] border border-[#248784] rounded-md"
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-white text-[#248784] border border-[#248784] rounded-md"
                />

                <input
                  type="text"
                  placeholder="Address"
                  className="w-full px-4 py-3 bg-white text-[#248784] border border-[#248784] rounded-md"
                />

                <textarea
                  rows="3"
                  placeholder="Requirement"
                  className="w-full px-4 py-3 bg-white text-[#248784] border border-[#248784] rounded-md"
                />

                <button
                  type="submit"
                  className="w-full bg-[#248784] text-white py-4 rounded-md font-medium text-lg"
                >
                  Submit
                </button>

                <p className="text-xs text-gray-500 leading-relaxed text-center lg:text-left">
                  By signing up, you agree to receive marketing messages at the
                  phone number or email provided. Msg and data rates may apply.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
