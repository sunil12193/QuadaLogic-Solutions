"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";

import { Blog } from "@/types/blog/blog.type";

interface FeaturedPostProps {
  blog: Blog;
}

export default function FeaturedPost({
  blog,
}: FeaturedPostProps) {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-6">

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-xl">

          <div className="grid lg:grid-cols-2">

            {/* Left Image */}

            <div className="relative h-[320px] overflow-hidden lg:h-full">

              <Image
                src={blog?.coverImage || ""}
                alt={blog?.title || ""}
                height={900}
                width={900}
                priority
                className="object-cover transition duration-700 hover:scale-105"
              />

            </div>

            {/* Right Content */}

            <div className="flex flex-col justify-center py-3 pl-6">

              {/* Badge */}

              <div className="mb-5 flex flex-wrap items-center gap-3 ">

                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
                  Featured
                </span>

                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                  {blog.category.name}
                </span>

              </div>

              {/* Title */}

              <h2 className="text-3xl font-bold leading-tight text-slate-900 transition duration-300 group-hover:text-blue-600 ">
                {blog?.title}
              </h2>

              {/* Excerpt */}

              <p className="mt-6 text-lg leading-8 text-slate-600">
                {blog.excerpt}
              </p>

              {/* Meta */}

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-500">

                <div className="flex items-center gap-2">

                  <CalendarDays
                    size={18}
                    className="text-blue-600"
                  />

                  <span>{blog.publishedDate}</span>

                </div>

                <div className="flex items-center gap-2">

                  <Clock
                    size={18}
                    className="text-blue-600"
                  />

                  <span>{blog.readTime}</span>

                </div>

                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      src={blog.author.avatar}
                      alt={blog.author.name}
                      width={40}
                      height={40}
                      className="h-full w-full object-cover"
                    />
                  </div>


                  <div>

                    <p className="font-semibold text-slate-900">
                      {blog.author.name}
                    </p>

                    <p className="text-xs">
                      {blog.author.designation}
                    </p>

                  </div>

                </div>

              </div>

              {/* Button */}

              {/* <div className="mt-10">

                <Link
                  href={`/blog/${blog.slug}`}
                  className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-slate-900"
                >
                  Read Full Article

                  <ArrowRight
                    size={18}
                    className="transition duration-300 group-hover:translate-x-1"
                  />

                </Link>

              </div> */}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}