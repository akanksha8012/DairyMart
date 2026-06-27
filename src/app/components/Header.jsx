"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="relative w-full bg-white z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/headerlogo.png"
              width={180}
              height={40}
              alt="Header logo"
              priority
              className="cursor-pointer hover:opacity-80 transition"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10 bg-[#F3F3F380] backdrop-blur rounded-full px-8 py-4">
            <Link href="/" className="hover:text-[#248784]">Home</Link>
            <Link href="/about" className="flex items-center gap-1 hover:text-[#248784]">
              About us 
            </Link>
            <Link href="/hampers" className="hover:text-[#248784]">Hampers</Link>
            <Link href="/product" className="hover:text-[#248784]">Products</Link>
            <Link href="/contact" className="hover:text-[#248784]">Contact</Link>
          </nav>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center gap-4">
            {["/navlogo1.png", "/navlogo2.png", "/navlogo3.png"].map((src) => (
              <Image
                key={src}
                src={src}
                width={46}
                height={46}
                alt="icon"
                className="cursor-pointer hover:scale-110 transition"
              />
            ))}
          </div>  

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="md:hidden w-11 h-11 rounded-full bg-gradient-to-br from-[#248784] to-[#1d6f6c] text-white flex items-center justify-center shadow-lg"
          >
            <Menu size={25} />
          </button>
        </div>
      </header>

      {/* MOBILE MENU OVERLAY */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Menu Panel */}
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-gradient-to-b from-[#248784] to-[#1b5f5d] text-white shadow-2xl animate-slide-in">
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-5 border-b border-white/20">
              <span className="text-xl font-semibold">Menu</span>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center"
              >
                <X size={26} />
              </button>
            </div>

            {/* Menu Items */}
            <div className="px-6 py-5 text-lg font-medium ">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Hampers", href: "/hampers" },
                { label: "Products", href: "/product" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  <div className="flex items-center justify-between px-3 py-4 rounded-xl  hover:bg-white/20 transition">
                    <span>{item.label}</span>
                    {item.icon}
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom Icons */}
            <div className="mt-auto px-6 py-6 border-t border-white/20">
              <div className="flex justify-center gap-6">
                {["/navlogo1.png", "/navlogo2.png", "/navlogo3.png"].map(
                  (src) => (
                    <div
                      key={src}
                      className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md"
                    >
                      <Image src={src} width={50} height={38} alt="icon" />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animation */}
      <style jsx>{`
        .animate-slide-in {
          animation: slideIn 0.3s ease-out forwards;
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}
