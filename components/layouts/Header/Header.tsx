import React from "react";
import HeaderTop from "./HeaderTop";
import HeaderBottom from "./HeaderBottom";

const Header = ({locale}: {locale:string}) => {
  return (
    <header className="bg-white" >
      <HeaderTop />
      <HeaderBottom locale={locale} />
    </header>
  );
};

export default Header;
