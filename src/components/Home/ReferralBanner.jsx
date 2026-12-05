
import React, { useState } from "react";
import {
  Users,
  Link2,
  Copy,
  Check,
  ArrowUpRight,
  Mail,
  Send,
} from "lucide-react";

import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import EphorxReferrence from "../../assets/EphorxReferrence.png";

const ReferralBanner = () => {
  const [copied, setCopied] = useState(false);

  const referralLink = "https://www.ephorx.com";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy referral link", error);
    }
  };

  const shareText =
    "Share EphorX with your friends and earn free rewards and certificates!";

  const shareLinks = [
    {
      name: "Facebook",
      icon: <FaFacebook size={30} />,
      color: "bg-[#1877F2]",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`,
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp size={25} />,
      color: "bg-[#16C65B]",
      url: `https://wa.me/?text=${encodeURIComponent(shareText + " " + referralLink)}`,
    },
    {
      name: "Email",
      icon: <Mail size={20} />,
      color: "bg-[#F43F5E]",
      url: `mailto:?subject=${encodeURIComponent("Join Ephorx")}&body=${encodeURIComponent(shareText + " " + referralLink)}`,
    },
    {
      name: "LinkedIn",
      icon: "in",
      color: "bg-[#087EBA]",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(referralLink)}`,
    },
    {
      name: "Twitter",
      icon: <FaXTwitter size={18} />,
      color: "bg-[#08A9E8]",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(referralLink)}`,
    },
  ];

  return (

    <section className="relative isolate mx-3 mt-18 mb-10 w-auto min-h-95 overflow-hidden rounded-4xl bg-[#031B4F] px-4 py-5 sm:mx-5 sm:px-6 md:mx-8 md:px-10 lg:mx-12 lg:min-h-90 lg:px-12 xl:mx-auto xl:max-w-350 xl:min-h-92.5 xl:px-15">

      {/* MAIN BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-[#03143D] via-[#032A78] to-[#005BEA]" />

      {/* LEFT BLUE GLOW */}
      <div className="absolute -left-40 top-0 -z-10 h-87.5 w-87.5 rounded-full bg-blue-600/20 blur-[90px]" />

      {/* MOBILE WHITE BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden">

        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-[65px]" />

        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-cyan-100/10 blur-[65px]" />

        {/* WHITE DOT PATTERN */}
        <div className="absolute right-5 top-8 grid grid-cols-5 gap-3 opacity-40 sm:right-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="h-1 w-1 rounded-full bg-white" />
          ))}
        </div>

        {/* OUTLINED CIRCLE */}
        <div className="absolute -right-8 top-[35%] h-28 w-28 rounded-full border border-white/20 sm:h-36 sm:w-36" />

        {/* SMALL SPARKLES */}
        <span className="absolute right-[16%] top-[23%] text-2xl text-white/60">
          ✦
        </span>

        <span className="absolute right-[12%] top-[55%] text-xl text-cyan-100/70">
          ✧
        </span>

        <span className="absolute bottom-[12%] left-[75%] text-2xl text-white/50">
          ✦
        </span>

        {/* SMALL WHITE CIRCLES */}
        <div className="absolute bottom-16 right-8 h-3 w-3 rounded-full bg-white/30 blur-[1px]" />
        <div className="absolute left-[20%] top-[64%] h-2 w-2 rounded-full bg-cyan-100/40" />

      </div>

      {/* RIGHT LIGHT BLUE SHAPE - DESKTOP ONLY */}
      <div
        className="absolute right-0 top-0 -z-10 hidden h-full w-[55%] bg-linear-to-br from-[#DFF4FF] via-[#83D7FF] to-[#147BFA] lg:block"
        style={{
          clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0 100%)",
        }}
      />

      {/* RIGHT BLUE ACCENT - DESKTOP ONLY */}
      <div
        className="absolute right-0 top-0 -z-10 hidden h-full w-[45%] bg-linear-to-br from-[#0479F7] to-[#061E72] lg:block"
        style={{
          clipPath: "polygon(65% 0, 100% 0, 100% 100%, 35% 100%)",
        }}
      />

      {/* DECORATIVE DOTS */}
      <div className="absolute bottom-4 left-0 z-0 grid grid-cols-7 gap-2 opacity-30">
        {Array.from({ length: 35 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-cyan-400" />
        ))}
      </div>

      <div className="absolute right-6 top-6 z-0 hidden grid-cols-5 gap-2 opacity-30 sm:grid">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-white" />
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 grid grid-cols-1 items-center lg:min-h-90 lg:grid-cols-[54%_46%] xl:min-h-92.5">

        {/* LEFT CONTENT */}
        <div className="relative z-20 px-1 py-5 sm:px-2 sm:py-6 lg:px-6 lg:py-3 xl:px-8">

          {/* REFER AND EARN BADGE */}
          <div className="relative mb-3 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#087BFF] to-[#00D8ED] px-4 py-1.5 text-white shadow-[0_0_20px_rgba(0,195,255,0.35)]">

            <Users size={16} strokeWidth={2.5} />

            <span className="text-xs font-extrabold tracking-wider sm:text-sm">
              REFER & EARN
            </span>

            <ArrowUpRight size={14} />
          </div>

          {/* HEADING */}
          <h1 className="max-w-162.5 text-[24px] font-black leading-[1.1] tracking-tight text-white sm:text-[28px] md:text-[30px] lg:text-[31px] xl:text-[35px]">

            Share EphorX with your friends and

            <span className="mt-1 block bg-linear-to-r from-[#00E9FF] via-[#16D8FF] to-[#70F5FF] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(0,225,255,0.25)]">
              Earn Free Rewards
            </span>

            <span className="block">
              and Certificates.
            </span>

          </h1>

          {/* DESCRIPTION */}
          <p className="mt-2 max-w-162.5 text-xs font-medium leading-5 text-blue-50 sm:text-sm sm:leading-6">
            Copy your unique referral link below & Share it with your
            friends and Earn Free Rewards and Certificates.
          </p>

          {/* REFERRAL LINK BOX */}
          <div className="relative mt-4 flex w-full max-w-77 items-center gap-1 rounded-2xl border-2 border-cyan-300 bg-white p-1.5 shadow-[0_0_4px_#00CFFF,0_0_18px_rgba(0,195,255,0.35)] md:max-w-105">

            <Link2
              size={21}
              className="ml-2 shrink-0 text-blue-600 sm:ml-3"
            />

            <span className="min-w-0 flex-1 truncate px-1 text-[13px] font-semibold text-[#09265D] sm:px-2 sm:text-sm lg:text-base">
              {referralLink}
            </span>

            <div className="hidden h-8 w-0.5 shrink-0 bg-slate-200 sm:block" />

            <button
              onClick={copyLink}
              className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#086AFF] to-[#00A9FF] px-2 py-2.5 text-white shadow-[0_0_12px_rgba(0,120,255,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_7px_rgba(0,180,255,0.7)] active:scale-95 sm:min-w-28.75 sm:px-4"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}

              <span className="text-sm font-bold">
                {copied ? "Copied!" : "Copy"}
              </span>
            </button>
          </div>

          {/* SOCIAL SHARING */}
          <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">

            <div className="flex items-center gap-2 text-white">
              <span className="text-sm font-bold sm:text-base">
                Share Now
              </span>
              <Send size={16} />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {shareLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share on ${social.name}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${social.color} text-base font-black text-white shadow-[0_5px_15px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-xl sm:h-10 sm:w-10`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative -bottom-6 lg:right-11 flex min-h-57.5 items-end justify-center overflow-hidden sm:min-h-67.5 lg:min-h-90 xl:min-h-92.5">
        {/* <div className="relative -bottom-6 lg:-bottom-10 lg:right-10 flex min-h-57.5 items-end justify-center overflow-hidden sm:min-h-67.5 lg:min-h-90 xl:min-h-92.5"></div> */}
          {/* DOTTED CIRCLE BEHIND IMAGE */}
          <svg
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-57.5 w-75 -translate-x-1/2 -translate-y-1/2 sm:h-70 sm:w-95 lg:left-[59%] lg:h-80 lg:w-110"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="175"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="2 9"
              strokeLinecap="round"
              opacity="0.65"
              className="md:opacity-100"
            />
          </svg>

          {/* CIRCULAR BACKGROUND GLOW */}
          <div className="absolute right-[5%] top-[10%] h-45 w-45 rounded-full bg-cyan-300/20 blur-[60px] sm:h-57.5 sm:w-57.5 lg:h-65 lg:w-65" />

          {/* DECORATIVE CIRCLE */}
          <div className="absolute right-[12%] top-[12%] h-10 w-10 rounded-full border-[6px] border-white/20 sm:h-14 sm:w-14 sm:border-8" />

          {/* REWARDS TEXT */}
          <div className="absolute right-3 top-0 z-20 rotate-[-7deg] text-center sm:right-8 sm:top-3 lg:right-3 xl:right-8">
            <p className="font-serif text-sm font-bold italic leading-tight text-white drop-shadow-lg sm:text-lg">
              More
              <br />
              Learning
              <br />
              More
              <br />
              Rewards
            </p>

            <div className="ml-2 mt-1 h-1 w-14 rotate-[-5deg] rounded-full bg-yellow-400 sm:w-18" />
          </div>

          {/* MOBILE IMAGE GLOW */}
          <div className="absolute bottom-0 left-1/2 h-45 w-45 -translate-x-1/2 rounded-full bg-white/10 blur-[45px] sm:h-57.5 sm:w-57.5 lg:hidden" />

          {/* UPLOADED IMAGE */}
          <img
            src={EphorxReferrence}
            alt="EphorX student with laptop, backpack and training certificate"
            className="relative z-10 h-auto w-full max-w-65 object-contain object-bottom drop-shadow-[0_12px_25px_rgba(0,0,0,0.25)] sm:max-w-80 lg:absolute lg:bottom-0 lg:right-[-2%] lg:w-[95%] lg:max-w-97.5 xl:max-w-105"
          />

        </div>
      </div>
    </section>

  );
};

export default ReferralBanner;
