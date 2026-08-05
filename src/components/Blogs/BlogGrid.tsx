"use client";

import { Blog } from "@/types/blog/blog.type";
import BlogCard from "./BlogCard";

interface BlogGridProps {
  blogs: Blog[];
}

export default function BlogGrid({ blogs }: BlogGridProps) {
  if (!blogs.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 py-24 text-center">
        <h3 className="text-2xl font-bold text-slate-900">
          No Blogs Found
        </h3>

        <p className="mt-3 text-slate-500">
          We couldn't find any articles matching your search.
        </p>
      </div>
    );
  }

  return (
    <section>

      {/* Heading */}

      <div className="mb-10 flex items-end justify-between border-b border-slate-200 pb-6">

        <div>

          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Resource Center
          </span>

          <h2 className="mt-2 text-4xl font-bold text-slate-900">
            Latest Articles
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Stay updated with expert insights, development tutorials,
            technology trends, and business solutions from QuadLogic
            Solutions.
          </p>

        </div>

        <div className="hidden rounded-full border border-blue-200 bg-blue-50 px-5 py-2 lg:block">

          <span className="font-semibold text-blue-700">
            {blogs.length} Articles
          </span>

        </div>

      </div>

      {/* Blog List */}

      <div className="space-y-8">

        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
          />
        ))}

      </div>

    </section>
  );
}