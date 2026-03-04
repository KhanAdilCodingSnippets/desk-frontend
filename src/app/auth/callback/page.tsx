'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Loader2, Zap } from 'lucide-react';

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    // This function automatically detects the secure tokens in the URL, 
    // establishes the session, and decides where to send the user.
    const processAuth = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error || !session) {
        console.error("Auth error:", error);
        router.push('/login');
        return;
      }

      // Check if the user already has a role
      const role = session.user.user_metadata?.role;
      
      if (!role) {
        // First-time Google users won't have a role yet
        router.push('/onboarding');
      } else if (role === 'recruiter') {
        router.push('/dashboard/recruiter');
      } else {
        router.push('/dashboard/candidate');
      }
    };

    // Give the Supabase client a tiny moment to parse the URL fragments before checking
    setTimeout(() => {
      processAuth();
    }, 500);

  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 font-sans">
      <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm mb-6 animate-pulse">
        <Zap className="w-8 h-8 text-white" />
      </div>
      <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-4" />
      <h2 className="text-xl font-bold tracking-tight text-slate-900">Securing your session</h2>
      <p className="text-slate-500 font-medium mt-2">Connecting to Desk Workspace...</p>
    </div>
  );
}