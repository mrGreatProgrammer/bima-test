// import {cookies} from 'next/headers';
// import {getRequestConfig} from 'next-intl/server';
 
// export default getRequestConfig(async () => {
//   const store = await cookies();
//   const locale = store.get('locale')?.value || 'ru';
 
//   return {
//     locale,
//     messages: (await import(`../messages/${locale}.json`)).default
//     // ...
//   };
// });

// import {getRequestConfig} from 'next-intl/server';
 
// export default getRequestConfig(async () => {
//   // Static for now, we'll change this later
//   const locale = 'en';
 
//   return {
//     locale,
//     messages: (await import(`../messages/${locale}.json`)).default
//   };
// });

import { getRequestConfig } from "next-intl/server";
import { Locale, routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  // This typically corresponds to the `[locale]` segment
  let locale = await requestLocale;

  // Ensure that a valid locale is used
  if (!locale || !routing.locales.includes(locale as Locale)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`@/messages/${locale}.json`)).default,
  };
});