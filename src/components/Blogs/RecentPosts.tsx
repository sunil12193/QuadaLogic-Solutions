"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";

import { Blog } from "@/types/blog/blog.type";

interface RecentPostsProps {
  title: string;
  posts: Blog[];
}

export default function RecentPosts({
  title,
  posts,
}: RecentPostsProps) {
  if (!posts.length) return null;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Heading */}

      <h3 className="mb-6 text-xl font-bold text-slate-900">
        {title}
      </h3>

      {/* Posts */}

      <div className="space-y-6">

        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group flex gap-4"
          >
            {/* Image */}

            <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl">

              <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />

            </div>

            {/* Content */}

            <div className="flex flex-1 flex-col">

              {/* Category */}

              <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
                {post.category.name}
              </span>

              {/* Title */}

              <h4 className="line-clamp-2 font-semibold leading-6 text-slate-900 transition duration-300 group-hover:text-blue-600">
                {post.title}
              </h4>

              {/* Meta */}

              <div className="mt-auto flex flex-wrap gap-4 pt-3 text-xs text-slate-500">

                <div className="flex items-center gap-1">

                  <CalendarDays
                    size={14}
                    className="text-blue-600"
                  />

                  <span>{post.publishedDate}</span>

                </div>

                <div className="flex items-center gap-1">

                  <Clock
                    size={14}
                    className="text-blue-600"
                  />

                  <span>{post.readTime}</span>

                </div>

              </div>

            </div>

          </Link>
        ))}

      </div>

    </div>
  );
}