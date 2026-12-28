import type { ChessPiece } from "@/components/three/chess-pieces";
import { PieceStage } from "@/components/three/piece-stage";
import { Container } from "./container";
import { cn } from "@/lib/utils";

/**
 * Kerangka section homepage.
 *
 * Layout editorial asimetris: judul menempati kolom kiri yang sempit, isi
 * menempati kolom kanan yang lebar (PRD 8.4). Di mobile otomatis menjadi satu
 * kolom.
 *
 * `index` dipakai untuk nomor urut besar sebagai elemen dekoratif — ini bagian
 * dari arah visual "abstrak monokrom", bukan informasi, jadi disembunyikan dari
 * screen reader.
 *
 * `piece` mengisi ruang di bawah judul dengan bidak catur 3D. Judul dan bidaknya
 * menempel di layar selama isi section digulir, hanya di layar lebar.
 */
export function Section({
  id,
  label,
  title,
  index,
  intro,
  piece,
  className,
  children,
}: {
  id: string;
  label: string;
  title: string;
  index?: string;
  intro?: string;
  piece?: ChessPiece;
  className?: string;
  children: React.ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-rule border-t py-20 sm:py-28", className)}
    >
      <Container>
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-12">
          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <header className="reveal relative z-10">
                <div className="flex items-baseline gap-4">
                  {index ? (
                    <span
                      aria-hidden="true"
                      className="text-ink-faint font-mono text-xs tabular-nums"
                    >
                      {index}
                    </span>
                  ) : null}
                  <span className="label">{label}</span>
                </div>

                <h2
                  id={headingId}
                  className="mt-5 text-4xl sm:text-5xl lg:text-[3.25rem] lg:leading-[1.02]"
                >
                  {title}
                </h2>

                {intro ? (
                  <p className="text-ink-soft mt-5 max-w-sm lg:pr-6">{intro}</p>
                ) : null}
              </header>
              {piece ? (
                <PieceStage
                  piece={piece}
                  className="mt-10 hidden h-[clamp(14rem,calc(100svh-30rem),26rem)] lg:block"
                />
              ) : null}
            </div>
          </div>

          <div className="relative z-10 min-w-0 lg:col-span-8">{children}</div>
        </div>
      </Container>
    </section>
  );
}
