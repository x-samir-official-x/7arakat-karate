import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";
import { useI18n } from "@/i18n/I18nProvider";
import { LangToggle } from "./LangToggle";

const links = [
  { key: "nav.problem" as const, href: "#problem" },
  { key: "nav.solution" as const, href: "#solution" },
  { key: "nav.features" as const, href: "#features" },
  { key: "nav.how" as const, href: "#how" },
  { key: "nav.contact" as const, href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useI18n();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className={`mx-auto max-w-7xl px-6 transition-all duration-500 ${scrolled ? "" : ""}`}>
        <div className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
          scrolled ? "glass shadow-elegant" : ""
        }`}>
          <a href="#top" className="flex items-center gap-2.5 group">
            <img src={logo} alt="7arakat Karate" className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(220,38,38,0.45)]" />
            <span className="font-display font-semibold text-lg tracking-tight">7arakat<span className="text-primary">.</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-white/5">
                {t(l.key)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LangToggle />
            <a href="#contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow hover:shadow-elegant transition-all hover:scale-105">
              {t("nav.cta")}
            </a>
            <a href="#contact" className="md:hidden rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">
              {t("nav.ctaShort")}
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
