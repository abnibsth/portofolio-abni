"use client";

import { useLanguage } from "@/components/language-provider";
import { buttonStyles, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowDown, ArrowUpRight, GitHubMark, MailIcon, VerifiedBadge } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/magnetic";
import { PixelAvatar } from "@/components/ui/pixel-avatar";
import { ResumeButton } from "@/components/ui/resume-button";
import { TrackedLink } from "@/components/ui/tracked-link";
import { site } from "@/data/site";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <Container>
        <div className="grid items-start gap-y-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-12 lg:gap-x-12 lg:pb-28">
          <div className="min-w-0 lg:col-span-9">
            {/* Label */}
            <span className="label block">{t.hero.badge}</span>

            <h1
              id="hero-heading"
              className="mt-8 text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.98]"
            >
              {/* Nama lengkap, bukan `site.name` yang disingkat. <h1> adalah
                  sinyal on-page terkuat: selama isinya hanya "Abni Basit",
                  kueri "Abni Basit Munawar" lebih cocok ke judul PDF CV
                  ("CV Abni Basit Munawar") daripada ke halaman ini.

                  Badge sengaja mengalir inline tepat setelah teks, bukan
                  sebagai anak `inline-flex`. Dengan flex, nama yang membungkus
                  dua baris diperlakukan sebagai satu blok dan badge terlempar
                  ke kanan blok itu lalu dipusatkan vertikal — jauh dari kata
                  terakhir. Tidak ada spasi di JSX antara nama dan badge, jadi
                  tidak ada titik putus baris: badge selalu menempel pada kata
                  terakhir dan tidak pernah tertinggal sendirian di baris baru. */}
              <span>
                {site.fullName}
                <VerifiedBadge
                  label={t.ui.verifiedProfile}
                  className="ml-2.5 inline-block h-[0.58em] w-[0.58em] align-middle sm:ml-3"
                />
              </span>
              <span className="text-ink-soft block">
                <span aria-hidden="true">— </span>
                {t.site.role}
              </span>
            </h1>

            <p className="text-ink-soft mt-8 max-w-2xl text-lg sm:text-xl">
              {t.site.tagline}
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                {/* "/#work", bukan "#work". Anchor tanpa "/" di depan
                    diselesaikan relatif terhadap URL yang sedang dibuka, jadi
                    nilainya ikut berubah kalau URL-nya sudah punya hash atau
                    query. Semua anchor lain di situs ini sudah memakai "/". */}
                <ButtonLink href="/#work" variant="primary">
                  {t.hero.viewWork}
                  <ArrowDown />
                </ButtonLink>
              </Magnetic>

              <Magnetic>
                <ResumeButton variant="secondary" label={t.hero.viewResume} />
              </Magnetic>

              <Magnetic>
                <TrackedLink
                  href={`https://github.com/${site.githubUsername}`}
                  event="click_github_profile"
                  external
                  className={buttonStyles("secondary")}
                >
                  <GitHubMark />
                  {t.hero.github}
                  <ArrowUpRight />
                </TrackedLink>
              </Magnetic>

              <Magnetic>
                <TrackedLink
                  href={`mailto:${site.email}`}
                  event="click_email"
                  className={buttonStyles("secondary")}
                >
                  <MailIcon />
                  {t.hero.contactMe}
                </TrackedLink>
              </Magnetic>
            </div>

            {/* Meta baris bawah */}
            <dl className="border-rule mt-14 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-3">
              <div>
                <dt className="label">{t.hero.locationLabel}</dt>
                <dd className="mt-2 text-sm">{t.site.location}</dd>
              </div>
              <div>
                <dt className="label">{t.hero.preferenceLabel}</dt>
                <dd className="mt-2 text-sm">{t.site.workPreference}</dd>
              </div>
              <div>
                <dt className="label">{t.hero.statusLabel}</dt>
                <dd className="mt-2 text-sm">{t.site.availabilityDetail}</dd>
              </div>
            </dl>
          </div>

          {/* Foto profil — Lingkaran Avatar Interaktif dengan efek Pixel Matrix Dissolve */}
          <div className="order-first min-w-0 lg:order-none lg:col-span-3 lg:pt-10">
            <PixelAvatar
              srcInitial="/images/abni-jousting1.png"
              srcHover="/images/abni-photo.jpg"
              altInitial={t.ui.knightAvatar}
              altHover={`${t.ui.profilePhoto}: ${site.name}`}
              gridResolution={10}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
