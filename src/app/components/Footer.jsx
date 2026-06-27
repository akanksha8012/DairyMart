// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { Instagram, Twitter, Facebook, AtSign, Send } from "lucide-react";

// export default function Footer() {
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     setMessage("");

//     if (!email) {
//       setMessage("Please enter your email.");
//       return;
//     }

//     setLoading(true);

//     setTimeout(() => {
//       console.log("Subscribed email:", email);
//       setLoading(false);
//       setEmail("");
//       setMessage("Thanks for subscribing!");
//     }, 1000);
//   };

//   return (
//     <footer className="bg-[#248784] text-white overflow-hidden">
//       {/* Top decorative image (mobile only effect) */}
//       <Image
//         src="/footer/footerdesign.png"
//         alt="Footer decoration"
//         width={1920}
//         height={200}
//         className="w-full -mt-6 md:mt-0"
//         priority
//       />

//       <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
//         {/* Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          
//           {/* COLUMN 1 */}
//           <div className="space-y-6">
//             {/* Logo */}
//             <div className="flex items-center gap-3 justify-start">
//               <Image
//                 src="/footer/footerlogo.png"
//                 alt="Pure Dairy"
//                 width={40}
//                 height={40}
//               />
//               <span className="text-lg font-medium">Pure Dairy</span>
//             </div>

//             <p className="text-sm opacity-80">
//               Every moment in your child’s early years are crucial for their
//               growth and development.
//             </p>

//             {/* EMAIL SUBSCRIBE */}
//             <form
//               onSubmit={handleSubscribe}
//               className="flex border border-white/70 rounded-lg overflow-hidden max-w-sm"
//             >
//               <input
//                 type="email"
//                 placeholder="Email address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full bg-transparent px-4 py-2 text-sm outline-none placeholder-white/70"
//               />
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="px-4 hover:bg-white/10 transition"
//                 aria-label="Subscribe"
//               >
//                 <Send size={18} />
//               </button>
//             </form>

//             {message && (
//               <p className="text-xs opacity-80">{message}</p>
//             )}

//             {/* SOCIAL ICONS */}
//             <div className="flex gap-3 justify-start">
//               <SocialLink href="https://instagram.com">
//                 <Instagram size={18} />
//               </SocialLink>
//               <SocialLink href="https://twitter.com">
//                 <Twitter size={18} />
//               </SocialLink>
//               <SocialLink href="mailto:info@puredairy.com">
//                 <AtSign size={18} />
//               </SocialLink>
//               <SocialLink href="https://facebook.com">
//                 <Facebook size={18} />
//               </SocialLink>
//             </div>
//           </div>

//           {/* COLUMN 2 */}
//           <div>
//             <h4 className="mb-4 font-semibold">Home</h4>
//             <ul className="space-y-2 text-sm opacity-70">
//               <FooterLink href="/about">About Us</FooterLink>
//               <FooterLink href="/hampers">Hampers</FooterLink>
//               <FooterLink href="/products">Products</FooterLink>
//               <FooterLink href="/contact">Contact Us</FooterLink>
//             </ul>
//           </div>

//           {/* COLUMN 3 */}
//           <div>
//             <h4 className="mb-4 font-semibold">Other Services</h4>
//             <ul className="space-y-2 text-sm opacity-70">
//               <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
//               <FooterLink href="/terms">Terms of Service</FooterLink>
//               <FooterLink href="/shipping-policy">Shipping Policy</FooterLink>
//               <FooterLink href="/refund-policy">Refund Policy</FooterLink>
//             </ul>
//           </div>

//           {/* COLUMN 4 */}
//           <div>
//             <ul className="space-y-2 text-sm opacity-70 mt-0 md:mt-10">
//               <FooterLink href="/blogs">Blogs</FooterLink>
//               <FooterLink href="/media">Media</FooterLink>
//             </ul>
//           </div>
//         </div>

//         {/* BOTTOM BAR */}
//         <div className="border-t border-white/30 mt-8 pt-4 text-left text-sm opacity-80">
//           © 2025 Kinderly. All rights reserved. Designed & Developed by
//           Destiny IT service Pvt Ltd.
//         </div>
//       </div>
//     </footer>
//   );
// }

