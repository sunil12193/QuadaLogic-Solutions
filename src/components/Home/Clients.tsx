import Image from "next/image";
import Link from "next/link";
import { ClientSection } from "@/types/client.type";

interface Props {
  data: ClientSection;
}

interface CardWrapperProps {
  href?: string;
  children: React.ReactNode;
  className: string;
}


export default function Clients({ data }: Props) {
  return (
    <section className="bg-slate-50 px-8 lg:px-20 py-8 lg:py-15">
      <div className=" ">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {data?.badge || ""}
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">

            {data?.heading || ""}

            <span className="block text-blue-600">
              {data?.highlight || ""}
            </span>

          </h2>

          <p className="mt-6 text-lg text-slate-600">
            {data?.description || ""}
          </p>

        </div>

        {/* Clients */}

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">

          {data?.clients?.map((item?) => (

            <CardWrapper
              href={item?.website}
              className="group flex h-36 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
            >
              <Image
                src={item?.logo || ""}
                alt={item?.name || ""}
                width={150}
                height={80}
                className="max-h-16 w-auto object-contain transition duration-300 group-hover:scale-110"
              />

              <h3 className="text-lg font-semibold text-blue-600">
                {item?.name || ""}
              </h3>
            </CardWrapper>

          ))}

        </div>

        {/* Button */}

        {data?.buttonText && data?.buttonLink && (
          <div className="mt-16 text-center">
            <Link
              href={data.buttonLink}
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              {data.buttonText}
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}

function CardWrapper({
  href,
  children,
  className,
}: CardWrapperProps) {
  if (!href) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </Link>
  );
}