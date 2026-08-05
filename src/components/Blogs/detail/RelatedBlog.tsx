"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays } from "lucide-react";

import { Blog } from "@/types/blog/blog.type";

interface RelatedBlogsProps {
  currentBlogId: number;
  blogs: Blog[];
}

export default function RelatedBlogs({
  currentBlogId,
  blogs,
}: RelatedBlogsProps) {
  const relatedBlogs = blogs
    .filter((blog) => blog.id !== currentBlogId)
    .slice(0, 3);

  if (!relatedBlogs.length) return null;

  return (
    <section className="mt-24 border-t border-slate-200 pt-20 px-8 lg:px-20 py-15">

      {/* Heading */}

      <div className="mb-12 text-center">

        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
          Continue Reading
        </span>

        <h2 className="mt-5 text-4xl font-bold text-slate-900">
          Related Articles
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          Explore more insights, technology trends, and development
          guides from QuadLogic Solutions.
        </p>

      </div>

      {/* Cards */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {relatedBlogs.map((blog) => (

          <article
            key={blog.id}
            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-xl"
          >

            {/* Image */}

            <Link
              href={`/blog/${blog.slug}`}
              className="relative block h-60 overflow-hidden"
            >

              <Image
                src={blog.thumbnail}
                alt={blog.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <span className="absolute left-5 top-5 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white">
                {blog.category.name}
              </span>

            </Link>

            {/* Content */}

            <div className="p-6">

              <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">

                <CalendarDays
                  size={16}
                  className="text-blue-600"
                />

                <span>{blog.publishedDate}</span>

              </div>

              <Link href={`/blog/${blog.slug}`}>

                <h3 className="line-clamp-2 text-2xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-600">

                  {blog.title}

                </h3>

              </Link>

              <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                {blog.excerpt}
              </p>

              <div className="mt-8 flex items-center justify-between">

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full">

                    <Image
                      src={blog.author.avatar}
                      alt={blog.author.name}
                      width={42}
                      height={42}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>

                    <p className="font-semibold text-slate-900">
                      {blog.author.name}
                    </p>

                    <p className="text-xs text-slate-500">
                      {blog.readTime}
                    </p>

                  </div>

                </div>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="flex items-center gap-2 font-semibold text-blue-600 transition hover:text-slate-900"
                >

                  Read

                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />

                </Link>

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}