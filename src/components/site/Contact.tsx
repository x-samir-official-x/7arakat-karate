import { Reveal } from "./Reveal";
import { Mail, Phone, MessageCircle, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

export function Contact() {
  const [sent, setSent] = useState(false);
  const { t } = useI18n();
  return (
    <section id="contact" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <Reveal>
              <span className="inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {t("contact.tag")}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tighter">
                {t("contact.title1")} <span className="text-gradient-ember">{t("contact.title2")}</span> {t("contact.title3")}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-muted-foreground max-w-md">
                {t("contact.desc")}
              </p>
            </Reveal>

            <div className="mt-10 space-y-3">
              {[
                { i: MessageCircle, l: t("contact.whatsapp"), v: "+1 (555) 012-3456", h: "https://wa.me/15550123456" },
                { i: Mail, l: t("contact.email"), v: "hello@7arakat.app", h: "mailto:hello@7arakat.app" },
                { i: Phone, l: t("contact.phone"), v: "+1 (555) 012-3456", h: "tel:+15550123456" },
              ].map((c) => (
                <motion.a
                  key={c.l}
                  whileHover={{ x: 4 }}
                  href={c.h}
                  className="group flex items-center gap-4 rounded-2xl glass p-4 hover:border-primary/40 transition-colors"
                >
                  <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-primary shadow-glow shrink-0">
                    <c.i className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.l}</div>
                    <div className="font-display font-semibold">{c.v}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <Reveal delay={0.2}>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="rounded-3xl bg-gradient-card border border-white/10 p-8 md:p-10 shadow-elegant"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">{t("contact.name")}</label>
                  <input required className="mt-2 w-full rounded-xl bg-background/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors" placeholder={t("contact.namePh")} />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">{t("contact.role")}</label>
                  <input className="mt-2 w-full rounded-xl bg-background/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors" placeholder={t("contact.rolePh")} />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">{t("contact.emailLabel")}</label>
                <input type="email" required className="mt-2 w-full rounded-xl bg-background/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors" placeholder={t("contact.emailPh")} />
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">{t("contact.message")}</label>
                <textarea rows={4} className="mt-2 w-full rounded-xl bg-background/50 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none" placeholder={t("contact.messagePh")} />
              </div>
              <button type="submit" className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-6 py-4 text-base font-medium text-primary-foreground shadow-glow hover:scale-[1.01] transition-transform">
                {sent ? t("contact.sent") : (<>{t("contact.send")} <Send className="h-4 w-4" /></>)}
              </button>
              <p className="mt-4 text-xs text-muted-foreground text-center">{t("contact.terms")}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
