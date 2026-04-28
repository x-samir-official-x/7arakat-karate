import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { Upload, Cpu, MessageSquare, LineChart, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/translations";

const steps: { i: typeof Upload; tKey: TranslationKey; dKey: TranslationKey }[] = [
  { i: Upload, tKey: "how.s1.t", dKey: "how.s1.d" },
  { i: Cpu, tKey: "how.s2.t", dKey: "how.s2.d" },
  { i: MessageSquare, tKey: "how.s3.t", dKey: "how.s3.d" },
  { i: LineChart, tKey: "how.s4.t", dKey: "how.s4.d" },
  { i: Sparkles, tKey: "how.s5.t", dKey: "how.s5.d" },
];

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section id="how" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t("how.tag")}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tighter">
              {t("how.title1")} <br />
              <span className="text-gradient-ember">{t("how.title2")}</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-20">
          <div className="hidden lg:block absolute top-12 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.tKey} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="relative text-center group">
                  <div className="relative mx-auto h-24 w-24 rounded-2xl bg-gradient-card border border-white/10 grid place-items-center shadow-card group-hover:border-primary/40 transition-colors">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
                    <s.i className="relative h-9 w-9 text-primary" />
                    <div className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-gradient-primary text-primary-foreground text-xs font-display font-bold grid place-items-center shadow-glow">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold">{t(s.tKey)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t(s.dKey)}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
