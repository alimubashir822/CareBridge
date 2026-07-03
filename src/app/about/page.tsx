'use client';

import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Heart, ShieldCheck, HeartHandshake, Eye, Award, CheckCircle } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Heart className="h-6 w-6 text-rose-500" />,
      title: 'Empathy First',
      description: 'We believe technology must assist, not replace, human warmth and empathy in elder care coordination.',
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-indigo-500" />,
      title: 'Absolute Security',
      description: 'Medical and wellness records are kept secure with end-to-end encryption in line with strict HIPAA standards.',
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-emerald-500" />,
      title: 'Coordinated Collaboration',
      description: 'We connect family members directly with professional caretakers and nursing clinical teams to create one unified network.',
    },
    {
      icon: <Eye className="h-6 w-6 text-amber-500" />,
      title: 'Proactive Visibility',
      description: 'By compiling detailed vitals charts and activity histories, we assist in catching wellness shifts before they become emergencies.',
    },
  ];

  const storySteps = [
    { year: '2023', title: 'The Fragmented Experience', desc: 'CareBridge was born out of frustration. Our founders had to coordinate care for their elderly relatives using offline sheets and scattered SMS texts.' },
    { year: '2024', title: 'CareBridge AI Launch', desc: 'We launched the initial beta connecting seniors with immediate caregiver routines, offering basic alerts.' },
    { year: '2025', title: 'Healthcare Networks Integration', desc: 'Partnered with FHIR EMR APIs to synchronize vital data flows securely across regional clinics.' },
    { year: '2026', title: 'The Next Gen Operating System', desc: 'Introduced multi-tenant dashboards, Staffing coverage forecasts, and real-time HIPAA investigator consoles.' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950">
      <Header />
      <main className="flex-grow py-24 bg-slate-50/50 dark:bg-zinc-900/10 relative overflow-hidden">
        
        {/* Background glows */}
        <div className="absolute top-0 right-1/4 -z-0 h-[400px] w-[400px] rounded-full bg-primary-600/5 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 -z-0 h-[400px] w-[400px] rounded-full bg-emerald-650/5 blur-[100px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest">Our Mission & Principles</span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl mt-3">
              Bridging Care with{' '}
              <span className="block bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent mt-1">
                Intelligent Coordination
              </span>
            </h1>
            <p className="mt-4 text-base text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">
              CareBridge AI was founded to replace fragmented, offline tools with a single operating system designed specifically for the complete senior care journey.
            </p>
          </div>

          {/* Core Pillars */}
          <div className="space-y-6">
            <h2 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest text-center">Our Core Pillars</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {pillars.map((item, idx) => (
                <div key={idx} className="p-6 bg-white dark:bg-zinc-900/50 rounded-3xl border border-slate-200/60 dark:border-zinc-800 flex gap-4 hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-xl bg-slate-50 dark:bg-zinc-850 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-black text-slate-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-505 dark:text-zinc-400 leading-relaxed font-semibold">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline story */}
          <div className="space-y-12 max-w-3xl mx-auto">
            <h2 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest text-center">Our Operational Story</h2>
            <div className="relative pl-6 border-l-2 border-slate-200 dark:border-zinc-800 space-y-8">
              {storySteps.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-9 top-1.5 h-6 w-6 rounded-full bg-white dark:bg-zinc-950 border-2 border-primary-500 flex items-center justify-center text-[10px] font-black text-primary-650">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-450 bg-slate-100 dark:bg-zinc-900 px-2 py-0.5 rounded-full">{step.year}</span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">{step.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Statement */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-primary-600 to-indigo-700 text-white max-w-4xl mx-auto text-center shadow-xl shadow-primary-600/10">
            <h2 className="font-display text-lg font-black mb-4 flex items-center justify-center gap-1.5 uppercase tracking-widest">
              <Award className="h-5 w-5 text-amber-300" /> Our Vision Statement
            </h2>
            <p className="text-base text-primary-100 font-semibold max-w-2xl mx-auto leading-relaxed italic">
              &ldquo;To empower families with immediate, absolute clarity regarding their parent’s daily wellness, safety, and routines while providing care agencies with a state-of-the-art interface to coordinate operations.&rdquo;
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
