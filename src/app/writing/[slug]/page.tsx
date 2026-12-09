import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubpageTitleRow } from "@/components/subpage-title-row";
import { formatPostDate, getPost, getPosts } from "@/lib/writing";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} · Srikar Chittemsetty`,
    description: post.summary || undefined,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto flex w-full max-w-[680px] flex-col gap-8 px-6 py-12 sm:py-16">
        <header className="space-y-3 border-b border-neutral-200 pb-6 dark:border-neutral-800">
          <SubpageTitleRow backHref="/writing" backLabel="Back to writing">
            {post.title}
          </SubpageTitleRow>
          {post.date ? (
            <time dateTime={post.date} className="block text-sm text-neutral-500">
              {formatPostDate(post.date)}
            </time>
          ) : null}
        </header>
        <article className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
      </main>
    </div>
  );
}
