import { Header } from "@/components/Header";
import { MainHeroSection } from "@/components/sections/MainHeroSection";
import { WhySellersLoveSection } from "@/components/sections/WhySellersLoveSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { JoinUsSection } from "@/components/sections/JoinUsSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CallToActionSection } from "@/components/sections/CallToActionSection";
import { TeamSection } from "@/components/sections/TeamSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-100 overflow-hidden w-full min-w-[1280px] relative">
      <Header />
      <MainHeroSection />
      <WhySellersLoveSection />
      <HeroSection />
      <WhyChooseUsSection />
      
      {/* FeaturesSection with background elements */}
      <section className="relative w-full">
        <div className="relative bg-[#00bcef14] py-[43px]">
          <div className="absolute top-[10px] left-[13px] w-[581px] h-[603px] bg-[#00c6ff] rounded-[300px_300px_0px_0px] rotate-90" />
          <Image
            width={590}
            height={537}
            className="absolute top-[43px] left-0.5 w-[590px] h-[537px] object-cover"
            alt="Rectangle"
            src="/rectangle-3463567.svg"
          />
          <FeaturesSection />
          <Image
            width={580}
            height={368}
            className="absolute top-[-504px] left-[648px] w-[580px] h-[368px]"
            alt="Image"
            src="/image-62.png"
          />
        </div>
      </section>

      <JoinUsSection />
      <VideoSection />
      <TestimonialsSection />
      <CallToActionSection />
      <TeamSection />

      <Image
        width={100}
        height={1}
        className="absolute top-0 left-0 w-[100px] h-px"
        alt="Line"
        src="/line-212.svg"
      />
    </div>
  );
}