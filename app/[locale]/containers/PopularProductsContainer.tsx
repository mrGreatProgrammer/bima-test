import ProductCard from "@/components/cards/ProductCard";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";
import React from "react";

const PopularProductsContainer = async () => {
  const locale = await getLocale();
  const t = await getTranslations();
  const r = await fetch(
    `https://scm.tias.bima.tj/api/all_boxes?page=1&page_size=7&category=0&boxed=1&popular=1`,
    {
      headers: { "Accept-Language": locale },
    }
  );
  const data: { data: IProduct[] } = await r.json();

  return (
    <section className="my-7">
      <Link href={"/boxes"}>
        <h3 className="text-3xl font-semibold mb-5">{t("popular_products")}</h3>
      </Link>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
        {data.data?.map((p, index) => {
          if (p.id) {
            // const isWide = index === 0 || (index > 0 && (index + 1) % 6 === 0);
            const isWide = index % 5 === 0; // 0, 5, 10, 15...
            const layoutClasses = isWide ? "lg:col-span-2 flex-col-reverse lg:flex-row justify-between" : "flex-col-reverse";
            return <ProductCard {...p} key={p.id} className={layoutClasses} />;
          } else {
            return null;
          }
        })}
      </div>
    </section>
  );
};

export default PopularProductsContainer;
