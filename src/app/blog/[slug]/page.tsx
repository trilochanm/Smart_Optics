import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';

export const dynamic = 'force-dynamic';

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = readDb();
  const post = db.blogPosts.find((p) => p.slug === slug && p.status === 'published');

  if (!post) notFound();

  return (
    <SiteShell>
      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005A8D] hover:text-[#C42382] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 mb-3">
            <span className="bg-[#FDF2F8] text-[#C42382] px-3 py-1 rounded-full uppercase tracking-wider font-bold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {post.author}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#005A8D] leading-tight">
            {post.title}
          </h1>

          <div className="mt-8 rounded-2xl overflow-hidden shadow-lg border border-slate-200 max-h-[440px]">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div
            className="cms-prose mt-10"
            dangerouslySetInnerHTML={{ __html: post.htmlContent }}
          />
        </div>
      </article>
    </SiteShell>
  );
}
