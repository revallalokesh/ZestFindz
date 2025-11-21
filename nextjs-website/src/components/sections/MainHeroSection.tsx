"use client";

import Image from "next/image";

export const MainHeroSection = (): JSX.Element => {
    return (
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
                        <button className="h-auto w-[184px] bg-[#00c6ff] rounded-full px-[33px] py-[15px] hover:bg-[#00c6ff]/90 mt-[19px]">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-white text-xl tracking-[0] leading-6 whitespace-nowrap">
                                Sell With Us
                            </span>
                        </button>
                    </div>
                    <Image
                        width={550}
                        height={550}
                        className="w-[550px] h-[550px] object-cover"
                        alt="Group"
                        src="/group-2-1.png"
                    />
                </div>
            </div>
        </section>
    );
};