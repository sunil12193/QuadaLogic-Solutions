import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { BannerData } from "@/data/banner/banner.dummy";
import { BannerContent } from "@/types/banner/banner";

interface Props {
  data: BannerContent;
}

export default function HomeBanner({ data }: Props) {
  return (
    <section className="relative overflow-hidden px-10 lg:px-20 py-10 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
      {/* Background Blur */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative flex items-center gap-16 lg:grid-cols-2">

        <div className="">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            {data?.badge}
          </span>

          <h1 className="mt-6 text-5xl font-extrabold text-white lg:text-7xl">
            {data?.title}

            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {data?.highlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            {data?.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            {data?.buttons.map((button) => (
              <Link
                key={button.id}
                href={button.href}
                className={
                  button.variant === "primary"
                    ? "flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700"
                    : "rounded-xl border border-white/20 px-8 py-4 font-semibold text-white hover:bg-white hover:text-slate-900"
                }
              >
                {button.label}

                {button.variant === "primary" && (
                  <ArrowRight size={18} />
                )}
              </Link>
            ))}

          </div>

          <div className="mt-10 flex flex-wrap gap-6">

            {data?.features.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-2 text-slate-300"
              >
                <CheckCircle
                  className="text-green-400"
                  size={18}
                />
                {feature.title}
              </div>
            ))}

          </div>

        </div>

        <div className="hidden justify-center lg:flex">

          <Image
            src={data?.image}
            alt="Hero"
            width={650}
            height={650}
            priority
            className="mix-blend-lighten"
          />

        </div>

      </div>
    </section>
  );
}