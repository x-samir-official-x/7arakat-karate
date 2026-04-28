import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/translations";

const items: { nKey: TranslationKey; rKey: TranslationKey; qKey: TranslationKey; a: string }[] = [
  { nKey: "test.1.n", rKey: "test.1.r", qKey: "test.1.q", a: "K" },
  { nKey: "test.2.n", rKey: "test.2.r", qKey: "test.2.q", a: "L" },
  { nKey: "test.3.n", rKey: "test.3.r", qKey: "test.3.q", a: "D" },
];

export function Testimonials() {
  const { t } = useI18n();
  return (
    <section className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t("test.tag")}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tighter">
              {t("test.title1")} <span className="text-gradient-ember">{t("test.title2")}</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <Reveal key={it.nKey} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-2xl bg-gradient-card border border-white/10 p-7 hover:border-primary/30 transition-colors"
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, k) => <Star key={k} className="h-4 w-4 fill-primary text-primary" />)}
                </div>
                <p className="mt-5 text-foreground/90 leading-relaxed">"{t(it.qKey)}"</p>
                <div className="mt-6 flex items-center gap-3 pt-5 border-t border-white/5">
                  <div className="h-10 w-10 rounded-full bg-gradient-primary grid place-items-center font-display font-bold text-primary-foreground">
                    {it.a}
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sm">{t(it.nKey)}</div>
                    <div className="text-xs text-muted-foreground">{t(it.rKey)}</div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
