
import { useState } from "react";
import {
  ArrowRight,
  GraduationCap,
  Users,
  BookOpen,
  CheckCircle,
  User,
  Building2,
  Award,
  ClipboardList,
  Mail,
  Phone,
} from "lucide-react";

import handshake from "../../assets/handshake.jpg";
import { ambassadorApi } from "../../admin/api/ambassadorApi.js";
import ReferralBanner from "./ReferralBanner.jsx";
import AchievementSection from "./Achievements.jsx";

const benefits = [
  {
    icon: BookOpen,
    title: "Promote Learning",
    description:
      "Help students discover courses and educational opportunities.",
  },
  {
    icon: Users,
    title: "Build a Community",
    description:
      "Connect students and encourage them to participate in learning activities.",
  },
  {
    icon: Award,
    title: "Develop Leadership",
    description:
      "Gain experience in communication, coordination and teamwork.",
  },
];

export default function BecomeCoordinator() {
  const initialForm = {
    name: "",
    email: "",
    phone: "",
    college: "",
    qualification: "",
  };

  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSubmitted(false);
  };

  // Submit application to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {

      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        collegeName: form.college.trim(),
        qualification: form.qualification.trim(),
      };

      const response = await ambassadorApi.create(payload);

      console.log("Ambassador application submitted:", response);

      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      console.error("Ambassador submission error:", err);

      const errorMessage = Array.isArray(err.details)
        ? err.details
          .map((item) => item.message || item.msg || String(item))
          .join(", ")
        : "";

      setError(
        errorMessage ||
        err.message ||
        "Unable to submit application. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      {/* <section className="relative overflow-hidden text-white">
        <img
          src={handshake}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-blue-950/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <GraduationCap size={18} />
            College Ambassador Program
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
            Become a College Ambassador
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100 md:text-lg">
            Join our learning community and help students discover
            courses, access educational resources, and explore
            new opportunities.
          </p>
        </div>
      </section> */}
            <ReferralBanner/>
      <AchievementSection/>

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-10 md:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-5">

          {/* Coordinator Information */}
          <section className="lg:col-span-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              About the role
            </span>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
              Make an impact on student learning
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              As a college ambassador, you can support students in
              your college by sharing course information,
              guiding them toward suitable learning
              opportunities, and helping them stay connected
              with the platform.
            </p>

            <div className="mt-5 space-y-3">
              {benefits.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Requirements */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <div className="flex items-center gap-2 text-blue-800">
                <ClipboardList size={22} />

                <h3 className="text-lg font-semibold">
                  Basic requirements
                </h3>
              </div>

              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {[
                  "Valid college or educational institution details",
                  "Relevant educational qualification",
                  "Interest in student communication and coordination",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 shrink-0 text-blue-700"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Application Form */}
          <section className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-[#0b2a5b] p-6 text-white shadow-lg md:p-8">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
                <ClipboardList size={24} />
              </div>

              <h2 className="mt-4 text-2xl font-bold text-white">
                Application Form
              </h2>

              <p className="mt-2 text-sm leading-6 text-white">
                Enter your details below to apply for the
                college ambassador program.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2"
              >

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-3 top-3.5 text-slate-500"
                    />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-3.5 text-slate-500"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-3 top-3.5 text-slate-500"
                    />

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="Enter your 10-digit phone number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      title="Please enter a valid 10-digit phone number"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* College Name */}
                <div>
                  <label
                    htmlFor="college"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    College Name
                  </label>

                  <div className="relative">
                    <Building2
                      size={18}
                      className="absolute left-3 top-3.5 text-slate-500"
                    />

                    <input
                      id="college"
                      name="college"
                      type="text"
                      value={form.college}
                      onChange={handleChange}
                      required
                      placeholder="Enter your college name"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Qualification */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="qualification"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    Qualification
                  </label>

                  <div className="relative">
                    <GraduationCap
                      size={18}
                      className="absolute left-3 top-3.5 text-slate-500"
                    />

                    <input
                      id="qualification"
                      name="qualification"
                      type="text"
                      value={form.qualification}
                      onChange={handleChange}
                      required
                      placeholder="e.g. B.Tech, B.Sc, MBA"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer group flex w-full sm:col-span-2 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-blue-800 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "Submit Application"}

                  {!loading && (
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  )}
                </button>

                {/* Success Message */}
                {submitted && (
                  <p className="sm:col-span-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                    Your application has been submitted successfully!
                  </p>
                )}

                {/* Error Message */}
                {error && (
                  <p className="sm:col-span-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </p>
                )}

              </form>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
