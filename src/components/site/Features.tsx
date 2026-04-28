import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { Video, Zap, Users, User, BarChart3, Trophy } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/translations";

const features: { i: typeof Video; tKey: TranslationKey; dKey: TranslationKey; tag: string }[] = [
  { i: Video, tKey: "features.f1.t", dKey: "features.f1.d", tag: "AI" },
  { i: Zap, tKey: "features.f2.t", dKey: "features.f2.d", tag: "Live" },
  { i: Users, tKey: "features.f3.t", dKey: "features.f3.d", tag: "Coach" },
  { i: User, tKey: "features.f4.t", dKey: "features.f4.d", tag: "Profile" },
  { i: BarChart3, tKey: "features.f5.t", dKey: "features.f5.d", tag: "Data" },
  { i: Trophy, tKey: "features.f6.t", dKey: "features.f6.d", tag: "Game" },
];

export function Features() {
  const { t } = useI18n();
  return (
    <section id="features" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t("features.tag")}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tighter">
              {t("features.title1")} <br />
              <span className="text-gradient-ember">{t("features.title2")}</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <Reveal key={f.tKey} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full rounded-2xl bg-gradient-card border border-white/5 p-7 hover:border-primary/40 transition-colors overflow-hidden"
              >
                <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative flex items-start justify-between">
                  <div className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-primary shadow-glow group-hover:scale-110 transition-transform">
                    <f.i className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground border border-white/10 rounded-full px-2.5 py-1">
                    {f.tag}
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-xl font-semibold">{t(f.tKey)}</h3>
                <p className="relative mt-3 text-sm text-muted-foreground leading-relaxed">{t(f.dKey)}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
