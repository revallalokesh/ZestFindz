"use client";

import Image from "next/image";

const forSellersLinks = [
  { label: "About" },
  { label: "Benefits" },
  { label: "How It Works" },
  { label: "Success Stories" },
  { label: "Zestfindz Plans" },
];

const resourcesLinks = [
  { label: "Privacy Policy" },
  { label: "Cookie Policy" },
  { label: "Terms of Service" },
  { label: "ZestFindz Plans" },
];

const footerLinks = [
  { label: "Privacy Policy" },
  { label: "Terms of Service" },
  { label: "Cookie Policy" },
];

export const TeamSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col w-full items-center justify-center gap-[39px] px-[73px] py-[58px] bg-[#18446b]">
      <div className="flex items-start gap-[158px] w-full max-w-[1138px]">
        <div className="flex flex-col w-[258px] items-start gap-5">
          <div className="flex flex-col items-start gap-6 w-full">
            <h2 className="[font-family:'Inter',Helvetica] font-bold text-white text-2xl tracking-[0] leading-8">
              ZestFindz
            </h2>

            <p className="[font-family:'Inter',Helvetica] font-normal text-gray-400 text-base tracking-[0] leading-[26px]">
              Empowering sellers with the lowest commissions and best tools to
              grow their businesses.
            </p>
          </div>

          <div className="flex items-center gap-4 w-full">
            <div className="flex flex-col w-[121px] h-14 items-start gap-2.5 px-3 py-2 bg-black rounded-lg">
              <Image
                width={97}
                height={40}
                className="w-[97px] h-10"
                alt="Download on App Store"
                src="/image-3.png"
              />
            </div>

            <div className="flex flex-col w-[121px] h-14 items-start gap-2.5 px-3 py-2 bg-black rounded-lg">
              <Image
                width={97}
                height={40}
                className="w-[97px] h-10"
                alt="Get it on Google Play"
                src="/image-4.png"
              />
            </div>
          </div>
        </div>

        <nav className="flex flex-col w-[121px] items-start gap-4">
          <div className="flex w-[93px] h-[34px] items-center justify-center gap-2.5 border-b-[1.6px] [border-bottom-style:solid] border-[#00c6ff]">
            <h3 className="[font-family:'Inter',Helvetica] font-normal text-white text-lg tracking-[0] leading-7 whitespace-nowrap">
              For Sellers
            </h3>
          </div>

          <ul className="flex flex-col items-start gap-3 w-full">
            {forSellersLinks.map((link, index) => (
              <li key={index} className="w-full">
                <a
                  href="#"
                  className="[font-family:'Inter',Helvetica] font-normal text-gray-400 text-base tracking-[0] leading-6 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="flex flex-col w-32 items-start gap-4">
          <div className="flex w-[92px] h-[34px] items-center justify-center gap-2.5 border-b-[1.6px] [border-bottom-style:solid] border-[#00c6ff]">
            <h3 className="[font-family:'Inter',Helvetica] font-normal text-white text-lg tracking-[0] leading-7 whitespace-nowrap">
              Resources
            </h3>
          </div>

          <ul className="flex flex-col items-start gap-3 w-full">
            {resourcesLinks.map((link, index) => (
              <li key={index} className="w-full">
                <a
                  href="#"
                  className="[font-family:'Inter',Helvetica] font-normal text-gray-400 text-base tracking-[0] leading-6 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="flex flex-col w-[248px] items-start gap-4 not-italic">
          <div className="flex flex-col w-[152px] items-start">
            <h3 className="[font-family:'Inter',Helvetica] font-normal text-white text-lg tracking-[0] leading-7">
              Registered Office
            </h3>
            <div className="w-full h-[34px] mt-[-37px] border-b-[1.6px] [border-bottom-style:solid] border-[#00c6ff]" />
          </div>

          <div className="flex flex-col items-start gap-1 w-full">
            <p className="[font-family:'Inter',Helvetica] font-medium text-gray-400 text-base tracking-[0] leading-6">
              ZestFindz Pvt Ltd,
            </p>

            <p className="w-[170px] [font-family:'Inter',Helvetica] font-normal text-gray-400 text-base tracking-[0] leading-6">
              H.No.4-62/7, Road no:6/A, Buddha Nagar
            </p>

            <p className="[font-family:'Inter',Helvetica] font-normal text-gray-400 text-base tracking-[0] leading-6">
              Hyderabad, Telangana
            </p>

            <p className="[font-family:'Inter',Helvetica] font-normal text-gray-400 text-base tracking-[0] leading-6">
              India - 500032
            </p>
          </div>
        </address>
      </div>

      <div className="w-full max-w-[1214.5px] h-px bg-gray-600" />

      <div className="flex flex-col w-[388px] items-center gap-[9px]">
        <Image
          width={388}
          height={40}
          className="w-full"
          alt="Social media icons"
          src="/frame-1984081459.svg"
        />

        <nav className="inline-flex items-center gap-[9px]">
          {footerLinks.map((link, index) => (
            <a
              key={index}
              href="#"
              className="[font-family:'Inter',Helvetica] font-normal text-gray-400 text-base text-center tracking-[0] leading-6 whitespace-nowrap hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm text-center tracking-[0] leading-5">
          © 2025 Zestfindz. All rights reserved.
        </p>
      </div>
    </footer>
  );
};