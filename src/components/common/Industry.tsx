"use client";

import Image from "next/image";
import Link from "next/link";

import { industriesData } from "@/data/industry.dummy";

export default function Industries() {
  return (
    <section className="bg-slate-50 px-10 lg:px-20 py-8 lg:py-15">
      <div className="">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {industriesData.badge}
          </span>

          <h2 className="mt-5 text-xl font-bold text-slate-900 lg:text-2xl">
            {industriesData.heading}

            <span className="block text-blue-600 lg:text-4xl">
              {industriesData.highlight}
            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            {industriesData.description}
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {industriesData.industries.map((industry) => (

            <div
              key={industry.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="p-6 text-center">

                <h3 className="text-2xl font-bold text-blue-600">
                  {industry.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {industry.description}
                </p>

              </div>

            </div>

          ))}

        </div>
      </div>
    </section>
  );
}