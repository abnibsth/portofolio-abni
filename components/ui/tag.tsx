import { TechIcon } from "@/components/ui/tech-icons";
import { cn } from "@/lib/utils";

/**
 * Pil kecil untuk nama teknologi.
 *
 * `emphasis` membedakan skill inti dari skill pendukung lewat bobot huruf dan
 * ketebalan garis — bukan lewat warna, dan bukan lewat angka persentase
 * (PRD 10.5).
 */
export function Tag({
  children,
  emphasis = false,
  className,
  name,
  title,
  showIcon = true,
}: {
  children: React.ReactNode;
  emphasis?: boolean;
  className?: string;
  name?: string;
  title?: string;
  /**
   * Set false untuk tag yang isinya bukan nama teknologi — misalnya tag
   * ringkasan "+3". Tanpa ini, ikon akan ditebak dari teksnya.
   */
  showIcon?: boolean;
}) {
  let iconName = showIcon ? name : undefined;
  if (showIcon && !iconName) {
    if (typeof children === "string") {
      iconName = children;
    } else if (Array.isArray(children)) {
      const firstStr = children.find((c) => typeof c === "string");
      if (typeof firstStr === "string") {
        iconName = firstStr;
      }
    }
  }

  return (
    <span
      title={title}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-colors",
        emphasis
          ? "border-ink bg-ink text-paper border"
          : "border-rule-strong text-ink-soft hover:border-ink hover:text-ink border bg-surface/50",
        className,
      )}
    >
      {iconName ? <TechIcon name={iconName} className="h-3.5 w-3.5 shrink-0 inline-block align-middle" /> : null}
      <span>{children}</span>
    </span>
  );
}

/** Daftar tag horizontal yang membungkus ke baris berikutnya. */
export function TagList({
  items,
  className,
  emphasis = false,
  label,
  max,
  overflowLabel,
  overflowTitle,
}: {
  items: string[];
  className?: string;
  emphasis?: boolean;
  /** Label untuk screen reader, contoh: "Teknologi yang dipakai". */
  label?: string;
  /**
   * [OPSIONAL] Batas tag yang ditampilkan. Sisanya diringkas jadi satu tag
   * "+N". Tanpa nilai ini semua tag ditampilkan, jadi pemakaian lama
   * (misalnya di section Experience) tidak berubah perilakunya.
   */
  max?: number;
  /** Teks tag ringkasan, contoh: (n) => `+${n}`. */
  overflowLabel?: (count: number) => string;
  /** Teks lengkap untuk screen reader & tooltip tag ringkasan. */
  overflowTitle?: (count: number) => string;
}) {
  if (items.length === 0) return null;

  const limit = max && max > 0 ? max : items.length;
  const shown = items.slice(0, limit);
  const hidden = items.length - shown.length;

  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label={label}>
      {shown.map((item) => (
        <li key={item}>
          <Tag emphasis={emphasis}>{item}</Tag>
        </li>
      ))}

      {hidden > 0 ? (
        <li>
          {/* Nama teknologi yang disembunyikan tetap dimasukkan sebagai title
              dan teks screen reader, supaya informasinya tidak hilang — hanya
              dirapikan secara visual. */}
          <Tag
            showIcon={false}
            className="cursor-default"
            title={items.slice(limit).join(", ")}
          >
            {overflowLabel ? overflowLabel(hidden) : `+${hidden}`}
            <span className="sr-only">
              {" "}
              ({overflowTitle ? overflowTitle(hidden) : `${hidden} more`}:{" "}
              {items.slice(limit).join(", ")})
            </span>
          </Tag>
        </li>
      ) : null}
    </ul>
  );
}
