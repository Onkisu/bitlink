import Link from "next/link";
import { siteConfig } from "@/lib/site";
import type { LegalSection } from "@/lib/legal";

export default function LegalDocument({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-muted">Terakhir diperbarui: {updated}</p>
      <p className="mt-6 leading-relaxed text-muted">{intro}</p>

      <nav aria-label="Daftar isi" className="mt-8 rounded-xl border border-line bg-surface-alt p-5">
        <p className="text-sm font-semibold text-foreground">Daftar isi</p>
        <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.title}>
              <a href={`#bagian-${i + 1}`} className="text-muted hover:text-brand">
                {i + 1}. {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 space-y-10">
        {sections.map((s, i) => (
          <section key={s.title} id={`bagian-${i + 1}`} className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-foreground">
              {i + 1}. {s.title}
            </h2>
            {s.body?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-muted">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-muted marker:text-brand">
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {s.after?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-12 border-t border-line pt-6 text-sm text-muted">
        <span className="font-medium text-foreground">Lihat juga:</span>{" "}
        {siteConfig.legal.map((l, i) => (
          <span key={l.href}>
            {i > 0 && " · "}
            <Link href={l.href} className="hover:text-brand hover:underline">
              {l.label}
            </Link>
          </span>
        ))}
      </div>
    </section>
  );
}