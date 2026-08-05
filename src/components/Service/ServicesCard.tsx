"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Service } from "@/types/service/service.type";

interface Props {
  service: Service;
}

export default function ServiceCard({ service }: Props) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-xl"
    >
      <div className="relative h-56 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-7">

        <h3 className="text-2xl font-bold text-slate-900 transition group-hover:text-blue-600">
          {service.title}
        </h3>

        <p className="mt-4 leading-7 text-slate-600">
          {service.description}
        </p>

        <div className="mt-8 flex items-center font-semibold text-blue-600">
          Learn More

          <ArrowRight
            size={18}
            className="ml-2 transition group-hover:translate-x-2"
          />
        </div>

      </div>
    </Link>
  );
}