
import {
  Medal,
  Award,
  Trophy,
  ArrowRight,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Sparkles,
} from "lucide-react";

const achievements = [
  {
    count: "00",
    title: "Volunteer",
    subtitle: "The Beginning",
    description:
      "Your referral journey starts here. Invite friends and take your first step toward exciting rewards.",
    Icon: Medal,
    gradient: "from-[#10265B] via-[#1649A8] to-[#2478E8]",
    decoration: "bg-blue-300/20",
  },
  {
    count: "25",
    title: "Ambassador",
    subtitle: "Growing Together",
    description:
      "Reach 25 referrals and become a Ephorx Ambassador. Your journey to exciting gifts continues.",
    Icon: Award,
    gradient: "from-[#1649E8] via-[#3478F6] to-[#79B8FF]",
    decoration: "bg-white/20",
  },
  {
    count: "100",
    title: "Ambassador +",
    subtitle: "The Champion",
    description:
      "Reach 100 referrals and unlock exclusive gifts, exciting rewards, and special recognition.",
    Icon: Trophy,
    gradient: "from-[#10265B] via-[#173F91] to-[#4B7CF5]",
    decoration: "bg-blue-300/20",
  },
];

export default function AchievementSection() {
  return (
    <section className="relative overflow-hidden bg-[#F3F7FF] px-4 py-10 sm:px-8 lg:px-39 lg:py-14">

      <div className="max-w-7xl">

        {/* Section heading */}
        <div className="mb-9 text-start">

          <h2 className="mt-5 text-2xl font-extrabold text-[#102F5B] sm:text-3xl lg:text-4xl">
            Your Referral Journey
          </h2>

          <p className="mt-2 text-start text-sm text-slate-500 ">
            Refer more friends, achieve new milestones, and unlock exciting rewards.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {achievements.map((item) => (
            <div key={item.title} className="group">

              {/* Main card */}
              <div
                className={`relative flex aspect-[1.15/1] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br ${item.gradient} p-5 text-white shadow-lg sm:p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl `}
              >

                {/* Decorative background shapes */}
                <div className={`pointer-events-none absolute -right-16 top-16 h-56 w-56 rounded-full ${item.decoration} blur-sm`} />

                <div className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full border border-white/20" />

                <div className="pointer-events-none absolute -bottom-10 -left-5 h-40 w-40 rounded-full border border-white/15" />

                <div className="pointer-events-none absolute right-8 top-1/3 h-24 w-24 rotate-45 rounded-3xl border border-white/10" />

                {/* Card content */}
                <div className="relative z-10">

                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                      <item.Icon size={17} />
                    </div>

                    <span className="text-xs font-semibold tracking-wide text-white/90">
                      EphorX Rewards
                    </span>
                  </div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                    {item.subtitle}
                  </p>

                  <h3 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
                    {item.title}
                  </h3>

                  <div className="mt-4">
                    <span className="text-5xl font-black tracking-tight sm:text-6xl">
                      {item.count}
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/75">
                      Referrals
                    </span>
                  </div>

                  <p className="mt-2 max-w-65 text-xs leading-6 text-white/80 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
