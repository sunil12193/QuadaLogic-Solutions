"use client";

import Image from "next/image";
import Link from "next/link";

import { ChevronRight } from "lucide-react";

import { PageBannerProps } from "@/types/banner/commonBanner.type";

interface Props {
    data: PageBannerProps;
}

export default function CommonBanner({
    data,
}: Props) {
    return (
        <section className="relative h-[280px] overflow-hidden">

            {/* Background Image */}

            <Image
                src={data.image}
                alt={data.title}
                fill
                priority
                className="object-cover"
            />

            {/* Overlay */}

            <div className="absolute inset-0 bg-slate-950/70" />

            {/* Content */}

            <div className="relative z-10 flex h-full flex-col px-10 lg:px-20 justify-center">

                <h1 className="text-4xl font-bold text-white">
                    {data.title}
                </h1>

                {data.subtitle && (
                    <p className="mt-4 max-w-2xl text-lg text-slate-200">
                        {data.subtitle}
                    </p>
                )}

                {/* Breadcrumb */}

                <div className="mt-8 flex flex-wrap  gap-2 text-sm">

                    {data.breadcrumbs.map((item, index) => (

                        <div
                            key={index}
                            className="flex gap-2"
                        >

                            {item.href ? (
                                <Link
                                    href={item.href}
                                    className="text-slate-300 transition hover:text-cyan-400"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span className="font-semibold text-cyan-400">
                                    {item.label}
                                </span>
                            )}

                            {index !== data.breadcrumbs.length - 1 && (
                                <ChevronRight
                                    size={16}
                                    className="text-slate-400"
                                />
                            )}

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}