import { getRequestConfig } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }
  
  const [common, auth] = await Promise.all([
    import(`./messages/common/${locale}.json`).then(m => m.default),
    import(`./messages/auth/${locale}.json`).then(m => m.default)
  ]);

  return {
    locale,
    messages: {
      common,
      auth
    },
  };
});