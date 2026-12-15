import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";
import { PlaceholderPage } from "./PlaceholderPage";

export function NotFoundPage() {
  const { locale } = useLocale();
  const ui = getUi(locale);
  return <PlaceholderPage title="404" summary={ui.pages.notFound} />;
}
