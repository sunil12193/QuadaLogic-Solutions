import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Code2,
  Rocket,
} from "lucide-react";

import { servicesData } from "@/data/service/service.dummy";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServiceDetailsPage({
  params,
}: Props) {
  const { slug } = await params;

  const service = servicesData.services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    notFound();
  }

  return (
    <main>

      {/* Hero */}

      <section className="bg-slate-900 py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">

          <div>

            <span className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
              Our Services
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-white">

              {service.title}

            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">

              {service.description}

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/contact"
                className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                Get Free Consultation
              </Link>

              <Link
                href="/services"
                className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-900"
              >
                All Services
              </Link>

            </div>

          </div>

          <div>

            <Image
              src={service.image}
              alt={service.title}
              width={650}
              height={550}
              className="rounded-3xl object-cover"
            />

          </div>

        </div>

      </section>

      {/* Overview */}

      <section className="py-24">

        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

          <div>

            <h2 className="text-4xl font-bold text-slate-900">

              Why Choose Our {service.title}?

            </h2>

            <p className="mt-6 leading-8 text-slate-600">

              We combine innovation, modern technologies, and business-focused
              strategies to deliver scalable digital solutions. Every project
              is built with performance, security, and long-term growth in
              mind.

            </p>

            <div className="mt-10 space-y-5">

              {[
                "Modern Technology Stack",
                "Scalable Architecture",
                "SEO Optimized",
                "Responsive Design",
                "High Performance",
                "Secure Development",
              ].map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-4"
                >

                  <CheckCircle2
                    size={22}
                    className="text-blue-600"
                  />

                  <span className="text-lg text-slate-700">

                    {feature}

                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Stats */}

          <div className="grid gap-6 sm:grid-cols-2">

            <div className="rounded-3xl bg-blue-50 p-8">

              <Code2
                size={40}
                className="text-blue-600"
              />

              <h3 className="mt-6 text-4xl font-bold">
                100+
              </h3>

              <p className="mt-2 text-slate-600">
                Projects Delivered
              </p>

            </div>

            <div className="rounded-3xl bg-slate-100 p-8">

              <Rocket
                size={40}
                className="text-blue-600"
              />

              <h3 className="mt-6 text-4xl font-bold">
                98%
              </h3>

              <p className="mt-2 text-slate-600">
                Client Satisfaction
              </p>

            </div>

            <div className="rounded-3xl bg-slate-100 p-8">

              <Clock3
                size={40}
                className="text-blue-600"
              />

              <h3 className="mt-6 text-4xl font-bold">
                24/7
              </h3>

              <p className="mt-2 text-slate-600">
                Technical Support
              </p>

            </div>

            <div className="rounded-3xl bg-blue-50 p-8">

              <CheckCircle2
                size={40}
                className="text-blue-600"
              />

              <h3 className="mt-6 text-4xl font-bold">
                5+
              </h3>

              <p className="mt-2 text-slate-600">
                Years Experience
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Process */}

      <section className="bg-slate-50 py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-16 text-center">

            <h2 className="text-4xl font-bold">

              Our Development Process

            </h2>

            <p className="mt-5 text-lg text-slate-600">

              A proven workflow that ensures quality delivery.

            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            {[
              {
                step: "01",
                title: "Requirement Analysis",
              },
              {
                step: "02",
                title: "UI / UX Design",
              },
              {
                step: "03",
                title: "Development",
              },
              {
                step: "04",
                title: "Testing & Launch",
              },
            ].map((item) => (

              <div
                key={item.step}
                className="rounded-3xl bg-white p-8 shadow-sm"
              >

                <div className="text-5xl font-bold text-blue-100">

                  {item.step}

                </div>

                <h3 className="mt-6 text-2xl font-bold">

                  {item.title}

                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24">

        <div className="mx-auto max-w-5xl rounded-[40px] bg-blue-600 px-8 py-16 text-center text-white">

          <h2 className="text-4xl font-bold">

            Ready to Start Your Project?

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8">

            Partner with QuadLogic Solutions and build modern, scalable,
            and future-ready digital products.

          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-slate-100"
          >

            Contact Us

            <ArrowRight size={18} />

          </Link>

        </div>

      </section>

    </main>
  );
}