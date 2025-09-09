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
import Link from "next/link";
import { IPartners } from "@/types/partnersType";
import Autoplay from "embla-carousel-autoplay";

interface PartnersCarouselProps {
  data: IPartners[];
}

const PartnersCarousel: React.FC<PartnersCarouselProps> = ({ data }) => {
  // const [emblaRef, emblaApi] = useEmblaCarousel({}, [Autoplay()])
  return (
    <Carousel
      plugins={[Autoplay({delay: 700, jump: false,/*  stopOnMouseEnter: true */})]}
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full "
    >
      <CarouselContent>
        {data?.map((p, index) => (
          <CarouselItem key={p.id} className="md:basis-1/3 lg:basis-1/6">
            <Link href={p.link}>
              <Image
                title={p.title}
                src={p.img}
                alt={p.title}
                width={182}
                height={80}
                className="w-[182px]"
              />
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      {/* <CarouselPrevious />
      <CarouselNext /> */}
    </Carousel>
  );
};

export default PartnersCarousel;
