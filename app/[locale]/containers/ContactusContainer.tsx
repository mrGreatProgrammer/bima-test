'use client';
import React from "react";
import ContactusForm from "@/components/forms/ContactusForm";
import Image from "next/image";
import { useTranslations } from "next-intl";

const ContactusContainer = () => {
  return (
    <section className="bg-[#39434B] rounded my-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        <Image
          className="rounded"
          width={1000}
          height={500}
          src={"https://scm.tias.bima.tj/images/blogs/1641462636.jpg"}
          alt="contact-us"
        />
        <ContactusForm />
      </div>
    </section>
  );
};

export default ContactusContainer;
