"use client";

import Image from "next/image";

const featureCards = [
  {
    icon: "/mdi-rocket-launch-outline-1.svg",
    title: "Growth Tools",
    description: "AI-powered insights to scale your business",
  },
  {
    icon: "/mdi-percent-circle-outline.svg",
    title: "Commission rate",
    description: "Industry's lowest rate means more profit in your pocket",
  },
  {
    icon: "/tdesign-secured-filled.svg",
    title: "Secure Payments",
    description: "Get paid quickly with zero fraud risk",
  },
  {
    icon: "/material-symbols-support-agent.svg",
    title: "24/7 Support",
    description: "Dedicated seller success team always available",
  },
  {
    icon: "/streamline-flex-decent-work-and-economic-growth-solid.svg",
    title: "Smart Analytics",
    description: "Real-time data to optimize your listings",
  },
  {
    icon: "/ri-diamond-fill.svg",
    title: "Premium Features",
    description: "Advanced tools with no extra fees",
  },
  {
    icon: "/return-1.png",
    title: "Return Support",
    description: "Return shipping subsidy helps to reduce costs",
  },
  {
    icon: "/languages-1.png",
    title: "12+ Languages",
    description: "Sell seamlessly to reach more customers",
  },
];

export const WhySellersLoveSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-12 py-[50px]">
      <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-[40px] text-center tracking-[0] leading-10 mb-[41px]">
        Why Sellers Love ZestFindz
      </h2>
      <p className="[font-family:'Inter',Helvetica] font-normal text-black text-lg text-center tracking-[0] leading-9 mb-[57px]">
        We're not just another marketplace we're your growth partner
      </p>

      <div className="grid grid-cols-4 gap-[35px] max-w-[1179px] mx-auto">
        {featureCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-[15.59px] border border-solid border-[#00bcef5e] shadow-[0px_0px_4.87px_3.9px_#00000014]"
          >
            <div className="flex flex-col items-center gap-[5px] p-[36px_19px_19px]">
              <Image
                width={50}
                height={50}
                className="w-[50px] h-[50px] object-cover"
                alt={card.title}
                src={card.icon}
              />
              <h3 className="[font-family:'Inter',Helvetica] font-normal text-black text-[17.5px] text-center tracking-[0] leading-[27.3px] whitespace-nowrap mt-[17px]">
                {card.title}
              </h3>
              <p className="[font-family:'Inter',Helvetica] font-normal text-black text-[13.6px] text-center tracking-[0] leading-[19.5px]">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};