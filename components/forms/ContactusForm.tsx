"use client";
import React from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "next-intl";

const formSchema = z.object({
  userName: z.string().min(1).min(3).max(32),
  email: z.email(),
  comments: z.string().min(2).max(300),
});

const ContactusForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });
  const t = useTranslations("form");

  function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      console.log(values);
      toast(
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(values, null, 2)}</code>
        </pre>
      );
    } catch (error) {
      console.error("Form submission error", error);
      toast.error(t("errors.something_went_wrong"));
    }
  }

  return (
    <div className="px-5">
      <a
        className="hover:text-white text-white ml-5 mt-5"
        href={"https://bima.tj/blog/o-nas"}
      >
        <h3 className="text-3xl font-semibold mb-5">{t("contact_us")}</h3>
      </a>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 w-full pb-10"
        >
          <FormField
            control={form.control}
            name="userName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white">{t("user_name")}</FormLabel>
                <FormControl>
                  <Input className="bg-white" type="text" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white">{t("email")}</FormLabel>
                <FormControl>
                  <Input className="bg-white" type="email" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="comments"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white">{t("comments")}</FormLabel>
                <FormControl>
                  <Textarea className="resize-none bg-white" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="w-full" type="submit">
            {t("submit")}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactusForm;
