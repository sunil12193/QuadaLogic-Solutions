"use client";

import {
  Zap,
  Users,
  ShieldCheck,
  Headphones,
} from "lucide-react";

import {
  WhyContactData,
} from "@/types/contact/contact.type";

interface Props {
  data: WhyContactData;
}

export default function WhyContact({
  data,
}: Props) {
  const renderIcon = (icon: string) => {
    switch (icon) {
      case "zap":
        return <Zap size={30} />;

      case "users":
        return <Users size={30} />;

      case "shield":
        return <ShieldCheck size={30} />;

      case "headphones":
        return <Headphones size={30} />;

      default:
        return <Zap size={30} />;
    }
  };

  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">

            {data.badge}

          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 lg:text-5xl">

            {data.heading}

            <span className="block text-blue-600">

              {data.highlight}

            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            {data.description}

          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {data.items.map((item) => (

            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-3 hover:border-blue-600 hover:shadow-2xl"
            >

              {/* Background Circle */}

              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-50 transition duration-500 group-hover:scale-150" />

              {/* Icon */}

              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">

                {renderIcon(item.icon)}

              </div>

              {/* Stat */}

              <div className="relative z-10 mt-6">

                <h3 className="text-4xl font-extrabold text-blue-600">

                  {item.stat}

                </h3>

              </div>

              {/* Title */}

              <h4 className="relative z-10 mt-6 text-2xl font-bold text-slate-900">

                {item.title}

              </h4>

              {/* Description */}

              <p className="relative z-10 mt-4 leading-8 text-slate-600">

                {item.description}

              </p>

              {/* Bottom Line */}

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}