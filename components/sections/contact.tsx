"use client";

import { useLanguage } from "@/components/language-provider";
import { PieceStage } from "@/components/three/piece-stage";
import { AbstractHatch } from "@/components/ui/abstract-mark";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowUpRight, MailIcon } from "@/components/ui/icons";
import { ResumeButton } from "@/components/ui/resume-button";
import { TrackedLink } from "@/components/ui/tracked-link";
import { site } from "@/data/site";
import { socialLinks } from "@/data/social-links";

export function Contact() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-rule bg-paper text-ink relative overflow-hidden border-t"
    >
      <AbstractHatch className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 opacity-5 text-ink" />

      <Container>
        <div className="relative z-10 grid gap-y-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-x-12 lg:pb-10">
          <div className="reveal min-w-0 lg:col-span-7">
            <span className="text-ink-soft font-mono text-[0.6875rem] tracking-[0.16em] uppercase">
              {t.contact.label}
            </span>

            <h2 id="contact-heading" className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink">
              {t.contact.heading}
            </h2>

            <p className="text-ink-soft mt-6 max-w-xl">
              {t.contact.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <TrackedLink
                href={`mailto:${site.email}`}
                event="click_email"
                className={buttonStyles("primary")}
              >
                <MailIcon className="h-4 w-4 shrink-0 text-paper" />
                <span className="break-all">{site.email}</span>
              </TrackedLink>

              <ResumeButton
                variant="secondary"
                label={t.contact.downloadCv}
              />
            </div>

            {site.resume.isAvailable ? (
              <p className="text-ink-faint mt-4 font-mono text-xs">
                {t.contact.cvUpdated} {t.site.resumeUpdatedAt} · PDF
              </p>
            ) : null}
          </div>

          <div className="min-w-0 lg:col-span-5 lg:pl-6">
            <span className="text-ink-soft font-mono text-[0.6875rem] tracking-[0.16em] uppercase">
              {t.contact.allLinks}
            </span>

            <ul className="divide-rule border-rule mt-5 divide-y border-t">
              {socialLinks.map((link) => (
                <li key={link.label} className="reveal">
                  <TrackedLink
                    href={link.href}
                    event={link.event}
                    external={!link.href.startsWith("mailto:")}
                    className="link-row group text-ink flex items-center justify-between gap-4 py-5"
                  >
                    <span>
                      <span className="font-display block text-2xl font-semibold">
                        {link.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-xs opacity-70">
                        {lang === "id" ? link.hintId ?? link.hint : link.hint}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:rotate-45" />
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Penutup halaman: semua bidak dari section sebelumnya berkumpul. */}
        <PieceStage piece="lineup" className="hidden h-[21rem] lg:block" />
      </Container>
    </section>
  );
}
