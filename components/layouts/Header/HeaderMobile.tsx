import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MapPin, Menu, PhoneCall } from "lucide-react";
import Logo from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import ChangeLanguage from "@/components/forms/ChangeLanguage";

const HeaderMobile = async ({
  headerNav,
  data,
}: {
  headerNav: { id: number; title: string; link: string }[];
  data: any[];
}) => {
  const t = await getTranslations("headerTop");

  return (
    <div className="container mx-auto py-3 flex lg:hidden flex-row justify-between items-center">
      <Sheet>
        <SheetTrigger>
          <Menu />
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>
              <Logo />
            </SheetTitle>
            <SheetDescription>
              <div className="flex flex-col justify-between overflow-y-auto max-h-[90vh] pb-14">
                <nav className=" pt-10">
                  <ul className="flex flex-col gap-8 border-b mb-5 pb-5">
                    {headerNav.map((e) => (
                      <li key={e.id}>
                        <Link href={`${e.link}`}>{t(e.title)}</Link>
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-col gap-8  border-b mb-5 pb-5">
                    {data.map(
                      (d: { link: string; title: string; id: number }) => (
                        <li key={d.id} className="mr-8">
                          <Link href={d.link}>{d.title}</Link>
                        </li>
                      )
                    )}
                  </ul>
                  <ul className="flex flex-col gap-8 border-b mb-5 pb-5">
                    <li>
                      <Link href={"/insurance_case"}>
                        {t("insurance_case")}
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="flex flex-row items-center"
                        href={"/offices"}
                      >
                        <MapPin className="mr-1 size-4 text-primary" />
                        {t("offices")}
                      </Link>
                    </li>
                    <li>
                      <a
                        className="flex flex-row items-center"
                        href={"tell:+992911042544"}
                      >
                        <PhoneCall className="mr-1 size-4 text-primary" />
                        5511
                      </a>
                    </li>
                  </ul>
                  <ul className="flex flex-col gap-8 mb-5 pb-5">
                    <li>
                      <Link href={"/vacancy"}>{t("vacancy")}</Link>
                    </li>
                    <li>
                      <Link href={"/blog"}>{t("blog")}</Link>
                    </li>
                  </ul>
                </nav>
                <ChangeLanguage />
              </div>
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Logo />
      <div className="flex flex-row items-center gap-4">
        <Button asChild>
          <Link href={"/login"}>{t("login")}</Link>
        </Button>
      </div>
    </div>
  );
};

export default HeaderMobile;
