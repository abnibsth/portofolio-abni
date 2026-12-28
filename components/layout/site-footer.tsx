"use client";

import Image from "next/image";

import { useLanguage } from "@/components/language-provider";
import { Container } from "@/components/ui/container";
import { VisitorCounter } from "@/components/ui/visitor-counter";
import { site } from "@/data/site";

export function SiteFooter() {
  const { t } = useLanguage();

  const avatars = ["/images/jousting1.png", "/images/jousting2.png", "/images/jousting3.png", "/images/jousting4.png"];

  return (
    <footer className="mt-16 lg:mt-6">
      <Container>
        {/* Top dashed divider & main footer content */}
        <div className="border-t border-dashed border-rule-strong/40 pt-8 pb-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Left Column: Quote & Identity */}
            <div className="space-y-2">
              <p className="font-sans italic text-ink-soft text-base sm:text-lg tracking-wide">
                {t.footer.quote}
              </p>
              <p className="font-mono text-xs sm:text-sm text-ink-soft flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink">{site.name}</span>
                <span className="text-ink-faint">/</span>
                <span>{t.site.role}</span>
                <span className="text-ink-faint">/</span>
                <span>{t.site.location}</span>
              </p>
            </div>

            {/* Right Column: Stacked Avatars & Visited Counter Pill */}
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              {/* Stacked overlapping avatars */}
              <div className="flex items-center -space-x-3 overflow-hidden p-1">
                {avatars.map((src) => (
                  <div
                    key={src}
                    className="relative h-10 w-10 rounded-full border-2 border-paper overflow-hidden bg-surface shadow-sm transition-transform hover:z-10 hover:scale-110"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Real-time Visited by counter pill badge */}
              <VisitorCounter />
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="border-t border-rule flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between text-ink-faint font-mono text-xs">
          <p>© {site.copyrightYear} {site.fullName}</p>
          <p>{t.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
