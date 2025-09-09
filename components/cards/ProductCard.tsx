import React from "react";
import { Button } from "../ui/button";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

interface ProductCardProps extends IProduct {
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = async ({
  button_text,
  id,
  main_img,
  short_desc,
  short_img,
  slug,
  title,
  full_desc,
  className,
}) => {
  const t = await getTranslations();
  return (
    <article
      className={`border-primary border rounded hover:shadow flex ${className} px-5 py-3 relative`}
    >
      <div className="absolute top-2 bg-gray-100 px-2 py-1 text-gray-500 text-xs right-0">
        {t("box")}
      </div>
      <div className="pt-4 flex flex-col justify-end" >
        <div className="max-w-[330px]">
          <h4 className="text-xl font-semibold mb-6">{title}</h4>
          <h5 className="text-gray-400 line-clamp-2" >{short_desc}</h5>
        </div>
        <div className="mt-8 grid grid-cols-2 " >
          <Button>{t("buy")}</Button>
          <Button variant={"link"}>{t("more")}</Button>
        </div>
      </div>
      <div className="max-h-[342px] max-w-[683px]" >
        <Image src={short_img} alt={title} width={380} height={190} className="w-full h-full" />
      </div>
    </article>
  );
};

export default ProductCard;
