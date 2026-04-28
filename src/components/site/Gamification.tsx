import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { Trophy, Star, Flame, Crown } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function Gamification() {
  const { t } = useI18n();
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
              <div className="relative grid grid-cols-2 gap-4">
                {[
                  { i: Star, l: t("game.xp"), v: "12,480", c: "from-primary to-primary-glow" },
                  { i: Crown, l: t("game.level"), v: "27", c: "from-accent to-primary" },
                  { i: Flame, l: t("game.streak"), v: "14d", c: "from-primary to-accent" },
                  { i: Trophy, l: t("game.rank"), v: "#3", c: "from-primary-glow to-accent" },
                ].map((card, i) => (
                  <motion.div
                    key={card.l}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className={`relative rounded-2xl bg-gradient-card border border-white/10 p-6 ${i % 2 === 1 ? "translate-y-8" : ""} shadow-card`}
                  >
                    <div className={`grid place-items-center h-11 w-11 rounded-xl bg-gradient-to-br ${card.c} shadow-glow`}>
                      <card.i className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">{card.l}</div>
                    <div className="font-display text-3xl font-bold mt-1 text-gradient-ember">{card.v}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-6 rounded-2xl glass p-5"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                  <span>{t("game.mission")}</span>
                  <span className="text-primary">+250 XP</span>
                </div>
                <div className="mt-3 font-display font-semibold">{t("game.missionText")}</div>
                <div className="mt-4 h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "70%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-gradient-primary"
                  />
                </div>
                <div className="mt-2 text-xs text-muted-foreground">{t("game.completed")}</div>
              </motion.div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {t("game.tag")}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tighter">
                {t("game.title1")} <br />
                <span className="text-gradient-ember">{t("game.title2")}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
                {t("game.desc")}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <ul className="mt-8 space-y-3 text-sm">
                {[t("game.li1"), t("game.li2"), t("game.li3"), t("game.li4")].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
