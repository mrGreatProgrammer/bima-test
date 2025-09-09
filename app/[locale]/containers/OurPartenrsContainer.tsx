import React from "react";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";
import { IPartners } from "@/types/partnersType";
import PartnersCarousel from "@/components/carousels/PartnersCarousel";


const OurPartenrsContainer = async () => {
const locale = await getLocale();
  const t = await getTranslations();
  const r = await fetch(
    `https://scm.tias.bima.tj/api/partners`,
    {
      headers: { "Accept-Language": locale },
    }
  );
  const data: IPartners[] = await r.json();

  return (
    <section className="my-7">
      <Link href={"/boxes"}>
        <h3 className="text-3xl font-semibold mb-5">{t("our_partners")}</h3>
      </Link>
      <PartnersCarousel data={data} />
    </section>
  );
};

export default OurPartenrsContainer;
