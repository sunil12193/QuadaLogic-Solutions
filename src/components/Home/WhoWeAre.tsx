import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { aboutData } from "@/data/about/about.dummy";

export default function WhoWeAre() {
  return (
    <section className="bg-white px-10 py-24">
      <div className=" grid items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left Image */}
        <div className="relative">

          <Image
            src={aboutData.image}
            alt="About QuadLogic"
            width={650}
            height={650}
            className="rounded-3xl object-cover shadow-2xl"
          />

          <div className="absolute -bottom-8 left-8 rounded-2xl bg-blue-600 px-8 py-5 text-white shadow-xl">
            <h3 className="text-3xl font-bold">5+</h3>
            <p className="text-sm">{aboutData.experience}</p>
          </div>

        </div>

        {/* Right Content */}
        <div>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {aboutData.badge}
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 lg:text-5xl">

            {aboutData.heading}

            <span className="block text-blue-600">
              {aboutData.highlight}
            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            {aboutData.description}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">

            {aboutData.features.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-3"
              >
                <CheckCircle className="text-green-500" size={20} />

                <span className="font-medium text-slate-700">
                  {feature.title}
                </span>
              </div>
            ))}

          </div>

          <Link
            href={aboutData.button.href}
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            {aboutData.button.label}

            <ArrowRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
}