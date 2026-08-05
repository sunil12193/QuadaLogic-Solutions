"use client";

import Image from "next/image";
import { Star } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import { testimonialData } from "@/data/testimonial.dummy";
import { BannerContent } from "@/types/banner/banner";

interface Props {
  data: BannerContent;
}

export default function Testimonials() {
  return (
    <section className="bg-slate-50 px-8 lg:px-20 py-8 lg:py-15">
      <div className="">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {testimonialData.badge}
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">
            {testimonialData.heading}
            <span className="block text-blue-600">
              {testimonialData.highlight}
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            {testimonialData.description}
          </p>

        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
          className="testimonial-swiper !pb-16"
        >
          {testimonialData.testimonials.map((item) => (
            <SwiperSlide key={item.id}>

              <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                {/* Rating */}

                <div className="mb-6 flex">

                  {Array.from({ length: 5 }).map((_, index) => (

                    <Star
                      key={index}
                      size={18}
                      className={
                        index < item.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-300"
                      }
                    />

                  ))}

                </div>

                {/* Review */}

                <p className="mb-8 min-h-[170px] leading-8 text-slate-600">
                  "{item.review}"
                </p>

                {/* Client */}

                <div className="flex items-center gap-4">
                  {/* <div className="h-15 w-15 overflow-hidden rounded-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={60}
                      height={60}
                      className="h-full w-full object-cover"
                    />
                  </div> */}


                  <div>

                    <h4 className="font-bold text-slate-900">
                      {item.name}
                    </h4>

                    <p className="text-sm text-slate-500">
                      {item.designation}
                    </p>

                    <p className="text-sm font-medium text-blue-600">
                      {item.company}
                    </p>

                  </div>

                </div>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}