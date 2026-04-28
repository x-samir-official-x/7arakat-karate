import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import heroImg from "@/assets/hero-fighter.jpg";
import { useI18n } from "@/i18n/I18nProvider";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { t, dir } = useI18n();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen overflow-hidden bg-gradient-hero">
      {/* Parallax bg */}
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img src={heroImg} alt="Karate fighter mid-kick" width={1920} height={1080}
          className="h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/60" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </motion.div>

      {/* Floating embers */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/60"
            style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
            animate={{ y: [0, -40, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-20 md:pt-48 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          {t("hero.badge")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display font-bold text-5xl md:text-7xl lg:text-[8rem] leading-[0.95] tracking-tighter max-w-5xl"
        >
          {t("hero.title1")}
          <br />
          <span className="text-gradient-ember">{t("hero.title2")}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-8 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed"
        >
          {t("hero.desc")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-4 text-base font-medium text-primary-foreground shadow-glow hover:shadow-elegant transition-all hover:scale-[1.03]">
            {t("hero.cta")}
            <ArrowRight className={`h-4 w-4 transition-transform ${dir === "rtl" ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
          </a>
          <a href="#solution" className="group inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-base font-medium text-foreground hover:bg-white/10 transition-all">
            <Play className="h-4 w-4 text-primary" />
            {t("hero.cta2")}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-2xl"
        >
          {[
            { v: "98%", l: t("hero.stat1") },
            { v: "10x", l: t("hero.stat2") },
            { v: "+47%", l: t("hero.stat3") },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-3xl md:text-4xl font-bold text-gradient-ember">{s.v}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-[10px] uppercase tracking-[0.3em]">{t("hero.scroll")}</span>
        <div className="h-10 w-px bg-gradient-to-b from-primary to-transparent overflow-hidden">
          <div className="h-3 w-px bg-primary animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
