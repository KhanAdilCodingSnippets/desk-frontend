"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  User,
  ShieldCheck,
  GitMerge,
  Bot,
  Zap,
} from "lucide-react";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">
              Desk.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign In
            </Link>
            <Link href="/signup">
              <button className="px-5 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-all shadow-sm">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-6 overflow-hidden">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeIn}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-bold text-sm mb-8 shadow-sm"
          >
            <Bot className="w-4 h-4" />
            <span>Autonomous AI Orchestration</span>
          </motion.div>

          <motion.h1
            variants={fadeIn}
            className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 mb-6 leading-tight"
          >
            Your desk for{" "}
            <span className="text-blue-600 inline-block relative">
              hiring
              <svg
                className="absolute w-full h-3 -bottom-1 left-0 text-blue-200"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 Q 50 10 100 5"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                />
              </svg>
            </span>{" "}
            <br className="hidden md:block" />
            and getting hired.
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-xl text-slate-500 font-medium mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            A unified platform bridging the gap between enterprise recruitment
            and independent career growth through explainable AI and trust
            verification.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup?role=recruiter" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 group">
                <Briefcase className="w-5 h-5" />
                I'm Hiring a Team
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/signup?role=candidate" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-50 border-2 border-slate-200 transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-3 group">
                <User className="w-5 h-5 text-slate-500 group-hover:text-blue-600 transition-colors" />
                I'm Building My Career
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </main>

      {/* Feature Split Section */}
      <section className="py-24 bg-white border-t border-slate-100 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black tracking-tight text-slate-900">
              One Engine. Two Ecosystems.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Enterprise Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-slate-50 border border-slate-200 hover:border-blue-200 transition-colors"
            >
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 border border-slate-100">
                <GitMerge className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                For Enterprises
              </h3>
              <ul className="space-y-4">
                {[
                  "Autonomous multi-stage funnel orchestration.",
                  "Real-time tab-focus and environment proctoring.",
                  "Automated contract generation & legal auditing.",
                  "Explainable AI decision logs for compliance.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-slate-600 font-medium"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Candidate Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl"
            >
              <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700">
                <ShieldCheck className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Professionals</h3>
              <ul className="space-y-4">
                {[
                  "Predictive interview pipeline mapping.",
                  "Personal 'Contract Shield' for offer letters.",
                  "Proctored skill assessments to prove worth.",
                  "ATS-optimized resume generation logic.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-slate-300 font-medium"
                  >
                    <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5 border border-slate-700">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
