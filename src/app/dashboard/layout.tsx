'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Zap, LogOut, Loader2, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        router.push('/login');
        return;
      }

      setUserEmail(session.user.email ?? null);
      
      const role = session.user.user_metadata?.role;
      
      // We must intercept users who signed up via third-party providers like Google 
      // before they can access the main dashboards, as they lack a defined role.
      if (!role) {
        router.push('/onboarding');
        return;
      }

      setUserRole(role);

      // Enforce strict route boundaries based on role to maintain security
      if (role === 'recruiter' && pathname.includes('/candidate')) {
        router.push('/dashboard/recruiter');
      } else if (role === 'candidate' && pathname.includes('/recruiter')) {
        router.push('/dashboard/candidate');
      }

      setLoading(false);
    };

    checkUser();
  }, [router, pathname]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <Link href={`/dashboard/${userRole}`} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">Desk.</span>
              <span className="ml-4 px-2.5 py-1 rounded-md bg-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                {userRole} Workspace
              </span>
            </Link>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600">
                <UserIcon className="w-4 h-4" />
                {userEmail}
              </div>
              <button 
                onClick={handleSignOut}
                className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}