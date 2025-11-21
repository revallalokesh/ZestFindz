import React from "react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <img
        className="w-full h-[337px] object-cover"
        alt="Rectangle"
        src="/rectangle.png"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 bg-black/30">
        <h2 className="[font-family:'Inter',Helvetica] font-bold text-white text-[40px] tracking-[0] leading-[48px] text-center mb-4">
          Stay Updated with Seller Tips &amp; News
        </h2>

        <p className="[font-family:'Inter',Helvetica] font-normal text-white text-xl tracking-[0] leading-7 text-center max-w-[957px] mb-7">
          Subscribe to our newsletter for the latest selling strategies,
          platform updates, and exclusive offers.
        </p>

        <div className="flex flex-col items-center gap-6 w-full max-w-[609px]">
          <div className="relative w-full">
            <Input
              type="email"
              placeholder="Your email address"
              className="h-14 w-full rounded-full border border-solid border-[#a7a7a7] bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),linear-gradient(0deg,rgba(255,255,255,0.31)_0%,rgba(255,255,255,0.31)_100%)] [font-family:'Inter',Helvetica] font-bold text-[#c8c8c8] text-base text-center placeholder:text-[#c8c8c8] placeholder:font-bold"
            />
          </div>

          <Button className="h-14 w-[143px] bg-[#00c6ff] hover:bg-[#00b3e6] rounded-full [font-family:'Inter',Helvetica] font-normal text-black text-[19px] leading-6">
            Subscribe
          </Button>
        </div>
      </div>
    </section>
  );
};
