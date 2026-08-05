"use client";

import { useState } from "react";
import { CareerSection, Job } from "@/types/career/career.type";
import JobCard from "./JobCard";
import ApplyJobModal from "./ApplyJobModal";

interface CareerJobsProps {
  data: CareerSection;
}

export default function CareerJobs({
  data,
}: CareerJobsProps) {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  return (
    <>
      <section className="bg-slate-50 py-24">

        <div className="mx-auto max-w-7xl px-6">

          {/* Heading */}

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              {data.badge}
            </span>

            <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">
              {data.heading}
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {data.description}
            </p>

          </div>

          {/* Job Cards */}

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {data.jobs.map((job) => (

              <JobCard
                key={job.id}
                job={job}
                onApply={() => setSelectedJob(job)}
              />

            ))}

          </div>

        </div>

      </section>

      {/* Apply Modal */}

      <ApplyJobModal
        job={selectedJob}
        open={!!selectedJob}
        onClose={() => setSelectedJob(null)}
      />

    </>
  );
}