import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { demandData } from "@/data/demand.dummy";
import { BannerContent } from "@/types/banner/banner";

interface Props {
  data: BannerContent;
}

export default function TopDemands() {
  return (
    <section className="bg-white px-8 lg:px-20 py-8 lg:py-15">
      <div className="">

        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {demandData.badge}
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">
            {demandData.heading}
            <span className="block text-blue-600">
              {demandData.highlight}
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            {demandData.description}
          </p>

        </div>

        {/* Cards */}
        <div className="grid gap-8 lg:grid-cols-3">

          {demandData.cards.map((card) => (
            <div
              key={card.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="overflow-hidden">

                <Image
                  src={card.image}
                  alt={card.title}
                  width={500}
                  height={300}
                  className="w-full object-cover transition duration-500 group-hover:scale-105"
                />

              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold text-slate-900">
                  {card.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
                >
                  Learn More
                  <ArrowRight size={18} />
                </Link>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}