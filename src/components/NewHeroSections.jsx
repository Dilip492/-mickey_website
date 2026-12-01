// import React, { useState } from "react";
// import { ArrowRight, Menu, X } from "lucide-react";
// import image from "../assets/bg-img.png";
// import photo from "../assets/img-1.jpg"

// const NAV_LINKS = [
//   { href: "/", label: "Home", active: true },
//   { href: "/menu", label: "Menu" },
//   { href: "/order-online", label: "Order Online" },
//   { href: "/events", label: "Events" },
//   { href: "/catering", label: "Catering & Events" },
//   { href: "/our-story", label: "Our Story" },
//   { href: "/my-mickeys", label: "My Mickey’s" },
// ];

// const UTILITY_LINKS = [
//   { href: "/gift-cards", label: "Gift Cards" },
//   { href: "/contact", label: "Contact" },
//   { href: "/careers", label: "Careers" },
// ];

// const NewHeroSections = () => {
//   const [mobileNavOpen, setMobileNavOpen] = useState(false);

//   const closeMobileNav = () => setMobileNavOpen(false);

//   return (
//     <section
//       id="home"
//       className="relative isolate min-h-[90svh] overflow-hidden bg-[#441D28] text-[#F1DBC2]"
//     >
//       {/* Genuine café background photography */}
//       <div
//         className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: `url(${image})` }}
//         role="img"
//         aria-label="Warm and welcoming Mickey’s café interior"
//       />

//       {/* Subtle directional overlay */}
//       <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#441D28]/90 via-[#441D28]/65 to-[#441D28]/15" />

//       {/* Bottom contrast for a natural photographic finish */}
//       <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#441D28]/45 via-transparent to-[#441D28]/15" />



//       {/* Hero content */}
//       <main className="relative z-10 mx-auto flex min-h-[calc(90svh-85px)] max-w-[1600px] items-center px-6 py-20 sm:px-10 md:py-24 lg:px-[9%] lg:py-28">

//         <div className="max-w-[610px]">

//           {/* Eyebrow */}
//           <div className="mb-7 flex items-center gap-3">
//             <span className="h-px w-10 bg-[#E7B25A]" />
//             <p className="font-gotham text-[10px] font-medium uppercase tracking-[0.24em] text-[#E7B25A] sm:text-xs">
//               Your Neighbourhood Café &amp; Lounge
//             </p>
//           </div>

//           {/* Main headline */}
//           <h1 className="text-[clamp(3.2rem,6.2vw,5.8rem)] leading-[1.04] tracking-[-0.025em] text-[#F1DBC2]">
//             Meet Me at
//             <span className="mt-1 block text-[#E7B25A]">
//               Mickey’s.
//             </span>
//           </h1>

//           {/* Supporting copy */}
//           <p className="mt-7 max-w-[470px] font-gotham text-sm leading-7 text-[#F1DBC2]/95 sm:text-base sm:leading-8">
//             Coffee, food, cocktails and good company. Your neighbourhood
//             gathering place in Kitchener.
//           </p>

//           {/* Actions */}
//           <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">

//             <a
//               href="/menu"
//               className="group inline-flex min-h-[54px] items-center justify-between gap-7 rounded-full bg-[#E7B25A] px-7 py-4 font-gotham text-xs font-semibold text-[#441D28] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E3AD5C] sm:justify-center"
//             >
//               Explore Our Menu
//               <ArrowRight
//                 size={17}
//                 className="transition-transform duration-300 group-hover:translate-x-1"
//               />
//             </a>

//             <a
//               href="/order-online"
//               className="group inline-flex min-h-[54px] items-center justify-between gap-5 border-b border-[#F1DBC2]/60 px-1 py-3 font-gotham text-xs font-medium text-[#F1DBC2] transition-colors duration-300 hover:border-[#E7B25A] hover:text-[#E7B25A] sm:justify-center"
//             >
//               Order Online
//               <ArrowRight
//                 size={16}
//                 className="transition-transform duration-300 group-hover:translate-x-1"
//               />
//             </a>
//           </div>

//           {/* Brand statement */}
//           <div className="mt-12 border-l border-[#E7B25A] pl-5 sm:mt-16">
//             <p className="font-gotham text-[9px] uppercase tracking-[0.2em] text-[#E7B25A] sm:text-[10px]">
//               A Place for Every Part of Your Day
//             </p>

//             <p className="mt-2 font-aurora text-xl text-[#F1DBC2] sm:text-2xl">
//               Come as you are. Stay awhile.
//             </p>
//           </div>
//         </div>
//       </main>

//       {/* Subtle bottom detail */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-24 bg-gradient-to-t from-[#441D28]/35 to-transparent"
//       />
//     </section>
//   );
// };

// export default NewHeroSections;

