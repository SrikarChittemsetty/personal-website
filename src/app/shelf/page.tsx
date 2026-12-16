import { SubpageTitleRow, subpageHeaderTaglineClassName } from "@/components/subpage-title-row";
import { readingList } from "@/data/reading";

export default function ShelfPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto flex w-full max-w-[800px] flex-col gap-10 px-6 py-12 sm:py-16">
        <header className="space-y-4 border-b border-neutral-200 pb-8 dark:border-neutral-800">
          <SubpageTitleRow>Reading</SubpageTitleRow>
          <p className={subpageHeaderTaglineClassName}>
            Books I've read, with my unfiltered thoughts. No reviews, no ratings, just what stuck.
          </p>
        </header>

        <section className="space-y-8">
          {readingList.map((entry) => (
            <article key={entry.title} className="space-y-2">
              <div>
                <h2 className="text-base font-medium text-neutral-900 dark:text-neutral-100">
                  {entry.title}
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {entry.author}
                </p>
              </div>
              <p className="text-sm leading-6 text-neutral-700 dark:text-neutral-300">
                {entry.thoughts}
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
