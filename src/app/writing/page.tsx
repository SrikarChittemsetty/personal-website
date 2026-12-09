import type { Metadata } from "next";
import Link from "next/link";
import { SubpageTitleRow, subpageHeaderTaglineClassName } from "@/components/subpage-title-row";
import { formatPostDate, getPosts } from "@/lib/writing";

export const metadata: Metadata = { title: "Writing · Srikar Chittemsetty" };

export default function WritingPage() {
  const posts = getPosts();

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto flex w-full max-w-[800px] flex-col gap-10 px-6 py-12 sm:py-16">
        <header className="space-y-4 border-b border-neutral-200 pb-8 dark:border-neutral-800">
          <SubpageTitleRow>Writing</SubpageTitleRow>
          <p className={subpageHeaderTaglineClassName}>Things I&apos;ve been thinking about.</p>
        </header>

        {posts.length === 0 ? (
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Nothing here yet.</p>
        ) : (
          <ul className="space-y-6">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/writing/${post.slug}`} className="group block space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 className="text-lg font-medium text-neutral-950 transition-colors group-hover:text-neutral-600 dark:text-neutral-100 dark:group-hover:text-neutral-300">
                      {post.title}
                    </h2>
                    {post.date ? (
                      <time dateTime={post.date} className="text-sm text-neutral-500">
                        {formatPostDate(post.date)}
                      </time>
                    ) : null}
                  </div>
                  {post.summary ? (
                    <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400">{post.summary}</p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
