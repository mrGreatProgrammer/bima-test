import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";

const HeaderBottom = async ({ data }: { data: any[] }) => {
  const t = await getTranslations("headerTop");

  return (
    <div className="container mx-auto flex flex-row items-center justify-between border-t py-3">
      <nav>
        <ul className="flex flex-row items-center text-base gap-5">
          {data.map((d: { link: string; title: string; id: number }) => (
            <li key={d.id} className="mr-8">
              <Link className="hover:text-primary header__link after:bg-primary" href={d.link}>{d.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <Button>{t("login")}</Button>
    </div>
  );
};

export default HeaderBottom;
