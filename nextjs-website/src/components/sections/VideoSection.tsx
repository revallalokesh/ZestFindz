"use client";

import Image from "next/image";

const languageOptions = [
  { label: "English", active: true },
  { label: "Hindi", active: false },
];

export const VideoSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-[50px]">
      <div className="relative max-w-[1329px] mx-auto">
        <div className="bg-white rounded-[20px] shadow-[0px_-1px_16px_#00000040] p-[67px_0_67px]">
          <div className="flex flex-col items-center gap-[72px]">
            <div className="flex items-center gap-4">
              {languageOptions.map((lang, index) => (
                <button
                  key={index}
                  className={`h-auto px-6 py-2 rounded-full ${
                    lang.active
                      ? "bg-[linear-gradient(135deg,rgba(0,188,239,1)_100%,rgba(4,240,248,1)_0%,rgba(0,198,255,1)_100%)]"
                      : "bg-black"
                  } hover:opacity-90`}
                >
                  <span
                    className={`[font-family:'Inter',Helvetica] font-normal text-base text-center tracking-[0] leading-6 whitespace-nowrap ${
                      lang.active ? "text-black" : "text-white"
                    }`}
                  >
                    {lang.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="w-[768px] rounded-[20px] bg-[linear-gradient(135deg,rgba(0,198,255,1)_0%,rgba(24,68,107,1)_100%,rgba(6,182,212,1)_0%)] border-0">
              <div className="flex flex-col items-center justify-center gap-10 px-[214px] py-[123px]">
                <Image
                  width={60}
                  height={60}
                  className="w-[60px] h-[60px]"
                  alt="Solar play bold"
                  src="/solar-play-bold.svg"
                />
                <p className="[font-family:'Inter',Helvetica] font-normal text-white text-[26px] text-center tracking-[0] leading-6 whitespace-nowrap">
                  seller onboarding video
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};