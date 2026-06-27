"use client";
import Image from "next/image";
import {
  ClockIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

export default function StoreLocations() {
  const locations = [
    {
      title: "Marine Lines",
      time: "Mon - Sun, 08 am - 12.00 am",
      phone: "+91-22-67752222",
      whatsapp: "9987822225",
      address:
        "Shop number 12/13, Jayant Villa, Tilak Rd, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400077",
    },
    {
      title: "Ghatkopar",
      time: "Mon - Sun, 09 am - 1:30 am",
      phone: "+91-22-67752281",
      whatsapp: "89768 62281",
      address:
        "Shop number 12/13, Jayant Villa, Tilak Rd, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400077",
    },
    {
      title: "Borivali",
      time: "Mon - Sun, 08 am - 12.00 am",
      phone: "+91-22-67752222",
      whatsapp: "9987822225",
      address:
        "Shop number 12/13, Jayant Villa, Tilak Rd, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400077",
    },
    {
      title: "Dairyland Parlour",
      time: "Mon - Sun, 08 am - 12.00 am",
      phone: "+91-22-67752222",
      whatsapp: "9987822225",
      address:
        "Shop number 12/13, Jayant Villa, Tilak Rd, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400077",
    },
  ];

  return (
    <section className="py-18 bg-white px-15">
      <div className="max-w-[1400px]   md:px-16 py-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          
          {/* LEFT CONTENT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {locations.map((loc, idx) => (
              <div key={idx}>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#248784] mb-3">
                  {loc.title}
                </h3>

                <p className="text-gray-800 text-sm sm:text-base mb-4 leading-relaxed">
                  {loc.address}
                </p>

                <div className="space-y-2 text-[#248784] text-sm sm:text-base">
                  <div className="flex items-center gap-2">
                    <ClockIcon className="w-5 h-5" />
                    <span>{loc.time}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <PhoneIcon className="w-5 h-5" />
                    <span>Contact: {loc.phone}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-lg">💬</span>
                    <span>WhatsApp: {loc.whatsapp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT MAP */}
          <div className="flex justify-center ">
            <div className="relative w-full max-w-[420px] aspect-[3/4]">
              <Image
                src="/address.png" // replace with your actual map image path
                alt="Store Locations Map"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
