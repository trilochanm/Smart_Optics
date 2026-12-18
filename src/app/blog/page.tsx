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
      <section className="relative bg-[#F4F9FD] py-16 border-b border-[#DCEEFB] overflow-hidden">
        <div className="pointer-events-none absolute -top-20 right-16 w-72 h-72 rounded-full bg-[#DCEEFB]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white border border-[#F5C2E2] text-[#CE278F] text-xs font-semibold px-4 py-1.5 rounded-full">
            Vision Care &amp; Style Guides
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#163A63] mt-3">
            Smart Opticals Blog
          </h1>
          <p className="text-[#516378] mt-3 max-w-2xl mx-auto">
            Expert tips on eye health, pediatric myopia control, dry eye relief, and designer
            eyewear trends from our Mississauga optometry team.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-[#F4F9FD] hover:bg-white rounded-3xl overflow-hidden border border-[#DCEEFB] hover:border-[#F5C2E2] shadow-xs hover:shadow-[0_18px_40px_-15px_rgba(22,58,99,0.14)] transition flex flex-col"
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
                    <div className="flex items-center gap-3 text-xs text-[#516378] mb-3">
                      <span className="font-bold uppercase tracking-wider text-[#CE278F]">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.publishedAt}
                      </span>
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="text-xl font-bold text-[#163A63] hover:text-[#CE278F] transition leading-snug">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-sm text-[#516378] mt-3 leading-relaxed">{post.excerpt}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#DCEEFB] flex items-center justify-between">
                    <span className="text-xs text-[#516378] inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {post.author}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#CE278F] hover:underline"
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
