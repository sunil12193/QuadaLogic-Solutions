"use client";

import { useState } from "react";

// import CommonBanner from "@/components/common/CommonBanner";
import JobCard from "@/components/Career/JobCard";
import ApplyJobModal from "@/components/Career/ApplyJobModal";

import { careerData } from "@/data/career/career.dummy";
import { heroCareer, pageBannerData } from "@/data/banner/commonBanner.dummy";

import { Job } from "@/types/career/career.type";
import Hero from "@/components/Banner/Hero";

export default function CareerPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const [openModal, setOpenModal] = useState(false);

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setOpenModal(true);
  };

  const handleClose = () => {
    setOpenModal(false);
    setSelectedJob(null);
  };

  return (
    <>
      {/* Banner */}

      <Hero data={heroCareer} />

      {/* Hero */}

      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            {careerData.badge}
          </span>

          <h1 className="mt-6 text-4xl font-bold text-slate-900 lg:text-6xl">
            {careerData.heading}
            <span className="block text-blue-600">
              {careerData.highlight}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {careerData.description}
          </p>

        </div>

      </section>

      {/* Jobs */}

      <section className="py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-12">

            <h2 className="text-4xl font-bold text-slate-900">
              Current Openings
            </h2>

            <p className="mt-3 text-slate-600">
              Explore exciting career opportunities and become part of our growing team.
            </p>

          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {careerData.jobs.map((job) => (
              <JobCard
                key={job?.id}
                job={job}
                onApply={() => handleApply(job)}
              />
            ))}

          </div>

        </div>

      </section>

      {/* Why Join Us */}

      <section className="bg-slate-900 py-20 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-12 text-center">

            <h2 className="text-4xl font-bold">
              Why Join QuadLogic Solutions?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              We believe in innovation, continuous learning, teamwork, and building products that create real business value.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {careerData.benefits.map((benefit) => (

              <div
                key={benefit.id}
                className="rounded-3xl border border-slate-700 bg-slate-800 p-8 transition hover:border-blue-500 hover:bg-slate-700"
              >

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-2xl">
                  {benefit.icon}
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {benefit.title}
                </h3>

                <p className="text-slate-300">
                  {benefit.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Apply Modal */}

      <ApplyJobModal
        open={openModal}
        job={selectedJob}
        onClose={handleClose}
      />
    </>
  );
}