'use client';

import { ShieldCheck, ArrowRight, Bot } from 'lucide-react';
import Link from 'next/link';

export default function CandidateDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
          Your Career Hub
        </h1>
        <p className="text-slate-600 font-medium">Navigate your assessments and manage your professional profile.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 group-hover:bg-blue-600 transition-colors">
            <Bot className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Active Pipelines</h2>
          <p className="text-slate-600 font-medium mb-6 leading-relaxed">
            View your required assessment stages, take proctored evaluations, and track your application status.
          </p>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-sm">
            Resume Assessment <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 border border-slate-100 group-hover:bg-slate-800 transition-colors">
            <ShieldCheck className="w-7 h-7 text-slate-600 group-hover:text-white transition-colors" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Contract Shield</h2>
          <p className="text-slate-600 font-medium mb-6 leading-relaxed">
            Received an offer letter? Use our autonomous AI auditor to scan the document for predatory clauses.
          </p>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-sm">
            Audit Document <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}