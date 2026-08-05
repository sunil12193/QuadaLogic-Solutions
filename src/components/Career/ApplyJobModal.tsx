"use client";

import { useEffect, useState } from "react";
import { X, UploadCloud } from "lucide-react";

import { Job } from "@/types/career/career.type";

interface ApplyJobModalProps {
  open: boolean;
  job: Job | null;
  onClose: () => void;
}

export default function ApplyJobModal({
  open,
  job,
  onClose,
}: ApplyJobModalProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    currentCompany: "",
    currentCTC: "",
    expectedCTC: "",
    noticePeriod: "",
    linkedin: "",
    portfolio: "",
    coverLetter: "",
    resume: null as File | null,
  });

  useEffect(() => {
    if (!open) {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        experience: "",
        currentCompany: "",
        currentCTC: "",
        expectedCTC: "",
        noticePeriod: "",
        linkedin: "",
        portfolio: "",
        coverLetter: "",
        resume: null,
      });
    }
  }, [open]);

  if (!open || !job) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResume = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setFormData((prev) => ({
        ...prev,
        resume: file,
      }));
    }
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);

    // Backend API Call

    /*
      const body = new FormData();

      body.append("jobId", job.id.toString());
      body.append("fullName", formData.fullName);
      body.append("email", formData.email);
      ...

      if(formData.resume){
         body.append("resume", formData.resume);
      }

      await applyJob(body);
    */

    console.log({
      jobId: job.id,
      ...formData,
    });

    setLoading(false);

    onClose();
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-5">

      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

        {/* Header */}

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-8 py-6">

          <div>

            <h2 className="text-3xl font-bold text-slate-900">
              Apply for {job.title}
            </h2>

            <p className="mt-2 text-slate-500">
              Complete the application form below.
            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-slate-100"
          >
            <X size={24} />
          </button>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-8"
        >

          <div className="grid gap-6 md:grid-cols-2">

            <Input
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />

            <Input
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />

            <Input
              label="Current Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
            />

            <Input
              label="Experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            />

            <Input
              label="Current Company"
              name="currentCompany"
              value={formData.currentCompany}
              onChange={handleChange}
            />

            <Input
              label="Current CTC"
              name="currentCTC"
              value={formData.currentCTC}
              onChange={handleChange}
            />

            <Input
              label="Expected CTC"
              name="expectedCTC"
              value={formData.expectedCTC}
              onChange={handleChange}
            />

            <Input
              label="Notice Period"
              name="noticePeriod"
              value={formData.noticePeriod}
              onChange={handleChange}
            />

            <Input
              label="LinkedIn Profile"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleChange}
            />

            <div className="md:col-span-2">

              <Input
                label="Portfolio / GitHub"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
              />

            </div>

          </div>

          {/* Resume */}

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Resume
            </label>

            <label className="flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 p-8 transition hover:border-blue-600">

              <div className="text-center">

                <UploadCloud
                  className="mx-auto mb-3 text-blue-600"
                  size={36}
                />

                <p className="font-medium">
                  Click to upload Resume
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  PDF, DOC, DOCX
                </p>

                {formData.resume && (
                  <p className="mt-3 text-blue-600">
                    {formData.resume.name}
                  </p>
                )}

              </div>

              <input
                type="file"
                hidden
                accept=".pdf,.doc,.docx"
                onChange={handleResume}
              />

            </label>

          </div>

          {/* Cover Letter */}

          <div>

            <label className="mb-2 block font-semibold text-slate-700">
              Cover Letter
            </label>

            <textarea
              rows={6}
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              placeholder="Tell us why you're the perfect fit..."
              className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600"
            />

          </div>

          {/* Footer */}

          <div className="flex justify-end gap-4 border-t border-slate-200 pt-6">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-slate-900"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

interface InputProps {
  label: string;
  name: string;
  value: string;
  type?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

function Input({
  label,
  ...props
}: InputProps) {
  return (
    <div>

      <label className="mb-2 block font-semibold text-slate-700">
        {label}
      </label>

      <input
        {...props}
        className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-600"
      />

    </div>
  );
}