import React from "react";
import { ArrowRight } from "lucide-react";
import image from "../assets/bg-img.png";
import photo from "../assets/img4.jpg";

const NewHeroSections = () => {
  return (
    <section
      id="home"
      className="overflow-hidden bg-[#441D28] text-[#F1DBC2]"
    >
      {/* ================= DESKTOP HERO ================= */}
      <div className="hidden min-h-[90svh] lg:grid lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="flex items-center justify-center px-10 py-20 xl:px-20">
          <div className="w-full max-w-[610px]">

            {/* Eyebrow */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#E7B25A]" />
              <p className="font-gotham text-[10px] font-medium uppercase tracking-[0.24em] text-[#E7B25A] sm:text-xs">
                Your Neighbourhood Café &amp; Lounge
              </p>
            </div>

            {/* Heading */}
            <h1 className="text-[clamp(3.2rem,5.5vw,5.8rem)] leading-[1.04] tracking-[-0.025em] text-[#F1DBC2]">
              Meet Me at
              <span className="mt-1 block text-[#E7B25A]">
                Mickey’s.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-[470px] font-gotham text-sm leading-7 text-[#F1DBC2]/95 sm:text-base sm:leading-8">
              Coffee, food, cocktails and good company. Your neighbourhood
              gathering place in Kitchener.
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href="/menu"
                className="group inline-flex min-h-[54px] items-center justify-between gap-7 rounded-full bg-[#E7B25A] px-7 py-4 font-gotham text-xs font-semibold text-[#441D28] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E3AD5C] sm:justify-center"
              >
                Explore Our Menu
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="/order-online"
                className="group inline-flex min-h-[54px]  items-center justify-between gap-5 border-b border-[#F1DBC2]/60 px-1 py-3 font-gotham text-xs font-medium text-[#F1DBC2] transition-colors duration-300 hover:border-[#E7B25A] hover:text-[#E7B25A]  sm:justify-center"
              >
                Order Online
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>

            {/* Brand statement */}
            <div className="mt-12 border-l border-[#E7B25A] pl-5 sm:mt-16">
              <p className="font-gotham text-[9px] uppercase tracking-[0.2em] text-[#E7B25A] sm:text-[10px]">
                A Place for Every Part of Your Day
              </p>

              <p className="mt-2 font-aurora text-xl text-[#F1DBC2] sm:text-2xl">
                Come as you are. Stay awhile.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative min-h-[90svh] overflow-hidden">
          <img
            src={photo}
            alt="Warm and welcoming Mickey’s café interior"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Subtle image treatment */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#441D28]/20 to-transparent" />
        </div>
      </div>

      {/* ================= MOBILE HERO ================= */}
      <div className="lg:hidden">

        {/* Image at the top */}
        <div className="relative h-[42vh] min-h-[280px] max-h-[480px] overflow-hidden">
          <img
            src={photo}
            alt="Mickey’s Café and Lounge"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#441D28]/40 via-transparent to-[#441D28]/10" />
        </div>

        {/* Content */}
        <div className="px-6 pb-14 pt-10 sm:px-10 sm:pb-20 sm:pt-14">

          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#E7B25A]" />
            <p className="font-gotham text-[10px] font-medium uppercase tracking-[0.2em] text-[#E7B25A]">
              Your Neighbourhood Café &amp; Lounge
            </p>
          </div>

          {/* Heading */}
          <h1 className="text-[clamp(3rem,11vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-[#F1DBC2]">
            Meet Me at
            <span className="mt-1 block text-[#E7B25A]">
              Mickey’s.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[470px] font-gotham text-sm leading-7 text-[#F1DBC2]/90">
            Coffee, food, cocktails and good company. Your neighbourhood
            gathering place in Kitchener.
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a
              href="/menu"
              className="group inline-flex min-h-[54px] items-center justify-between gap-7 rounded-full bg-[#E7B25A] px-7 py-4 font-gotham text-xs font-semibold text-[#441D28] transition-all duration-300 hover:bg-[#E3AD5C] sm:justify-center"
            >
              Explore Our Menu
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="/order-online"
              className="group inline-flex m-auto w-[90%] min-h-[54px] text-center items-center justify-between gap-5 border-b border-[#F1DBC2]/60 px-1 py-3 font-gotham text-xs font-medium text-[#F1DBC2] transition-colors duration-300 hover:border-[#E7B25A] hover:text-[#E7B25A] sm:w-auto sm:justify-center"

            >
              Order Online
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Brand statement */}
          <div className="mt-10 border-l border-[#E7B25A] pl-5">
            <p className="font-gotham text-[9px] uppercase tracking-[0.2em] text-[#E7B25A]">
              A Place for Every Part of Your Day
            </p>

            <p className="mt-2 font-aurora text-xl text-[#F1DBC2] sm:text-2xl">
              Come as you are. Stay awhile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHeroSections;