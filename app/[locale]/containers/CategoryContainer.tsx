import CategoryCard from "@/components/cards/CategoryCard";
import React from "react";

const data = [
  {
    id: 1,
    title: "shield",
    icon: "https://bima.tj/static/media/shield-icon.d32cd66b.svg",
    link: "/",
  },
  {
    id: 2,
    title: "wheel",
    icon: "https://bima.tj/static/media/wheel-icon.4be3f677.svg",
    link: "/",
  },
  {
    id: 3,
    title: "tumbler",
    icon: "https://bima.tj/static/media/tumbler-icon.c5aab9c4.svg",
    link: "/",
  },
];

const CategoryContainer = () => {
  return (
    <section className="my-8 grid grid-cols-3 gap-8">
      {data.map((c) => (
        <CategoryCard {...c} key={c.id} />
      ))}
    </section>
  );
};

export default CategoryContainer;
