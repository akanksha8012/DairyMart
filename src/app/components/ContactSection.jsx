"use client";

import { useState } from "react";
import { Phone, MapPin, Mail } from "lucide-react";
import Image from "next/image";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("");

    if (!form.email || !form.phone || !form.message) {
      setStatus("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    // Simulated API call
    setTimeout(() => {
      console.log("Contact form submitted:", form);
      setLoading(false);
      setStatus("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    }, 1200);
  };

  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT: FORM */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
            <p className="text-[#248784] text-sm mb-1">
              Have Questions?
            </p>
            <h2 className="text-2xl font-semibold mb-6">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-100 rounded-md outline-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="email"
                  type="email"
                  placeholder="Email *"
                  value={form.email}
                  onChange={handleChange}
                  className="px-4 py-3 bg-gray-100 rounded-md outline-none"
                />
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone *"
                  value={form.phone}
                  onChange={handleChange}
                  className="px-4 py-3 bg-gray-100 rounded-md outline-none"
                />
              </div>

              <textarea
                name="message"
                placeholder="Message *"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-100 rounded-md outline-none resize-none"
              />

              {status && (
                <p className="text-sm text-red-600">{status}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-md transition
                  ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-[#248784] text-white hover:bg-teal-700"
                  }
                `}
              >
                <Image
                  src="/toucharrow.svg"
                  width={24}
                  height={24}
                  alt="arrow"
                />
                {loading ? "Sending..." : "Get in touch"}
              </button>
            </form>
          </div>

          {/* RIGHT: CONTACT INFO */}
          <div className="px-2 sm:px-8">
            <h3 className="text-2xl font-semibold mb-2">
              Contact Information
            </h3>
            <p className="text-[#929292] mb-6">
              You can share your thoughts or inquire about our products.
            </p>

            <div className="space-y-6">
              {/* Hotline */}
              <div className="flex items-start gap-4">
                <div className="bg-[#248784] text-white p-4 rounded-full">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-semibold">Hotline</h4>
                  <a
                    href="tel:06122251154"
                    className="text-[#929292] hover:underline"
                  >
                    0612 - 2251154 , 2252542
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="bg-[#FFCF68] text-white p-4 rounded-full">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold">Our Location</h4>
                  <p className="text-[#929292]">
                    PURE DAIRY PROJECT
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-[#3EB8DA] text-white p-4 rounded-full">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-semibold">Official Email</h4>
                  <a
                    href="mailto:puredairy@gmail.com"
                    className="text-[#929292] hover:underline"
                  >
                    puredairy@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
