import { DollarSignIcon, HeartIcon, TrendingUpIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonialsData = [
  {
    name: "Ausha S.",
    role: "Home Decor Seller",
    image: "/image.png",
    testimonial:
      '"Zestfindz transformed my home decor business completely. The platform\'s intuitive seller tools and low commission structure helped me expand my customer base while keeping my prices competitive."',
    badge: "Business Growth",
    icon: "graph",
  },
  {
    name: "kiran P.",
    role: "Electronics Seller",
    image: "/image-1.png",
    testimonial:
      '"Switching to Zestfindz was the best decision for my electronics business. The significant savings on commissions allowed me to reinvest in better inventory and improve my product quality."',
    badge: "Quality Upgrade",
    icon: "money",
  },
  {
    name: "Maria G.",
    role: "Handmade Jewelry",
    image: "/image-2.png",
    testimonial:
      '"As a handmade jewelry creator, Zestfindz gave me the perfect platform to connect with customers who truly appreciate artisanal work. The fair commission rates make all the difference for small creators."',
    badge: "Artisan Support",
    icon: "heart",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  const getIcon = (iconType: string) => {
    switch (iconType) {
      case "graph":
        return <TrendingUpIcon className="w-3 h-3" />;
      case "money":
        return <DollarSignIcon className="w-2.5 h-2.5" />;
      case "heart":
        return <HeartIcon className="w-3 h-3" />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-white py-10 px-4">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="text-center text-2xl font-bold [font-family:'Inter',Helvetica] tracking-[0] leading-7 mb-2">
          <span className="text-black">Real Stories from </span>
          <span className="text-[#00c6ff]">ZestFindz</span>
          <span className="text-black"> Sellers</span>
        </h2>

        <div className="flex justify-center mb-12">
          <div className="flex flex-col items-center gap-2.5 p-2.5">
            <img className="w-[100px] h-[5px]" alt="Line" src="/line-212.svg" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto">
          {testimonialsData.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-white rounded-lg shadow-[0px_0px_0px_transparent,0px_0px_0px_transparent,0px_4px_6px_#0000001a,0px_2px_4px_#0000001a] border-0"
            >
              <CardContent className="p-8">
                <div className="flex justify-end mb-4">
                  <Badge className="bg-cyan-100 text-[#00c6ff] hover:bg-cyan-100 rounded-full h-5 px-3 flex items-center gap-1.5 text-[10px] [font-family:'Inter',Helvetica] font-normal leading-[15px]">
                    {getIcon(testimonial.icon)}
                    {testimonial.badge}
                  </Badge>
                </div>

                <div className="flex items-end gap-4 mb-8">
                  <img
                    className="w-14 h-14 rounded-full object-cover"
                    alt={testimonial.name}
                    src={testimonial.image}
                  />

                  <div className="flex flex-col gap-1">
                    <div className="[font-family:'Inter',Helvetica] font-normal text-black text-lg tracking-[0] leading-7">
                      {testimonial.name}
                    </div>

                    <div className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm tracking-[0] leading-5">
                      {testimonial.role}
                    </div>

                    <img
                      className="w-auto h-auto"
                      alt="Rating"
                      src="/frame-1984081425.svg"
                    />
                  </div>
                </div>

                <p className="[font-family:'Inter',Helvetica] font-normal text-gray-500 text-base tracking-[0] leading-6">
                  {testimonial.testimonial}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
