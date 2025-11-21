import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { CallToActionSection } from "./sections/CallToActionSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { HeroSection } from "./sections/HeroSection";
import { JoinUsSection } from "./sections/JoinUsSection";
import { TeamSection } from "./sections/TeamSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";

const navigationLinks = [
  { label: "Profit Calculator", href: "#" },
  { label: "FAQS", href: "#" },
  { label: "Zestfindz Plans", href: "#" },
];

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

const languageOptions = [
  { label: "English", active: true },
  { label: "Hindi", active: false },
];

export const WebsiteDesign = (): JSX.Element => {
  return (
    <div className="bg-gray-100 overflow-hidden w-full min-w-[1280px] relative">
      {/* Header Navigation */}
      <header className="relative w-full h-[73px] bg-white shadow-[0px_4px_7.2px_2px_#00000021] z-10">
        <nav className="flex items-center justify-between h-full px-[50px]">
          <div className="flex items-center gap-[45px]">
            <img
              className="w-[55px] h-[55px] object-cover"
              alt="Zestfindz seller"
              src="/zestfindz-seller-logo-1.png"
            />
            <img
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
            <Button className="h-auto bg-[#18446b] rounded-[50px] px-5 py-[7px] hover:bg-[#18446b]/90">
              <span className="[font-family:'Instrument_Sans',Helvetica] font-bold text-white text-[15px] text-center tracking-[0] leading-[25px]">
                Login
              </span>
            </Button>
            <Button className="h-auto bg-[#00c6ff] rounded-[50px] px-5 py-[7px] hover:bg-[#00c6ff]/90">
              <span className="[font-family:'Manrope',Helvetica] font-bold text-white text-[15px] text-center tracking-[0] leading-[25px]">
                Sell With Us
              </span>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative w-full">
        <div className="relative px-12 pt-[68px] pb-[50px]">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-[19px] max-w-[694px]">
              <h1 className="[font-family:'Inter',Helvetica] font-bold text-black text-[54px] tracking-[0] leading-[59px]">
                Keep More of What<br />You Earn with
              </h1>
              <h2 className="[font-family:'PF_Marlet_Display-Bold',Helvetica] font-bold text-[#00c6ff] text-[70px] tracking-[0] leading-10 whitespace-nowrap">
                ZestFindz
              </h2>
              <p className="[font-family:'Inter',Helvetica] font-normal text-black text-[44px] tracking-[0] leading-[44px]">
                <span className="leading-[51px]">
                  Finally, a selling platform that puts{" "}
                </span>
                <span className="font-bold leading-[51px]">YOU</span>
                <span className="leading-[51px]"> first.</span>
              </p>
              <Button className="h-auto w-[184px] bg-[#00c6ff] rounded-full px-[33px] py-[15px] hover:bg-[#00c6ff]/90 mt-[19px]">
                <span className="[font-family:'Inter',Helvetica] font-normal text-white text-xl tracking-[0] leading-6 whitespace-nowrap">
                  Sell With Us
                </span>
              </Button>
            </div>
            <img
              className="w-[550px] h-[550px] object-cover"
              alt="Group"
              src="/group-2-1.png"
            />
          </div>
        </div>
      </section>

      {/* Why Sellers Love Section */}
      <section className="relative w-full px-12 py-[50px]">
        <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-[40px] text-center tracking-[0] leading-10 mb-[41px]">
          Why Sellers Love ZestFindz
        </h2>
        <p className="[font-family:'Inter',Helvetica] font-normal text-black text-lg text-center tracking-[0] leading-9 mb-[57px]">
          We're not just another marketplace we're your growth partner
        </p>

        <div className="grid grid-cols-4 gap-[35px] max-w-[1179px] mx-auto">
          {featureCards.map((card, index) => (
            <Card
              key={index}
              className="bg-white rounded-[15.59px] border border-solid border-[#00bcef5e] shadow-[0px_0px_4.87px_3.9px_#00000014]"
            >
              <CardContent className="flex flex-col items-center gap-[5px] p-[36px_19px_19px]">
                <img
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
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* HeroSection Component */}
      <HeroSection />

      {/* WhyChooseUsSection Component */}
      <WhyChooseUsSection />

      {/* FeaturesSection Component */}
      <section className="relative w-full">
        <div className="relative bg-[#00bcef14] py-[43px]">
          <div className="absolute top-[10px] left-[13px] w-[581px] h-[603px] bg-[#00c6ff] rounded-[300px_300px_0px_0px] rotate-90" />
          <img
            className="absolute top-[43px] left-0.5 w-[590px] h-[537px] object-cover"
            alt="Rectangle"
            src="/rectangle-3463567.svg"
          />
          <FeaturesSection />
          <img
            className="absolute top-[-504px] left-[648px] w-[580px] h-[368px]"
            alt="Image"
            src="/image-62.png"
          />
        </div>
      </section>





      {/* JoinUsSection Component */}
      <section className="relative w-full py-[50px]">
        <div className="relative max-w-[1329px] mx-auto">
          <div className="bg-white rounded-[20px] shadow-[0px_-1px_16px_#00000040] p-[67px_0_67px]">
            <JoinUsSection />
            <div className="flex flex-col items-center gap-[72px]">
              <div className="flex items-center gap-4">
                {languageOptions.map((lang, index) => (
                  <Button
                    key={index}
                    className={`h-auto px-6 py-2 rounded-full ${lang.active
                      ? "bg-[linear-gradient(135deg,rgba(0,188,239,1)_100%,rgba(4,240,248,1)_0%,rgba(0,198,255,1)_100%)]"
                      : "bg-black"
                      } hover:opacity-90`}
                  >
                    <span
                      className={`[font-family:'Inter',Helvetica] font-normal text-base text-center tracking-[0] leading-6 whitespace-nowrap ${lang.active ? "text-black" : "text-white"
                        }`}
                    >
                      {lang.label}
                    </span>
                  </Button>
                ))}
              </div>

              <Card className="w-[768px] rounded-[20px] bg-[linear-gradient(135deg,rgba(0,198,255,1)_0%,rgba(24,68,107,1)_100%,rgba(6,182,212,1)_0%)] border-0">
                <CardContent className="flex flex-col items-center justify-center gap-10 px-[214px] py-[123px]">
                  <img
                    className="w-[60px] h-[60px]"
                    alt="Solar play bold"
                    src="/solar-play-bold.svg"
                  />
                  <p className="[font-family:'Inter',Helvetica] font-normal text-white text-[26px] text-center tracking-[0] leading-6 whitespace-nowrap">
                    seller onboarding video
                  </p>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* TestimonialsSection Component */}
      <TestimonialsSection />

      {/* CallToActionSection Component */}
      <CallToActionSection />

      {/* TeamSection Component */}
      <TeamSection />

      <img
        className="absolute top-0 left-0 w-[100px] h-px"
        alt="Line"
        src="/line-212.svg"
      />
    </div>
  );
};
