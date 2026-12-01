import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CoordinatorSection() {
  const steps = [
    { number: "01", title: "Apply", text: "Share your details with our team." },
    { number: "02", title: "Connect", text: "Learn about the coordinator role." },
    { number: "03", title: "Get started", text: "Begin your journey with EphorX." },
  ];

  return (
    <section id="coordinator" className="bg-white pt-6 sm:py-15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mb-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Opportunities at EphorX
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Become a <span className="text-blue-700">College Ambassador</span>
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Join our education community and help learners
            discover meaningful opportunities.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">

          {/* Main feature */}
          <div className="relative isolate overflow-hidden rounded-3xl bg-[#0b2a5b] p-7 text-white sm:p-10 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full border-45 border-white/10"
            />

            <span className="inline-flex rounded-full border border-white/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider">
              College Ambassador program
            </span>

            <h3 className="mt-8 max-w-lg text-3xl font-bold leading-tight sm:text-4xl">
              Be the link between learners and opportunity.
            </h3>

            <p className="mt-4 max-w-lg leading-7 text-blue-100">
              Build connections, support students, and grow
              with a community focused on education.
            </p>

            <Link
              to="/become-coordinator"
              className="group mt-2 inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Become a College Ambassador
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Role highlights */}
          <div className="flex flex-col justify-between rounded-3xl border border-blue-100 bg-[#f3f7ff] p-7 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                The opportunity
              </p>
              <h3 className="mt-3 text-2xl font-bold text-slate-900">
                What you will do
              </h3>
            </div>

            <div className="mt-7 space-y-5">
              {[
                ["01", "Connect", "Build relationships with learners."],
                ["02", "Guide", "Help students explore courses."],
                ["03", "Grow", "Develop your network and skills."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-bold text-blue-700 shadow-sm">
                    {number}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900">{title}</h4>
                    <p className="text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