// /* SOCIAL ICON */
// function SocialLink({ href, children }) {
//   return (
//     <a
//       href={href}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="w-9 h-9 rounded-full bg-white text-[#248784] flex items-center justify-center hover:scale-105 transition"
//     >
//       {children}
//     </a>
//   );
// }

// /* FOOTER LINK */
// function FooterLink({ href, children }) {
//   return (
//     <li>
//       <a href={href} className="hover:underline hover:text-white transition">
//         {children}
//       </a>
//     </li>
//   );
// }




"use client";

import { useState } from "react";
import Image from "next/image";
import { Instagram, Twitter, Facebook, AtSign, Send } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    setMessage("");

    if (!email) {
      setMessage("Please enter your email.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      console.log("Subscribed email:", email);
      setLoading(false);
      setEmail("");
      setMessage("Thanks for subscribing!");
    }, 1000);
  };

  return (
    <footer className="relative bg-[#248784] text-white overflow-hidden">
      
      {/* Top decorative image */}
      <Image
        src="/footer/footerdesign.png"
        alt="Footer decoration"
        width={1920}
        height={200}
        className="w-full -mt-6 md:mt-0"
        priority
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-3">
        
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">

          {/* COLUMN 1 */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/footer/footerlogo.png"
                alt="Pure Dairy"
                width={40}
                height={40}
              />
              <span className="text-lg font-medium">Pure Dairy</span>
            </div>

            <p className="text-sm opacity-80">
              Every moment in your child’s early years are crucial for their
              growth and development.
            </p>

            {/* Email Subscribe */}
            <form
              onSubmit={handleSubscribe}
              className="flex border border-white/70 rounded-lg overflow-hidden max-w-sm"
            >
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-4 py-2 text-sm outline-none placeholder-white/70"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-4 hover:bg-white/10 transition"
                aria-label="Subscribe"
              >
                <Send size={18} />
              </button>
            </form>

            {message && (
              <p className="text-xs opacity-80">{message}</p>
            )}

            {/* Social Icons */}
            <div className="flex gap-3">
              <SocialLink href="https://instagram.com">
                <Instagram size={18} />
              </SocialLink>
              <SocialLink href="https://twitter.com">
                <Twitter size={18} />
              </SocialLink>
              <SocialLink href="mailto:info@puredairy.com">
                <AtSign size={18} />
              </SocialLink>
              <SocialLink href="https://facebook.com">
                <Facebook size={18} />
              </SocialLink>
            </div>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h4 className="mb-4 font-semibold">Home</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <FooterLink href="/about">About Us</FooterLink>
              <FooterLink href="/hampers">Hampers</FooterLink>
              <FooterLink href="/products">Products</FooterLink>
              <FooterLink href="/contact">Contact Us</FooterLink>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h4 className="mb-4 font-semibold">Other Services</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
              <FooterLink href="/terms">Terms of Service</FooterLink>
              <FooterLink href="/shipping-policy">Shipping Policy</FooterLink>
              <FooterLink href="/refund-policy">Refund Policy</FooterLink>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <ul className="space-y-2 text-sm opacity-70 mt-0 md:mt-10">
              <FooterLink href="/blogs">Blogs</FooterLink>
              <FooterLink href="/media">Media</FooterLink>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/30 mt-8 pt-4 text-left text-sm opacity-80">
          © 2025 Kinderly. All rights reserved. Designed & Developed by Akanksha.
        </div>
      </div>

      {/* ✅ Bottom-right small decorative image */}
      <Image
        src="/footer/footerbg.png"   // <-- change image path if needed
        alt="Footer decoration"
        width={650}
        height={120}
        className="absolute bottom-4 right-4 opacity-80 pointer-events-none hidden sm:block"
      />
    </footer>
  );
}

/* SOCIAL ICON */
function SocialLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 rounded-full bg-white text-[#248784] flex items-center justify-center hover:scale-105 transition"
    >
      {children}
    </a>
  );
}

/* FOOTER LINK */
function FooterLink({ href, children }) {
  return (
    <li>
      <a href={href} className="hover:underline hover:text-white transition">
        {children}
      </a>
    </li>
  );
}
