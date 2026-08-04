import Image from "next/image";
import Link from "next/link";

import { clientData } from "@/data/client.dummy";

export default function Clients() {
  return (
    <section className="bg-slate-50 lg:px-10 py-10 md:py-24">
      <div className=" px-6">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {clientData.badge}
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">

            {clientData.heading}

            <span className="block text-blue-600">
              {clientData.highlight}
            </span>

          </h2>

          <p className="mt-6 text-lg text-slate-600">
            {clientData.description}
          </p>

        </div>

        {/* Clients */}

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">

          {clientData.clients.map((client) => (

            <Link
              key={client.id}
              href={client.website || "#"}
              target="_blank"
              className="group flex h-36 items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
            >

              <Image
                src={client.logo}
                alt={client.name}
                width={150}
                height={80}
                className="max-h-16 w-auto object-contain transition duration-300 group-hover:scale-110"
              />

            </Link>

          ))}

        </div>

        {/* Button */}

        <div className="mt-16 text-center">

          <Link
            href={clientData.buttonLink}
            className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            {clientData.buttonText}
          </Link>

        </div>

      </div>
    </section>
  );
}