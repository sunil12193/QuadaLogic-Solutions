"use client";

import {
  Users,
  Settings2,
  Headset,
  ShieldCheck,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

import { whyChooseData } from "@/data/whyChoose.dummy";

const icons = {
  Users,
  Settings2,
  Headset,
  ShieldCheck,
  TrendingUp,
  Lightbulb,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 px-10 lg:px-20 py-8 lg:py-15">
      <div className="mx-auto max-w-7xl ">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {whyChooseData.badge}
          </span>

          <h2 className="mt-5 text-xl font-bold text-slate-900 lg:text-2xl">
            {whyChooseData.heading}
            <span className="block lg:text-4xl text-blue-600">
              {whyChooseData.highlight}
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8  text-slate-600">
            {whyChooseData.description}
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {whyChooseData.items.map((item) => {

            const Icon =
              icons[item.icon as keyof typeof icons];

            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-xl"
              >

                {/* Icon */}

                <div className="flex gap-2">

                  <Icon
                    size={30}
                    className="text-blue-600"
                  />


                {/* Title */}

                <h3 className="mb-4 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                </div>

                {/* Description */}

                <p className="leading-7 text-slate-600">
                  {item.description}
                </p>

                {/* Bottom Gradient */}

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-cyan-400 to-blue-600 transition-all duration-500 group-hover:w-full" />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}