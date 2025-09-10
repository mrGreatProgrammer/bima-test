import React from "react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import Logo from "@/components/ui/logo";
import Link from "next/link";
import { Mail, MapPin, Smartphone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Footer = async () => {
  const locale = await getLocale();
  const t = await getTranslations();
  const r = await fetch(`https://scm.tias.bima.tj/api/footers`, {
    headers: { "Accept-Language": locale },
  });
  const data: any[] = await r.json();

  const firstSection = data[0];
  const description = firstSection.results[0].title;
  const nextSections = data.filter((d, index) => index > 0 && index < 3);
  const socialLinks = [
    {
      title: "instagram",
      link: "https://instagram.com/bima__insurance",
      icon: "https://bima.tj/static/media/Instagram.6d8ae24d.svg",
    },
    {
      title: "facebook",
      link: "https://facebook.com/bima.tj",
      icon: "https://bima.tj/static/media/fb.a28da949.svg",
    },
    {
      title: "ok",
      link: "https://ok.ru/bima.tj",
      icon: "https://bima.tj/static/media/ok.325ea6d1.svg",
    },
    {
      title: "youtube",
      link: "https://www.youtube.com/channel/UCil9_39psuG2MXvDBdKqraQ",
      icon: "https://bima.tj/static/media/yt.e0bf33ca.svg",
    },
    {
      title: "linkedin",
      link: "https://www.linkedin.com/company/10004574",
      icon: "https://bima.tj/static/media/in.ffdc40b4.svg",
    },
  ];

  const contactUs = [
    {
      id: 1,
      title: "mail@bima.tj",
      img: <Mail className="mr-2" />,
      link: "mailto:mail@bima.tj",
    },
    {
      id: 2,
      title: "+992 44 601 5511",
      img: <Smartphone className="mr-2" />,
      link: "tel:+992446015511",
    },
    {
      id: 3,
      title: "г. Душанбе, ул. Нусратулло Махсум, 74/3",
      img: <MapPin className="mr-2" />,
      link: "/offices",
    },
    {
      id: 4,
      title: "Почтовый индекс 734001",
      img: <MapPin className="mr-2" />,
      link: "/offices",
    },
  ];

  return (
    <footer className="bg-[#232628]">
      <Image
        src={"https://bima.tj/static/media/footer-decor-line.e6cde584.svg"}
        alt="footer-bg"
        width={1000}
        height={50}
        className="w-full"
      />
      <div className="container mx-auto pt-7 pb-5 flex flex-col lg:flex-row justify-between">
        <div>
          <Logo withWhiteText />
          <p className="text-sm text-[#d9dbe1] max-w-xs mt-8 mb-5">
            {description}
          </p>
          <ul className="flex flex-row items-center gap-4">
            {socialLinks.map((s) => (
              <li className="" key={s.title}>
                <a href={s.link} className="">
                  <img src={s.icon} alt={s.title} width={24} height={24} />
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-row items-center gap-2 mt-5">
            <li>
              <a
                href="https://apps.apple.com/ru/app/bima/id6446894765"
                title={t("footer.download_app")}
              >
                <Image
                  src={
                    "https://bima.tj/static/media/btn_appstore_ru.9a7b40be.svg"
                  }
                  alt="apple"
                  width={130}
                  height={40}
                />
              </a>
            </li>
            <li>
              <a
                href="https://play.google.com/store/apps/details?id=tj.bima"
                title={t("footer.download_app")}
              >
                <Image
                  src={
                    "https://bima.tj/static/media/btn_googleplay_ru.a17f5d4f.svg"
                  }
                  alt="google-apps"
                  width={130}
                  height={40}
                />
              </a>
            </li>
          </ul>
        </div>
        {nextSections?.map((n) => (
          <div className="text-[#d9dbe1] hidden lg:block" key={n.category}>
            <h6 className="mb-5 text-lg">{n.category}</h6>
            <ul>
              {n.results.map((item: any) => (
                <li key={item.id} className="mt-4 text-sm">
                  {item.link ? (
                    <Link href={item.link}>{item.title}</Link>
                  ) : (
                    item.title
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="text-[#d9dbe1] hidden lg:block">
          <h6 className="mb-5 text-lg">{t("form.contact_us")}</h6>
          <ul>
            {contactUs.map((item: any) => (
              <li key={item.id} className="mt-4 text-sm">
                <a className="flex flex-row items-center" href={item.link}>
                  {item.img} {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Accordion
          type="single"
          collapsible
          className="lg:hidden text-white mt-12"
        >
          {nextSections?.map((n) => (
            <AccordionItem key={n.category} value={n.category}>
              <AccordionTrigger>{n.category}</AccordionTrigger>
              <AccordionContent>
                <ul>
                  {n.results.map((item: any) => (
                    <li key={item.id} className="mt-4 text-sm">
                      {item.link ? (
                        <Link href={item.link}>{item.title}</Link>
                      ) : (
                        item.title
                      )}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
          <AccordionItem value={"contact"}>
            <AccordionTrigger>{t("form.contact_us")}</AccordionTrigger>
            <AccordionContent>
              <ul>
                {contactUs.map((item: any) => (
                  <li key={item.id} className="mt-4 text-sm">
                    <a className="flex flex-row items-center" href={item.link}>
                      {item.img} {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="text-white bg-black text-xs">
        <div className="flex flex-row justify-between py-1 container mx-auto">
          <p>© BIMA Insurance 2021-2025 All rights reserved</p>
          <p>powered by AISWARE</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
