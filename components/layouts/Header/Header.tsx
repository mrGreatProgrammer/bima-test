import React from "react";
import HeaderTop from "./HeaderTop";
import HeaderBottom from "./HeaderBottom";
import useMediaQuery from "@/lib/useMediaQuery";
import HeaderMobile from "./HeaderMobile";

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

const Header = async ({ locale }: { locale: string }) => {
const headerData = await fetch(`https://scm.tias.bima.tj/api/headers/${1}`, {
    headers: { "Accept-Language": locale },
  });

  const data = await headerData.json();

  return (
    <header className="bg-white">
      <div className="hidden lg:block" >
        <HeaderTop headerNav={headerNav} />
        <HeaderBottom data={data} />
      </div>
      <HeaderMobile headerNav={headerNav} data={data} />
    </header>
  );
};

export default Header;
