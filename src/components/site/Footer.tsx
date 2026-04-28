import logo from "@/assets/logo.png";
import { useI18n } from "@/i18n/I18nProvider";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="7arakat Karate" className="h-9 w-9 object-contain" />
          <span className="font-display font-semibold">7arakat<span className="text-primary">.</span></span>
        </div>
        <div className="text-xs text-muted-foreground">{t("footer.copy").replace("{year}", String(new Date().getFullYear()))}</div>
      </div>
    </footer>
  );
}
