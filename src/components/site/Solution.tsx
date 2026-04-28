import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import aiImg from "@/assets/ai-analysis.jpg";
import { Brain, Target, Activity } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/translations";

export function Solution() {
  const { t } = useI18n();
  const rows: { i: typeof Brain; tKey: TranslationKey; dKey: TranslationKey }[] = [
    { i: Brain, tKey: "solution.r1.t", dKey: "solution.r1.d" },
    { i: Target, tKey: "solution.r2.t", dKey: "solution.r2.d" },
    { i: Activity, tKey: "solution.r3.t", dKey: "solution.r3.d" },
  ];
  return (
    <section id="solution" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/15 blur-3xl animate-pulse-glow" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal>
              <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {t("solution.tag")}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tighter">
                {t("solution.title1")} <br />
                <span className="text-gradient-ember">{t("solution.title2")}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
                {t("solution.desc")}
              </p>
            </Reveal>

            <div className="mt-10 space-y-5">
              {rows.map((row, i) => (
                <Reveal key={row.tKey} delay={0.3 + i * 0.1}>
                  <div className="flex items-start gap-4 group">
                    <div className="shrink-0 grid place-items-center h-11 w-11 rounded-xl bg-gradient-primary shadow-glow group-hover:scale-110 transition-transform">
                      <row.i className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-lg">{t(row.tKey)}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{t(row.dKey)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.3}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-2xl rounded-3xl" />
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-elegant">
                <img src={aiImg} alt="AI motion analysis" loading="lazy" width={1280} height={896}
                  className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between glass rounded-2xl p-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{t("solution.kick")}</div>
                    <div className="font-display text-2xl font-bold mt-1">{t("solution.score")} 92<span className="text-muted-foreground text-base">/100</span></div>
                  </div>
                  <div className="flex gap-2">
                    {[88, 95, 91].map((v, i) => (
                      <div key={i} className="text-center">
                        <div className="text-[10px] uppercase text-muted-foreground">{[t("solution.bal"), t("solution.spd"), t("solution.ang")][i]}</div>
                        <div className="font-display font-semibold text-primary">{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
