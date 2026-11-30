import { useEffect, useState } from "react";

import { getLocale, Locale, onLocaleChange } from "src/common/i18n";

export function useLocale(): Locale {
  const [locale, setActiveLocale] = useState<Locale>(getLocale());

  useEffect(() => onLocaleChange(() => setActiveLocale(getLocale())), []);

  return locale;
}
