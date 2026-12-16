import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { openSourceContributions } from "@/data/open-source";
import { SubpageTitleRow } from "@/components/subpage-title-row";
import { SECTIONS_LIVE } from "@/lib/feature-flags";

export const metadata: Metadata = { title: "Projects | Srikar Chittemsetty" };

export default function ProjectsPage() {
  if (!SECTIONS_LIVE.projects) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto flex w-full max-w-[800px] flex-col gap-12 px-6 py-12 sm:py-16">
        <header>
          <SubpageTitleRow>Work</SubpageTitleRow>
        </header>

        <section className="space-y-4">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">Merged Open Source Work</h2>
          <div className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {openSourceContributions.map((contribution) => (
              <a
                key={contribution.prUrl}
                href={contribution.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-1 px-2 py-3 transition-all duration-200 hover:bg-black/[0.02] dark:hover:bg-white/[0.03] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <span className="min-w-0 text-sm font-medium">{contribution.title}</span>
                <span className="shrink-0 font-mono text-xs text-neutral-500">{contribution.repository}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">Projects</h2>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block space-y-3"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 transition-all duration-200 group-hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:group-hover:border-neutral-600">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-medium text-neutral-950 dark:text-neutral-100">{project.name}</h3>
                <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400">{project.description}</p>
                <p className="text-xs text-neutral-500">{project.tags.slice(0, 3).join(", ")}</p>
              </div>
            </a>
          ))}
          </div>
        </section>
      </main>
    </div>
  );
}
