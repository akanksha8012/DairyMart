"use client";
import { useState } from "react";

const faqs = [
  {
    question: "What Can I Include in a Diwali Gift Hamper?",
    answer:
      "You can include sweets, dry fruits, dairy products, snacks, festive décor items, and personalized notes based on your preference.",
  },
  {
    question: "What is a corporate gift item?",
    answer:
      "A corporate gift item is a thoughtfully selected product given to clients, employees, or partners to strengthen professional relationships.",
  },
  {
    question: "How do I choose the best corporate gift?",
    answer:
      "Choose gifts that align with your brand, fit your budget, and add value or utility for the recipient.",
  },
  {
    question: "Why does corporate gifting matter?",
    answer:
      "Corporate gifting helps build trust, improve brand recall, and strengthen long-term relationships.",
  },
  {
    question: "Can I customise the contents of the gift hampers?",
    answer:
      "Yes, all hampers can be fully customised based on your requirements and budget.",
  },
  {
    question:
      "Can I include a personalised message with the gift hampers?",
    answer:
      "Absolutely! You can add a personalised note or message card with each hamper.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-6 py-5">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-15">
          Frequently asked questions
        </h2>

        {/* FAQ List */}
        <div className="space-y-10">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className=" pb-4"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left text-teal-700 font-medium text-base md:text-lg focus:outline-none"
              >
                <span>{faq.question}</span>

                {/* Arrow */}
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Answer */}
              {openIndex === index && (
                <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

