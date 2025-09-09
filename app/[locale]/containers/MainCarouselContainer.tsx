import MainCarousel from "@/components/carousels/mainCarousel/MainCarousel";
import { IMainCarousel } from "@/types/appTypes";
import React from "react";

const MainCarouselContainer = async ({ locale }: { locale: string }) => {
  const mainRes = await fetch(
    `https://scm.tias.bima.tj/api/slidesbyslug/glavnaya`,
    {
      headers: { "Accept-Language": locale },
    }
  );

  const mainData: IMainCarousel[] = await mainRes.json();

  return <MainCarousel mainData={mainData} />;
};

export default MainCarouselContainer;
