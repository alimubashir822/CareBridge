'use client';

import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Home, HeartPulse, Sparkles, CalendarDays } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Home className="h-6 w-6 text-primary-500" />,
      title: 'In-Home Care Coordination',
      description: 'Log and track home visits, meal intake, personal hygiene assistance, mobility routines, and light exercise activities.',
    },
    {
      icon: <HeartPulse className="h-6 w-6 text-emerald-500" />,
      title: 'Clinical Nursing Portals',
      description: 'Allow registered nurses to coordinate medications adjustments, view blood pressure trends, verify heart rate ranges, and log clinical documents.',
    },
    {
      icon: <Sparkles className="h-6 w-6 text-violet-500" />,
      title: 'AI Wellness Assistant',
      description: 'Get automated summaries of caregiver logs, ask questions regarding medication instructions, and monitor compliance rates.',
    },
    {
      icon: <CalendarDays className="h-6 w-6 text-amber-500" />,
      title: 'Medical Scheduling & Dispatch',
      description: 'Streamline care bookings, cardiology or physical therapy consults, and schedule logistics for senior transport.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-16 bg-slate-50/50 dark:bg-zinc-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Care Services &
              <span className="block bg-gradient-to-r from-primary-600 to-indigo-650 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent mt-1">
                Clinical Modules
              </span>
            </h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">
              Designed as an operating system, CareBridge AI supports clinical, operational, and familial tasks under a single platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, idx) => (
              <div key={idx} className="p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200/50 dark:border-zinc-800 shadow-sm flex flex-col items-start hover:shadow-md transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-slate-50 dark:bg-zinc-800 flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
