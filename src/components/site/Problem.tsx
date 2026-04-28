import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/translations";

const pains: { n: string; tKey: TranslationKey; dKey: TranslationKey }[] = [
  { n: "01", tKey: "problem.1.t", dKey: "problem.1.d" },
  { n: "02", tKey: "problem.2.t", dKey: "problem.2.d" },
  { n: "03", tKey: "problem.3.t", dKey: "problem.3.d" },
  { n: "04", tKey: "problem.4.t", dKey: "problem.4.d" },
];

export function Problem() {
  const { t } = useI18n();
  return (
    <section id="problem" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {t("problem.tag")}
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1] tracking-tighter max-w-4xl">
            {t("problem.title1")} <span className="text-gradient-ember">{t("problem.title2")}</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {t("problem.desc")}
          </p>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pains.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group h-full rounded-2xl bg-gradient-card border border-white/5 p-7 hover:border-primary/30 transition-colors"
              >
                <div className="font-display text-sm text-primary/80">{p.n}</div>
                <h3 className="mt-3 font-display text-xl font-semibold">{t(p.tKey)}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t(p.dKey)}</p>
                <div className="mt-6 h-px w-8 bg-primary group-hover:w-16 transition-all duration-500" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
