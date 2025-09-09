import React from "react";
import ChangeLanguage from "@/components/forms/ChangeLanguage";
import Logo from "@/components/ui/logo";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { MapPin, PhoneCall } from "lucide-react";

const headerNav = [
  {
    id: 1,
    title: "clients",
    link: "/",
  },
  {
    id: 2,
    title: "bussiness",
    link: "/bussiness",
  },
  {
    id: 3,
    title: "partners",
    link: "/partners",
  },
];

const HeaderTop = async () => {
  const t = await getTranslations("headerTop");


    return <div></div>
  } else {
    return (
      <div className="container mx-auto hidden lg:flex flex-row justify-between items-center py-3">
        <div className="flex flex-row items-center">
          <Logo />
          <nav className="ml-12">
            <ul className="flex flex-row items-center gap-8">
              {headerNav.map((e) => (
                <li key={e.id}>
                  <Link href={`${e.link}`}>{t(e.title)}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-row items-center gap-5">
          <Link className="text-primary" href={"/insurance_case"}>
            {t("insurance_case")}
          </Link>
          <Link className="flex flex-row items-center" href={"/offices"}>
            <MapPin className="mr-1 size-4 text-primary" />
            {t("offices")}
          </Link>
          <a className="flex flex-row items-center" href={"tell:+992911042544"}>
            <PhoneCall className="mr-1 size-4 text-primary" />
            5511
          </a>
          <ChangeLanguage />
        </div>
      </div>
    );
  }
};

export default HeaderTop;
