import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-semibold">{t("page_not_found")}</h2>
      <p className="text-lg">{t("could_not_find_requested_resource")}</p>
      <Button>
        <Link href="/">{t("return_home")}</Link>
      </Button>
    </div>
  );
}
