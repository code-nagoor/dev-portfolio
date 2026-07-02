import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/services/messages";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on software engineering, React, and web development.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-indigo-400">
            Blog
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Latest Articles
          </h1>
        </div>

        {posts.length === 0 ? (
          <p className="py-20 text-center text-muted">No blog posts yet.</p>
        ) : (
          <div className="mx-auto grid max-w-4xl gap-6">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card hover className="transition-all">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="gradient">
                        {tag}
                      </Badge>
                    ))}
                    <span className="text-xs text-muted ml-auto">
                      {formatDate(post.createdAt)}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                  <p className="text-muted text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
