"use client";

import Image from "next/image";

const navigationLinks = [
  { label: "Profit Calculator", href: "#" },
  { label: "FAQS", href: "#" },
  { label: "Zestfindz Plans", href: "#" },
];

export const Header = (): JSX.Element => {
  return (
    <header className="relative w-full h-[73px] bg-white shadow-[0px_4px_7.2px_2px_#00000021] z-10">
      <nav className="flex items-center justify-between h-full px-[50px]">
        <div className="flex items-center gap-[45px]">
          <Image
            width={55}
            height={55}
            className="w-[55px] h-[55px] object-cover"
            alt="Zestfindz seller"
            src="/zestfindz-seller-logo-1.png"
          />
          <Image
            width={186}
            height={59}
            className="w-[186px] h-[59px] object-cover"
            alt="Zestfindz typeface"
            src="/zestfindz-typeface-black-2.png"
          />
        </div>

        <div className="flex items-center gap-[161px]">
          {navigationLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="[font-family:'Manrope',Helvetica] font-bold text-black text-base text-center tracking-[0] leading-[25px] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-[19px]">
          <button className="h-auto bg-[#18446b] rounded-[50px] px-5 py-[7px] hover:bg-[#18446b]/90">
            <span className="[font-family:'Instrument_Sans',Helvetica] font-bold text-white text-[15px] text-center tracking-[0] leading-[25px]">
              Login
            </span>
          </button>
          <button className="h-auto bg-[#00c6ff] rounded-[50px] px-5 py-[7px] hover:bg-[#00c6ff]/90">
            <span className="[font-family:'Manrope',Helvetica] font-bold text-white text-[15px] text-center tracking-[0] leading-[25px]">
              Sell With Us
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};