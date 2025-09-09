"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { Button } from "../../ui/button";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { IMainCarousel } from "@/types/appTypes";

interface MainCarouselProps {
  mainData: IMainCarousel[];
}

const MainCarousel: React.FC<MainCarouselProps> = ({ mainData }) => {
  return (
    <div className="my-5" >
      <Carousel opts={{ loop: true }} 
      // plugins={[Autoplay()]}
      >
        <CarouselContent>
          {mainData.map((e) => (
            <CarouselItem key={e.id}>
              <div className="flex flex-row items-center justify-between bg-[#f6f6f6] relative">
                <Image
                  src={`https://bima.tj/static/media/banner-bg.40c8fa7a.svg`}
                  width={500}
                  height={400}
                  alt="banner-bg"
                  className="h-full max-w-full w-[345px] md:w-[400px] lg:w-[500px] top-0 left-0 bottom-0 absolute z-0"
                />
                <div className="pl-16 relative z-[1]">
                  <h3 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl mb-5 max-w-32 lg:max-w-[360px] font-semibold" >{e.title}</h3>
                  <h4 className="text-[#242729] mb-8 text-base lg:text-lg" >{e.description}</h4>
                  <Button>
                    <Link href={e.button_link}>{e.button_text}</Link>
                  </Button>
                </div>
                <div>
                  <Image
                    src={e.main_img}
                    width={900}
                    height={500}
                    alt={e.title}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3" />
        <CarouselNext className="right-3" />
      </Carousel>
    </div>
  );
};

export default MainCarousel;
