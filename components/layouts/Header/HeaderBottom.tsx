import React from "react";
import Link from "next/link";

const HeaderBottom = async ({ locale }: { locale: string }) => {
  const headerData = await fetch(`https://scm.tias.bima.tj/api/headers/${1}`, {
    headers: { "Accept-Language": locale },
  });

  const data = await headerData.json();

  return (
    <div className="container mx-auto flex flex-row items-center justify-between border-t py-3">
      <nav>
        <ul className="flex flex-row items-center text-base gap-5">
          {data.map((d: { link: string; title: string; id: number }) => (
            <li key={d.id} className="mr-8">
              <Link href={d.link}>{d.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default HeaderBottom;
