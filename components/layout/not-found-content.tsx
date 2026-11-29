"use client";

import { useLanguage } from "@/components/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowRight } from "@/components/ui/icons";
import { projectLabels } from "@/data/project-labels";

export function NotFoundContent() {
  const { lang, t } = useLanguage();
  const labels = projectLabels[lang];
  return (
    <Container>
      <div className="flex min-h-[60vh] flex-col justify-center py-20">
        <span className="label">404</span>
        <h1 className="mt-5 text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.02]">
          {t.ui.notFound}
        </h1>
        <p className="text-ink-soft mt-6 max-w-lg text-lg">
          {t.ui.notFoundDescription}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="primary">
            {labels.backHome}
            <ArrowRight />
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            {labels.all}
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
