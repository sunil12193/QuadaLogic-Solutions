"use client";

import Image from "next/image";
import { Blog } from "@/types/blog/blog.type";

interface BlogContentProps {
    blog: Blog;
}

export default function BlogContent({
    blog,
}: BlogContentProps) {
    return (
        <article className="overflow-hidden px-8 lg:mx-20 my-10 rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Featured Image */}

            <div className="relative h-[420px] w-full">

                <Image
                    src={blog.thumbnail}
                    alt={blog.title}
                    fill
                    priority
                    className="object-cover"
                />

            </div>

            {/* Content */}

            <div className="p-8 lg:p-12">

                {/* Title */}

                <h1 className="text-4xl font-bold leading-tight text-slate-900 lg:text-5xl">
                    {blog.title}
                </h1>

                {/* Intro */}

                {blog?.content?.introduction && (
                    <p className="mt-8 text-lg leading-9 text-slate-700">
                        {blog.content.introduction}
                    </p>
                )}

                {/* Sections */}

                <div className="mt-12 space-y-12">

                    {blog.content?.sections?.map((section) => (

                        <section key={section.id}>

                            {/* Heading */}

                            {section.heading && (

                                <h2 className="mb-6 text-3xl font-bold text-slate-900">

                                    {section.heading}

                                </h2>

                            )}

                            {/* Paragraphs */}

                            {section.paragraphs?.map((paragraph, index) => (

                                <p
                                    key={index}
                                    className="mb-6 leading-9 text-slate-700"
                                >
                                    {paragraph}
                                </p>

                            ))}

                            {/* Image */}

                            {section.image && (

                                <div className="my-10 overflow-hidden rounded-2xl">

                                    <Image
                                        src={section.image}
                                        alt={section.heading}
                                        width={1200}
                                        height={700}
                                        className="w-full object-cover"
                                    />

                                </div>

                            )}

                            {/* Quote */}

                            {section.quote && (

                                <blockquote className="my-8 rounded-r-2xl border-l-4 border-blue-600 bg-blue-50 p-6 italic leading-8 text-slate-700">

                                    "{section.quote}"

                                </blockquote>

                            )}

                            {/* Bullet List */}

                            {section.list && section.list.length > 0 && (

                                <ul className="my-8 list-disc space-y-3 pl-6 text-slate-700">

                                    {section.list.map((item, index) => (

                                        <li key={index}>

                                            {item}

                                        </li>

                                    ))}

                                </ul>

                            )}

                            {/* Code */}

                            {section.code && (

                                <pre className="overflow-x-auto rounded-2xl bg-slate-900 p-6 text-sm text-slate-100">

                                    <code>

                                        {section.code}

                                    </code>

                                </pre>

                            )}

                        </section>

                    ))}

                </div>

            </div>

        </article>
    );
}