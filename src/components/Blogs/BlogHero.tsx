import Image from "next/image";

interface BlogHeroProps {
  data: {
    badge?: string;
    heading: string;
    description?: string;
    image?: string;
  };
}

export default function BlogHero({ data }: BlogHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 py-24">

      {/* Background Blur */}

      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">

        {/* Left */}

        <div>

          {data.badge && (
            <span className="inline-flex rounded-full bg-blue-600/20 px-4 py-2 text-sm font-semibold text-blue-300">
              {data.badge}
            </span>
          )}

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white lg:text-6xl">
            {data.heading}
          </h1>

          {data.description && (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {data.description}
            </p>
          )}

        </div>

        {/* Right */}

        {data.image && (
          <div className="relative hidden lg:block">

            <div className="absolute -left-10 top-10 h-60 w-60 rounded-full bg-blue-500/20 blur-3xl" />

            <Image
              src={data.image}
              alt={data.heading}
              width={650}
              height={500}
              priority
              className="relative rounded-3xl object-cover shadow-2xl"
            />

          </div>
        )}

      </div>
    </section>
  );
}