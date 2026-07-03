'use client';

import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Heart, Activity, LineChart, ShieldAlert } from 'lucide-react';

export default function FamilySolutions() {
  const highlights = [
    {
      icon: <Heart className="h-6 w-6 text-rose-500" />,
      title: 'Peace of Mind for Children',
      description: "Know exactly when Mom's medication was administered, who her caregiver is today, and what tasks were completed.",
    },
    {
      icon: <Activity className="h-6 w-6 text-emerald-500" />,
      title: 'Real-time Daily Summaries',
      description: 'Receive notifications about meals, mood levels, sleep durations, and exercise routines throughout the day.',
    },
    {
      icon: <LineChart className="h-6 w-6 text-indigo-500" />,
      title: 'Interactive Vitals Charts',
      description: 'Review blood pressure trends, weight changes, and heart rate logs mapped out over weekly or monthly timelines.',
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-amber-500" />,
      title: 'Emergency Contact Directory',
      description: 'Instantly view essential care directives, severe allergies list, active prescriptions, and direct phone lines in one secure vault.',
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
              <span className="block bg-gradient-to-r from-rose-500 to-indigo-600 dark:from-rose-400 dark:to-indigo-400 bg-clip-text text-transparent mt-1">
                Seniors & Families
              </span>
            </h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">
              We empower adult children and senior relatives with transparency, security, and absolute clarity on the daily care journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {highlights.map((item, idx) => (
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
