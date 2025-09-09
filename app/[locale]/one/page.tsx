import { useTranslations } from "next-intl";
import Image from "next/image";

export default function One() {
  const t = useTranslations("langs");

  return (
    <div>
      <h1 className="text-2xl my-5">One page</h1>
      <p>{t("ru")}</p>
      <p>{t("en")}</p>
      <p>{t("tj")}</p>
    </div>
  );
}
