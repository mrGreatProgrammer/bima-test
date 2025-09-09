"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface CategoryCardProps {
  id: number;
  title: string;
  icon: string;
  link: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  icon,
  id,
  title,
  link,
}) => {
  const t = useTranslations("category");
  return (
    <Link href={link}>
      <article className="shadow rounded py-5 px-2 flex flex-col items-center justify-center border border-gray-100 hover:border-primary cursor-pointer">
        <div className="h-9 flex items-center">
          <Image
            alt={title}
            src={icon}
            width={35}
            height={35}
            className="w-9 h-9"
          />
        </div>
        <h4 className="text-lg font-semibold mt-2">{t(title)}</h4>
      </article>
    </Link>
  );
};

export default CategoryCard;
