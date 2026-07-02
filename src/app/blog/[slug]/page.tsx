import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPosts } from "@/services/messages";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <article className="pt-24 pb-12">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-indigo-400 transition-colors"
        >
          <span aria-hidden="true">&larr;</span>
          Back to Blog
        </Link>

        <div className="mb-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="gradient">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mb-4 text-3xl font-bold md:text-4xl">{post.title}</h1>
        <p className="mb-8 text-sm text-muted">
          {formatDate(post.createdAt)}
        </p>

        <div className="prose prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-muted">{post.excerpt}</p>
          <p className="mt-6 leading-relaxed text-muted">{post.content}</p>
        </div>
      </div>
    </article>
  );
}
