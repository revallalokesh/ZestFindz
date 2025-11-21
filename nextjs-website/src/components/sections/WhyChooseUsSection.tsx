"use client";

import Image from "next/image";

const bulletPoints = [
  "Whether you are selling your first product or your ten-thousandth, ZestFindz gives you the platform and tools to succeed on your own terms.",
  "We are not just another marketplace - we are a community of sellers who believe in fair fees, smart tools, and real growth.",
  "Ready to keep more of what you earn?",
  "Start Your Free Store Today",
  "Join thousands of sellers who have already made the smart switch to ZestFindz.",
];

export const WhyChooseUsSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col ml-20 items-start mb-12">
          <h2 className="font-bold text-gray-800 text-2xl text-center leading-10 mb-4">
            Join the Movement
          </h2>
          <div className="flex flex-col ml-10 items-center gap-2.5 p-2.5">
            <Image
              width={100}
              height={5}
              className="w-[100px] h-[5px]"
              alt="Line"
              src="/line-212.svg"
            />
          </div>
        </div>

        <div className="max-w-2xl">
          <p className="font-normal text-gray-700 text-lg leading-6 mb-8">
            ZestFindz Where Your Success Comes First.
          </p>

          <div className="flex flex-col gap-[18px]">
            {bulletPoints.map((text, index) => (
              <div key={index} className="flex items-start gap-[11px]">
                <Image
                  width={25}
                  height={25}
                  className="w-[25px] h-[25px] flex-shrink-0"
                  alt="Frame"
                  src="/frame-1984081410.svg"
                />
                <p className="font-normal text-gray-700 text-base leading-6 flex-1">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};