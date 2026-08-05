"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  CalendarDays,
  Clock,
} from "lucide-react";

import { Blog } from "@/types/blog/blog.type";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({
  blog,
}: BlogCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-2xl">

      <div className="flex flex-col lg:flex-row">

        {/* Image */}

        <Link
          href={`/blog/${blog.slug}`}
          className="relative h-72 overflow-hidden lg:h-auto lg:w-[340px] lg:flex-shrink-0"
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

        <div className="flex flex-1 flex-col p-8">

          {/* Meta */}

          <div className="mb-5 flex flex-wrap items-center gap-6 text-sm text-slate-500">

            <div className="flex items-center gap-2">

              <CalendarDays
                size={17}
                className="text-blue-600"
              />

              {blog.publishedDate}

            </div>

            <div className="flex items-center gap-2">

              <Clock
                size={17}
                className="text-blue-600"
              />

              {blog.readTime}

            </div>

          </div>

          {/* Title */}

          <Link href={`/blog/${blog.slug}`}>

            <h3 className="text-3xl font-bold leading-tight text-slate-900 transition group-hover:text-blue-600">

              {blog.title}

            </h3>

          </Link>

          {/* Description */}

          <p className="mt-5 line-clamp-3 leading-8 text-slate-600">

            {blog.excerpt}

          </p>

          {/* Tags */}

          <div className="py-2 flex flex-wrap gap-2">

            {blog.tags.slice(0, 4).map((tag) => (

              <span
                key={tag.id}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
              >
                #{tag.name}
              </span>

            ))}

          </div>

          {/* Footer */}

          <div className="mt-auto grid grid-cols-1 gap-2 border-t border-slate-200 pt-8 lg:grid-cols-12 lg:items-center">

            {/* Author - 70% */}

            <div className="flex items-center gap-2 lg:col-span-7">

              <div className="h-14 w-14 overflow-hidden rounded-full">

                <Image
                  src={blog.author.avatar}
                  alt={blog.author.name}
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                />

              </div>

              <div>

                <h4 className="font-semibold text-slate-900">
                  {blog.author.name}
                </h4>

                <p className="text-sm text-slate-500">
                  {blog.author.designation}
                </p>

              </div>

            </div>

            {/* Button - 30% */}

            <div className="flex justify-start lg:col-span-5 lg:justify-end">

              <Link
                href={`/blog/${blog.slug}`}
                className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-3 font-semibold text-white transition hover:bg-slate-900"
              >
                Read Article

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

            </div>

          </div>

        </div>

      </div>

    </article>
  );
}