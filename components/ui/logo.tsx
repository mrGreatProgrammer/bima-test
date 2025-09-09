import Image from "next/image";
import React from "react";

const Logo = ({ withWhiteText }: { withWhiteText?: boolean }) => {
  return (
    <div>
      <Image
        alt="logo"
        src={
          withWhiteText
            ? `https://bima.tj/static/media/footerLogo.2214a810.svg`
            : `https://bima.tj/static/media/logo.ad1287fb.svg`
        }
        width={120} 
        height={70}
      />
    </div>
  );
};

export default Logo;
