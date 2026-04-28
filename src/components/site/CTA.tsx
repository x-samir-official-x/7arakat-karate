import { Reveal } from "./Reveal";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

export function CTA() {
  const { t, dir } = useI18n();
  return (
    <section className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-card border border-primary/20 p-12 md:p-20 text-center shadow-elegant">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute -top-1/2 -left-1/2 h-[200%] w-[200%] bg-gradient-conic"
              style={{ background: "conic-gradient(from 0deg, transparent, oklch(0.62 0.22 25 / 0.15), transparent 30%)" }}
            />
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent" />

            <div className="relative">
              <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {t("cta.tag")}
              </span>
              <h2 className="mt-6 font-display text-4xl md:text-7xl font-bold leading-[1] tracking-tighter">
                {t("cta.title1")} <br />
                <span className="text-gradient-ember">{t("cta.title2")}</span>
              </h2>
              <p className="mt-6 max-w-xl mx-auto text-lg text-muted-foreground">
                {t("cta.desc")}
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-base font-medium text-primary-foreground shadow-glow hover:scale-[1.03] transition-all">
                  {t("cta.btn1")}
                  <ArrowRight className={`h-4 w-4 transition-transform ${dir === "rtl" ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
                </a>
                <a href="#contact" className="rounded-full glass px-8 py-4 text-base font-medium hover:bg-white/10 transition-colors">
                  {t("cta.btn2")}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
