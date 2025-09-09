"use client";
import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocale, useTranslations } from "next-intl";
import { Locale, routing, usePathname, useRouter } from "@/i18n/routing";
import { useParams } from "next/navigation";
import Image from "next/image";

const ChangeLanguage = () => {
  const locale: string = useLocale();
  const t = useTranslations("langs");

  const router = useRouter();

  const pathname = usePathname();
  const params = useParams();

  function onSelectChange(nextLocale: string) {
    router.replace(
      // @ts-expect-error -- TypeScript will validate that only known `params`
      // are used in combination with a given `pathname`. Since the two will
      // always match for the current route, we can skip runtime checks.
      { pathname, params },
      { locale: nextLocale as Locale }
    );
  }

  return (
    <Select defaultValue={locale} value={locale} onValueChange={onSelectChange}>
      <SelectTrigger className="w-[150px]" aria-label={"Select a locale"}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={"ru"}>
          <Image
            src={`https://bima.tj/static/media/ru.7e04b988.svg`}
            alt="ru"
            width={24}
            height={24}
            className="rounded"
          />
          <span>{t("ru")}</span>
        </SelectItem>
        <SelectItem value={"en"}>
          <Image
            src={`https://bima.tj/static/media/en.516897fd.svg`}
            alt="en"
            width={24}
            height={24}
            className="rounded"
          />
          <span>{t("en")}</span>
        </SelectItem>
        <SelectItem value={"tj"}>
          <Image
            src={`https://bima.tj/static/media/tj.4c009c91.svg`}
            alt="tj"
            width={24}
            height={24}
            className="rounded"
          />
          <span>{t("tj")}</span>
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default ChangeLanguage;
