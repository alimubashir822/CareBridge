'use client';

import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Calendar, ClipboardList, PenTool, TrendingUp } from 'lucide-react';

export default function CaregiverSolutions() {
  const elements = [
    {
      icon: <Calendar className="h-6 w-6 text-indigo-500" />,
      title: 'Structured Visit Schedules',
      description: 'Review daily visit rosters, view maps, list patient details, and handle care instructions effortlessly.',
    },
    {
      icon: <ClipboardList className="h-6 w-6 text-emerald-500" />,
      title: 'Interactive Care Checklists',
      description: 'Check off morning, afternoon, and evening tasks defined by physicians. Ensure nothing is missed.',
    },
    {
      icon: <PenTool className="h-6 w-6 text-violet-500" />,
      title: 'AI Visit Copilot Note-taker',
      description: 'Write notes about how the visit went and let our AI summarize them automatically, making daily handovers brief and transparent.',
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-rose-500" />,
      title: 'Audit-Safe Compliance Logs',
      description: 'Log vital records, medications ingestion logs, and check-in times with built-in audit history compliance markers.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-16 bg-slate-50/50 dark:bg-zinc-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Solutions for
              <span className="block bg-gradient-to-r from-primary-600 to-indigo-655 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent mt-1">
                Caregivers & Agencies
              </span>
            </h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">
              We empower care coordinators, certified nursing assistants, and home care providers with operational tools to coordinate senior care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {elements.map((item, idx) => (
              <div key={idx} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800 flex gap-4">
                <div className="h-12 w-12 rounded-xl bg-slate-50 dark:bg-zinc-850 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
