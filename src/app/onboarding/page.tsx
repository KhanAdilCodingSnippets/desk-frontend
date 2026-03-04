'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Briefcase, User, Loader2, Zap } from 'lucide-react';

export default function OnboardingPage() {
  const [role, setRole] = useState<'candidate' | 'recruiter' | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCompleteSetup = async () => {
    if (!role) return;
    setLoading(true);

    try {
      // Update the user's secure metadata in Supabase
      const { error } = await supabase.auth.updateUser({
        data: { role: role }
      });

      if (error) throw error;

      // Route them to their new specific workspace
      if (role === 'recruiter') {
        router.push('/dashboard/recruiter');
      } else {
        router.push('/dashboard/candidate');
      }
    } catch (error) {
      console.error(error);
      alert("Failed to update profile. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sm:mx-auto sm:w-full sm:max-w-md text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <Zap className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
          Welcome to Desk.
        </h2>
        <p className="text-slate-600 font-medium">How will you be using the platform?</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-3xl sm:px-10 border border-slate-100">
          <div className="space-y-4 mb-8">
            <button
              onClick={() => setRole('candidate')}
              className={`w-full flex items-center p-4 border-2 rounded-2xl transition-all text-left ${role === 'candidate' ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-blue-300'}`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${role === 'candidate' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">I am a Candidate</h3>
                <p className="text-sm font-medium text-slate-500">I want to take assessments and scan contracts.</p>
              </div>
            </button>

            <button
              onClick={() => setRole('recruiter')}
              className={`w-full flex items-center p-4 border-2 rounded-2xl transition-all text-left ${role === 'recruiter' ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-blue-300'}`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${role === 'recruiter' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">I am a Recruiter</h3>
                <p className="text-sm font-medium text-slate-500">I want to build hiring funnels and assess talent.</p>
              </div>
            </button>
          </div>

          <button
            onClick={handleCompleteSetup}
            disabled={!role || loading}
            className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Complete Setup'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}