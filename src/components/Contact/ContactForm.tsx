"use client";

import { useState } from "react";
import {
    Send,
    UploadCloud,
    User,
    Mail,
    Phone,
    Building2,
    Briefcase,
    IndianRupee,
    CalendarDays,
} from "lucide-react";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        budget: "",
        timeline: "",
        message: "",
        file: null as File | null,
    });

    const services = [
        "Website Development",
        "Mobile App Development",
        "Custom Software Development",
        "UI/UX Design",
        "Cloud Solutions",
        "AI Development",
        "Digital Marketing",
        "SEO Services",
        "Other",
    ];

    const budgets = [
        "Below ₹50,000",
        "₹50,000 - ₹2 Lakhs",
        "₹2 Lakhs - ₹5 Lakhs",
        "₹5 Lakhs+",
        "Let's Discuss",
    ];

    const timelines = [
        "Immediately",
        "Within 1 Month",
        "2 - 3 Months",
        "Flexible",
    ];

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFile = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setFormData((prev) => ({
            ...prev,
            file,
        }));
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        setLoading(true);

        /*
          Backend API Example
    
          const body = new FormData();
    
          Object.entries(formData).forEach(([key, value]) => {
            if (value) body.append(key, value as any);
          });
    
          await axios.post("/contact", body);
        */

        console.log(formData);

        setLoading(false);
    };

    return (
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10">

            <div className="mb-10">

                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
                    Contact Form
                </span>

                <h2 className="mt-5 text-4xl font-bold text-slate-900">
                    Let's Discuss Your Project
                </h2>

                <p className="mt-4 text-slate-600">
                    Fill in your project details and our experts will contact you within
                    24 hours.
                </p>

            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-8"
            >

                <div className="grid gap-6 md:grid-cols-2">

                    {/* Name */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Full Name *
                        </label>

                        <div className="relative">

                            <User
                                className="absolute left-4 top-4 text-slate-400"
                                size={18}
                            />

                            <input
                                type="text"
                                name="fullName"
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="John Smith"
                                className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
                            />

                        </div>

                    </div>

                    {/* Email */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Business Email *
                        </label>

                        <div className="relative">

                            <Mail
                                className="absolute left-4 top-4 text-slate-400"
                                size={18}
                            />

                            <input
                                type="email"
                                required
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@company.com"
                                className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
                            />

                        </div>

                    </div>

                    {/* Phone */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Phone Number *
                        </label>

                        <div className="relative">

                            <Phone
                                className="absolute left-4 top-4 text-slate-400"
                                size={18}
                            />

                            <input
                                type="text"
                                required
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 9876543210"
                                className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
                            />

                        </div>

                    </div>

                    {/* Company */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Company Name
                        </label>

                        <div className="relative">

                            <Building2
                                className="absolute left-4 top-4 text-slate-400"
                                size={18}
                            />

                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="ABC Pvt Ltd"
                                className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
                            />

                        </div>

                    </div>

                    {/* Service */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Service Required
                        </label>

                        <div className="relative">

                            <Briefcase
                                className="absolute left-4 top-4 text-slate-400"
                                size={18}
                            />

                            <select
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
                            >
                                <option value="">Select Service</option>

                                {services.map((service) => (
                                    <option
                                        key={service}
                                        value={service}
                                    >
                                        {service}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </div>

                    {/* Budget */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Estimated Budget
                        </label>

                        <div className="relative">

                            <IndianRupee
                                className="absolute left-4 top-4 text-slate-400"
                                size={18}
                            />

                            <select
                                name="budget"
                                value={formData.budget}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
                            >
                                <option value="">
                                    Select Budget
                                </option>

                                {budgets.map((budget) => (
                                    <option
                                        key={budget}
                                        value={budget}
                                    >
                                        {budget}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </div>

                    {/* Timeline */}

                    <div className="md:col-span-2">

                        <label className="mb-2 block font-semibold">
                            Project Timeline
                        </label>

                        <div className="relative">

                            <CalendarDays
                                className="absolute left-4 top-4 text-slate-400"
                                size={18}
                            />

                            <select
                                name="timeline"
                                value={formData.timeline}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
                            >
                                <option value="">
                                    Select Timeline
                                </option>

                                {timelines.map((timeline) => (
                                    <option
                                        key={timeline}
                                        value={timeline}
                                    >
                                        {timeline}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </div>

                    {/* Project Details */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Tell us about your project *
                        </label>

                        <textarea
                            required
                            rows={6}
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Describe your project requirements, goals, preferred technologies, target audience, or any additional details..."
                            className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600"
                        />

                    </div>

                    {/* File Upload */}

                    <div>

                        <label className="mb-2 block font-semibold">
                            Upload Requirement Document
                        </label>

                        <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 transition hover:border-blue-600 hover:bg-blue-50">

                            <UploadCloud
                                size={42}
                                className="mb-4 text-blue-600 transition group-hover:scale-110"
                            />

                            <h4 className="font-semibold text-slate-900">
                                Click to Upload File
                            </h4>

                            <p className="mt-2 text-center text-sm text-slate-500">
                                PDF, DOC, DOCX, PPT, PPTX
                                <br />
                                Maximum size: 10 MB
                            </p>

                            {formData.file && (
                                <div className="mt-5 rounded-full bg-green-100 px-5 py-2 text-sm font-medium text-green-700">

                                    {formData.file.name}

                                </div>
                            )}

                            <input
                                hidden
                                type="file"
                                accept=".pdf,.doc,.docx,.ppt,.pptx"
                                onChange={handleFile}
                            />

                        </label>

                    </div>

                    {/* Privacy */}

                    <div className="rounded-2xl bg-blue-50 p-5">

                        <p className="text-sm leading-7 text-slate-600">

                            By submitting this form, you agree to our Privacy Policy.
                            Your information will only be used to contact you regarding
                            your project inquiry. We never share your information with
                            third parties.

                        </p>

                    </div>

                    {/* Submit */}

                    <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">

                        <div>

                            <p className="text-sm text-slate-500">
                                🚀 Average response time:
                                <span className="font-semibold text-slate-900">
                                    {" "}Within 24 Hours
                                </span>
                            </p>

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {loading ? (
                                <>
                                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />

                                    Sending...

                                </>
                            ) : (
                                <>
                                    Send Inquiry

                                    <Send
                                        size={18}
                                        className="transition group-hover:translate-x-1"
                                    />

                                </>
                            )}

                        </button>

                    </div>
                </div>

            </form>

        </section>
    );
}