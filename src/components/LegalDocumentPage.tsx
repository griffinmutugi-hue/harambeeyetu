import { Link } from "@tanstack/react-router";
import { AppHeader } from "@/components/AppHeader";
import type { LegalSection } from "@/lib/legal-content";

type LegalDocumentPageProps = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalDocumentPage({ title, intro, sections }: LegalDocumentPageProps) {
  return (
    <div className="app-shell mx-0 max-w-none pb-10 shadow-none">
      <AppHeader back title={title} />
      <main className="mx-auto w-full max-w-5xl px-5 py-8 md:px-8 md:py-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flag-red">
            Harambee Yetu · Legal
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{intro}</p>
          <p className="mt-3 text-xs text-muted-foreground">Effective 23 November 2026</p>
          <nav aria-label="Legal documents" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/terms" className="font-semibold text-primary underline-offset-4 hover:underline">
              Terms of Service
            </Link>
            <Link to="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
          </nav>
        </div>

        <article className="mt-8 max-w-3xl divide-y divide-border">
          {sections.map((section) => (
            <section key={section.title} className="py-6 first:pt-0">
              <h2 className="font-display text-lg font-bold leading-snug text-foreground md:text-xl">
                {section.title}
              </h2>
              <div className="mt-3 space-y-4 text-sm leading-7 text-foreground/85">
                {section.blocks.map((block, index) => {
                  if (block.type === "list") {
                    return (
                      <ul key={`${section.title}-${index}`} className="list-disc space-y-2 pl-5 marker:text-primary">
                        {block.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    );
                  }
                  if (block.type === "lead") {
                    return (
                      <p key={`${section.title}-${index}`}>
                        <strong className="font-semibold text-foreground">{block.label}: </strong>
                        {block.text}
                      </p>
                    );
                  }
                  if (block.type === "link") {
                    return (
                      <a
                        key={`${section.title}-${index}`}
                        href={block.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex font-semibold text-primary underline underline-offset-4"
                      >
                        {block.label}
                      </a>
                    );
                  }
                  return <p key={`${section.title}-${index}`}>{block.text}</p>;
                })}
              </div>
            </section>
          ))}
        </article>
      </main>
    </div>
  );
}