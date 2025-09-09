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
      <div>
        <div>
          <h4 className="text-lg font-semibold">{title}</h4>
        </div>
        <div>
          <Button>{t("buy")}</Button>
          <Button variant={"ghost"}>{t("more")}</Button>
        </div>
      </div>
      <div>
        <Image src={short_img} alt={title} width={380} height={190} />
      </div>
    </article>
  );
};

export default ProductCard;
