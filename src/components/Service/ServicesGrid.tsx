"use client";

import ServiceCard from "./ServicesCard";

import { ServicesPageData } from "@/types/service/service.type";

interface Props {
  data: ServicesPageData;
}

export default function ServicesGrid({
  data,
}: Props) {
  return (
    <section className="py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {data.badge}
          </span>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">

            {data.heading}

            <span className="block text-blue-600">

              {data.highlight}

            </span>

          </h2>

          <p className="mt-6 text-lg text-slate-600">

            {data.description}

          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {data.services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      </div>

    </section>
  );
}