import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { homeServiceData } from "@/data/service/service.dummy";
import { BannerContent } from "@/types/banner/banner";

interface Props {
  data: BannerContent;
}

export default function OurServices() {
  return (
    <section className="bg-slate-50 px-8 lg:px-20 py-8 lg:py-15">
      <div className="">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {homeServiceData.badge}
          </span>

          <h2 className="mt-5 flex items-center gap-2 text-center justify-center text-4xl font-bold text-slate-900">
            {homeServiceData.heading} <span className="block text-blue-600"> {homeServiceData.highlight} </span>
          </h2>

        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {homeServiceData.services.map((service) => (
            <div
              key={service.id}
              className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-2xl"
            >
              <div className="flex h-40 justify-center">

                <Image
                  src={service.image}
                  alt={service.title}
                  width={300}
                  height={40}
                  className="  transition duration-300 group-hover:scale-110"
                />

              </div>

              <h3 className="mt-8 text-center text-2xl font-bold text-blue-600">
                {service.title}
              </h3>

              <p className="mt-4 text-center leading-7 text-slate-600">
                {service.description}
              </p>

              <Link
                href={service.href}
                className="mt-8 flex items-center justify-center gap-2 font-semibold text-blue-600 transition group-hover:text-blue-700"
              >
                Learn More
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}