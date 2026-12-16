import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { readDb } from '@/lib/cms/db';
import SiteShell from '@/components/SiteShell';

export const dynamic = 'force-dynamic';

export default function BlogPage() {
  const db = readDb();
  const posts = db.blogPosts.filter((p) => p.status === 'published');

  return (
    <SiteShell>
      <section className="bg-[#062842] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#36B5E5]">
            Vision Care &amp; Style Guides
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Smart Opticals Blog</h1>
          <p className="text-slate-300 mt-3 max-w-2xl mx-auto">
            Expert tips on eye health, pediatric myopia control, dry eye relief, and designer
            eyewear trends from our Mississauga optometry team.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition flex flex-col"
              >
                <Link href={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                      <span className="font-bold uppercase tracking-wider text-[#C42382]">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.publishedAt}
                      </span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-bold text-[#005A8D] hover:text-[#C42382] transition leading-snug">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">{post.excerpt}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {post.author}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#C42382] hover:underline"
                    >
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
