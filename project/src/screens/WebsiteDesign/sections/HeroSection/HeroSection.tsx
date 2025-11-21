import React from "react";

import { Button } from "../../../../components/ui/button";

import { Card, CardContent } from "../../../../components/ui/card";

const checklistItems = [

  "Sign up in seconds: It is free and hassle-free.",

  "Upload your first product: With smart AI help to guide you.",

  "Your store goes live: Ready for real customers.",

  "Start getting discovered: Tap into a network of ready-to-buy shoppers.",

  "Feel the difference: Lower fees = more profit in your pocket.",

];

const featureBadges = [
  {
    icon: "/gis-route.svg",

    text: "Beginner friendly guides and support",

  },
  
  {
    icon: "/fluent-people-community-20-filled.svg",

    text: "Access to our growing community of sellers",
  },

  {
    icon: "/lucide-store.svg",

    text: "Complete store setup with AI guidance",

  },

  {

    icon: "/material-symbols-dashboard-outline-rounded.svg",

    text: "Professional seller dashboard",

  },

  {

    icon: "/nimbus-marketing.svg",

    text: "Marketing tools and traffic boost",

  },

];

export const HeroSection = (): JSX.Element => {

  return (

    <section className="w-full flex flex-col gap-20 relative">

      {/* ===== TOP HERO SECTION ===== */}

      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-10 bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] rounded-xl px-8 lg:px-20 py-16 relative overflow-hidden">

        {/* Left Image */}

        <div className="bg-black rounded-lg flex items-center justify-center p-6 flex-shrink-0">

          <img

            src="/untitled-1--5--2.png"

            alt="AI illustration"

            className="w-[450px] h-[338px] object-contain"

          />

        </div>

        {/* Right Text */}

        <div className="flex flex-col gap-6 max-w-2xl">

          <div className="flex items-start gap-3">

            <img

              src="/mdi-rocket-launch-outline.svg"

              alt="Rocket icon"

              className="w-10 h-10"

            />

            <h1 className="text-[34px] font-semibold leading-[46px] text-black">

              Join Us & Launch a pro online store in{" "}

              <span className="text-[#00C6FF] font-bold">60 sec</span>

            </h1>

          </div>

          <p className="text-[17px] leading-[27px] text-gray-800">

            ZestFindz helps sellers grow faster with AI-powered tools for

            onboarding, compliance, pricing, and real-time insights with{" "}

            <span className="font-bold">Zero setup cost.</span> Sell smarter

            across platforms in <span className="font-bold">12+ languages</span>

            , take WhatsApp orders, and stay protected with fraud detection,

            smart alerts, and competitor insights. Expand nationwide with

            gamified growth in everything big sellers use, without the big price

            tag — your <span className="font-bold">24/7 AI partner</span> is

            always on your side.

          </p>
          

        </div>

      </div>

      {/* ===== CHECKLIST CARD ===== */}

      <div className="flex ml-60 justify-center -mt-40 z-10">

        <Card className="max-w-2xl w-full bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.25)] border border-[#0000002e]">

          <CardContent className="p-10">

            <h2 className="font-semibold text-[22px] text-black mb-4">

              Here is what happens when you join:

            </h2>

            <ul className="space-y-3">

              {checklistItems.map((item, index) => (

                <li key={index} className="flex items-start gap-3">

                  <span className="text-[#00C6FF] text-xl font-bold">✓</span>

                  <span className="text-gray-800 text-base leading-6">

                    {item}

                  </span>

                </li>

              ))}

            </ul>

          </CardContent>

        </Card>

      </div>


      <div className="relative -mt-40 w-full bg-[#B9F0FF] py-16 px-8 lg:px-20 rounded-lg shadow-md overflow-hidden">

        <img

          src="/vector-94.svg"

          alt="vector"

          className="absolute right-0 top-0 w-[540px] h-[543px] object-contain opacity-90"

        />

        <div className="relative z-10 flex flex-col gap-10">

          {/* Header + Button */}

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">

            <h2 className="text-[32px] font-semibold text-gray-800">

              What You Get (All Free)

            </h2>

            <div className="flex flex-col items-end gap-3">

              <Button className="bg-[#00C6FF] hover:bg-[#00AEE5] text-white text-[22px] px-10 py-5 rounded-full shadow-lg">

                Get Started Now

              </Button>

              <p className="text-gray-700 text-right text-sm leading-6">

                No hidden fees.

                <br />

                No long-term contracts.

                <br />

                No tech skills required.

              </p>

            </div>

          </div>

          {/* Features */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {featureBadges.map((badge, index) => (

              <div

                key={index}

                className="relative bg-black rounded-xl p-4 pl-20 flex items-center text-white shadow-md"

              >

                <div className="absolute left-4 bg-white w-12 h-12 rounded-full flex items-center justify-center">

                  <img

                    src={badge.icon}

                    alt={badge.text}

                    className="w-6 h-6 object-contain"

                  />

                </div>

                <p className="text-sm font-semibold leading-tight">

                  {badge.text}

                </p>

              </div>

            ))}

          </div>

          {/* Bottom Text */}

          <p className="text-black text-base mt-4">

            “Tired of high fees cutting profits? Join ZestFindz for powerful AI

            tools, the lowest commissions, and everything to grow smarter.”

          </p>

        </div>

      </div>

    </section>

  );

};

