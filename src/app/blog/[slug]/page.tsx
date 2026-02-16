import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import blogData from "@/data/blog.json";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogData.posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-dehy-green py-16 sm:py-24" data-dark-bg>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" className="mb-8 gap-2 text-dehy-cream/80 hover:bg-dehy-cream/10" asChild>
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4" />
              Back to News
            </Link>
          </Button>
          <p className="text-xs font-semibold uppercase tracking-widest text-dehy-lime">
            {post.category} · {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold text-dehy-cream sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-dehy-cream/85">
            {post.excerpt}
          </p>
          <div className="mt-10 border-t border-dehy-cream/20 pt-8">
            <p className="whitespace-pre-line text-dehy-cream/90 leading-relaxed">
              {(post as { body?: string }).body || "Full article content can be added here. For now, this is a placeholder post."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
