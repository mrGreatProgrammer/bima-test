import MainCarousel from "@/components/carousels/mainCarousel/MainCarousel";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import CategoryContainer from "./containers/CategoryContainer";
import PopularProductsContainer from "./containers/PopularProductsContainer";
import OurPartenrsContainer from "./containers/OurPartenrsContainer";
import MainCarouselContainer from "./containers/MainCarouselContainer";
import ContactusContainer from "./containers/ContactusContainer";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // const t = await getTranslations("langs");

  return (
    <div className="container mx-auto">
      <MainCarouselContainer locale={locale} />
      <CategoryContainer />
      <PopularProductsContainer />
      <OurPartenrsContainer />
      <ContactusContainer />
    </div>
  );
}
