import { Languages } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, toggle, t } = useI18n();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle language"
      className={`inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-2 text-xs font-medium text-foreground hover:bg-white/10 transition-colors ${className}`}
    >
      <Languages className="h-3.5 w-3.5 text-primary" />
      <span className={lang === "ar" ? "font-display" : ""}>{t("lang.switch")}</span>
    </button>
  );
}