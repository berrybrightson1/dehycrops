import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import blogData from "@/data/blog.json";

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="News"
        title="Updates & insights"
        description="Stories on solar dehydration, farmer partnerships, and sustainable agriculture."
      />
      <section className="border-y border-dehy-brown/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ul className="space-y-6">
            {blogData.posts.map((post) => (
              <li key={post.id}>
                <Link href={`/blog/${post.slug}`}>
                  <article className="block rounded-2xl border border-dehy-green/10 bg-white p-6 transition-shadow hover:shadow-[0_8px_30px_rgba(26,77,46,0.08)] sm:p-8">
                    <p className="text-xs font-medium uppercase tracking-wider text-dehy-lime">
                      {post.category} · {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-semibold text-dehy-green sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-dehy-green/80">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-block text-sm font-medium text-dehy-lime">
                      Read more →
                    </span>
                  </article>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
