'use client';

import { GitMerge, ShieldCheck, ArrowRight, Users } from 'lucide-react';
import Link from 'next/link';

export default function RecruiterDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
          Command Center
        </h1>
        <p className="text-slate-600 font-medium">Manage autonomous hiring pipelines and legal audits.</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group lg:col-span-2">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:bg-blue-600 transition-colors">
            <GitMerge className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Autonomous Orchestrator</h2>
          <p className="text-slate-600 font-medium mb-6 leading-relaxed max-w-xl">
            Generate multi-stage, adaptive hiring funnels instantly using AI. Paste a job description and let the engine determine the optimal evaluation strategy.
          </p>
          <Link href="/dashboard/recruiter/orchestrator">
            <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-sm">
              Build a New Pipeline <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 border border-slate-100 group-hover:bg-slate-800 transition-colors">
            <Users className="w-7 h-7 text-slate-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Active Candidates</h2>
          <p className="text-slate-600 font-medium mb-6 leading-relaxed">
            Monitor real-time progress, trust scores, and environment proctoring logs.
          </p>
          <button className="flex items-center gap-2 text-slate-700 font-bold hover:text-slate-900 transition-colors">
            View Roster <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}