"use client";

import {
  BriefcaseBusiness,
  MapPin,
  Clock3,
  IndianRupee,
  ArrowRight,
} from "lucide-react";
import { Job } from "@/types/career/career.type";

interface JobCardProps {
  job: Job;
  onApply: () => void;
}

export default function JobCard({
  job,
  onApply,
}: JobCardProps) {
  return (
    <div className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl">

      {/* Hiring Badge */}

      <div className="mb-5 flex items-center justify-between">

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          {job.isHiring ? "Now Hiring" : "Closed"}
        </span>

        <BriefcaseBusiness
          size={24}
          className="text-blue-600"
        />

      </div>

      {/* Title */}

      <h3 className="text-2xl font-bold text-slate-900">
        {job.title}
      </h3>

      {/* Description */}

      <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
        {job.description}
      </p>

      {/* Job Info */}

      <div className="mt-8 space-y-4">

        <div className="flex items-center gap-3">

          <MapPin
            size={18}
            className="text-blue-600"
          />

          <span className="text-sm text-slate-700">
            {job.location}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <BriefcaseBusiness
            size={18}
            className="text-blue-600"
          />

          <span className="text-sm text-slate-700">
            {job.employmentType}
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Clock3
            size={18}
            className="text-blue-600"
          />

          <span className="text-sm text-slate-700">
            {job.experience}
          </span>

        </div>

        {job.salary && (
          <div className="flex items-center gap-3">

            <IndianRupee
              size={18}
              className="text-blue-600"
            />

            <span className="text-sm text-slate-700">
              {job.salary}
            </span>

          </div>
        )}

      </div>

      {/* Skills */}

      <div className="mt-8 flex flex-wrap gap-2">

        {job.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
          >
            {skill}
          </span>
        ))}

      </div>

      {/* Button */}

      <div className="mt-auto pt-8">

        <button
          onClick={onApply}
          disabled={!job.isHiring}
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition-all duration-300 ${
            job.isHiring
              ? "bg-blue-600 text-white hover:bg-slate-900"
              : "cursor-not-allowed bg-slate-200 text-slate-500"
          }`}
        >
          {job.isHiring ? "Apply Now" : "Position Closed"}

          {job.isHiring && (
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          )}

        </button>

      </div>

    </div>
  );
}