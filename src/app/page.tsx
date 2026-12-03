import Hub from "@/components/Hub";
import Starfield from "@/components/Starfield";
import { site } from "@/data/site";
import { visibleProjects } from "@/data/projects";

function Links() {
  const links = [
    { label: "GitHub", href: site.github },
    { label: "Email", href: site.email ? `mailto:${site.email}` : "" },
    { label: "LinkedIn", href: site.linkedin },
    { label: "Résumé", href: site.resume },
  ].filter((l) => l.href);

  return (
    <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noreferrer noopener"
          className="text-sm text-ink-dim underline-offset-4 transition-colors hover:text-accent hover:underline
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
}

function Count() {
  const total = visibleProjects.length;
  if (total === 0) return null;

  const active = visibleProjects.filter(
    (p) => p.status === "active" || p.status === "live",
  ).length;

  return (
    <>
      <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
      <p className="font-mono text-xs text-ink-faint">
        {total} {total === 1 ? "star" : "stars"}
        {active > 0 && ` · ${active} burning`}
      </p>
    </>
  );
}

export default function Page() {
  return (
    <main>
      <header className="relative isolate overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Starfield />
        </div>

        <div className="mx-auto w-full max-w-[88rem] px-5 pb-16 pt-20 sm:px-8 lg:px-12 sm:pb-20 sm:pt-28">
          {/* The site's name is the headline now. Large display type needs
              tighter tracking than body copy, hence the negative value. */}
          <h1 className="max-w-3xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-6xl lg:text-7xl">
            {site.title}
          </h1>

          <p className="mt-5 font-mono text-sm text-accent sm:text-base">
            {site.tagline}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-dim">
            {site.blurb}
          </p>

          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <Links />
            <Count />
          </div>
        </div>
      </header>

      <div className="pt-12 sm:pt-16">
        <Hub />
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto w-full max-w-[88rem] px-5 py-8 sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-ink-faint">
            Each project is its own repository. Built with Next.js, deployed on Vercel.
          </p>
        </div>
      </footer>
    </main>
  );
}
