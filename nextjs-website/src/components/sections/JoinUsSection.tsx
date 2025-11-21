"use client";

import Image from "next/image";

const steps = [
  {
    number: "1",
    image: "/image-58.png",
    title: "Create your Account",
    description:
      "Sign up as a seller with basic information and verify your identity.",
  },
  {
    number: "2",
    image: "/image-59.png",
    title: "List Your Products",
    description:
      "Add your products with photos, descriptions, and pricing in minutes.",
  },
  {
    number: "3",
    image: "/image-60.png",
    title: "Go Live",
    description:
      "Your store goes live instantly, visible to millions of ZestFindz buyers.",
  },
  {
    number: "4",
    image: "/image-61.png",
    title: "Start Earning",
    description:
      "Receive orders, ship products, and get paid quickly with our secure system.",
  },
];

export const JoinUsSection = (): JSX.Element => {
  return (
    <section className="w-full py-12 px-4">
      <div className="max-w-[1208px] mx-auto">
        <h2 className="[font-family:'Inter',Helvetica] font-bold text-2xl text-center tracking-[0] leading-8 mb-2">
          <span className="text-black">How </span>
          <span className="text-[#00c6ff]">ZestFindz</span>
          <span className="text-black"> Works</span>
        </h2>

        <div className="flex justify-center mb-3">
          <Image
            width={100}
            height={5}
            className="w-[100px] h-[5px]"
            alt="Line"
            src="/line-212.svg"
          />
        </div>

        <p className="[font-family:'Inter',Helvetica] font-normal text-black text-xl text-center tracking-[0] leading-8 mb-12">
          Get started in just 4 simple steps
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white rounded-[10px] shadow-[0px_0px_10px_1px_#00000026] border-0"
            >
              <div className="flex flex-col items-center pt-12 pb-6 px-6">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-[#00c6ff] rounded-[20px] flex items-center justify-center">
                  <span className="[font-family:'Inter',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-8">
                    {step.number}
                  </span>
                </div>

                <Image
                  width={76}
                  height={46}
                  className="w-[76px] h-[46px] object-cover mb-4"
                  alt={step.title}
                  src={step.image}
                />

                <h3 className="[font-family:'Inter',Helvetica] font-bold text-black text-lg text-center tracking-[0] leading-8 mb-2">
                  {step.title}
                </h3>

                <p className="[font-family:'Inter',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-[21px]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};