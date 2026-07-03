'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import {
  ShieldCheck, Heart, Activity, Clock, Brain, MessageSquare,
  Users, TrendingUp, Calendar, CheckCircle, ArrowRight, Sparkles,
  Pill, MapPin, FileText, Building2, Globe, Zap, Lock, Camera,
  Phone, BarChart3, Layers, Star, ChevronRight, Play, Shield
} from 'lucide-react';

// ── Animated counter hook ─────────────────────────────────────────────────────
function useCounter(target: number, duration = 1800) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) setStarted(true);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setValue(target); clearInterval(timer); }
      else setValue(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { value, ref };
}

// ── Who It's For cards ────────────────────────────────────────────────────────
const BUYERS = [
  { icon: '🏠', title: 'Home Care Agencies', desc: 'Manage field staff, automate visit verification, track medication compliance across all clients, and optimize caregiver routing.', tag: 'Most Popular' },
  { icon: '🏥', title: 'Assisted Living Communities', desc: 'Resident wellness tracking, family engagement portals, dietary management, and HIPAA-compliant clinical documentation.', tag: '' },
  { icon: '🩺', title: 'Nursing Homes', desc: 'Comprehensive care plan management, physician communication, multi-disciplinary care team coordination, and regulatory compliance.', tag: '' },
  { icon: '💛', title: 'Hospice Organizations', desc: 'Compassionate care coordination with family peace of mind dashboards, grief support resources, and palliative care task tracking.', tag: '' },
  { icon: '🌐', title: 'Healthcare Networks', desc: 'Multi-tenant white-label deployment across your entire network of clinics, agencies, and care teams from a single Operations Console.', tag: 'Enterprise' },
  { icon: '👩‍⚕️', title: 'Private Care Providers', desc: 'Boutique care agencies benefit from the same enterprise-grade tools designed to impress families and support caregivers.', tag: '' },
];

// ── Care Journey Steps ────────────────────────────────────────────────────────
const JOURNEY = [
  { step: '01', icon: '📋', title: 'Referral & Intake', desc: 'Digitize the full onboarding process with structured intake forms, referral tracking, and care eligibility assessment.' },
  { step: '02', icon: '🧠', title: 'AI Assessment', desc: 'The AI Copilot analyzes medical history, medication profiles, and family inputs to generate a baseline care risk score.' },
  { step: '03', icon: '📄', title: 'Personalized Care Plan', desc: 'Build interactive, task-based care pathways — morning routines, medication schedules, therapeutic activities — all trackable.' },
  { step: '04', icon: '✅', title: 'Daily Care Tasks', desc: 'Caregivers execute plans with GPS-verified check-ins, digital checklists, photo uploads, and AI-assisted note-taking.' },
  { step: '05', icon: '💊', title: 'Medication Intelligence', desc: 'Real-time adherence tracking, automatic refill alerts, missed-dose detection, and drug interaction monitoring.' },
  { step: '06', icon: '👨‍👩‍👧', title: 'Family Communication', desc: 'Families stay connected through the Peace of Mind Score™, live care timeline, secure messaging, and photo updates.' },
  { step: '07', icon: '📊', title: 'Clinical Monitoring', desc: 'Wellness trends, vital sign alerts, AI risk pattern detection, and predictive planning recommendations surface automatically.' },
  { step: '08', icon: '🚨', title: 'Emergency Response', desc: 'One-tap emergency mode provides first responders instant access to allergies, medications, care directives, and contacts.' },
  { step: '09', icon: '🌱', title: 'Long-Term Wellness', desc: 'Life Timeline tracks the full care journey — from onboarding through milestones, creating a lasting record of progress.' },
];

// ── Platform Modules ──────────────────────────────────────────────────────────
const MODULES = [
  { icon: <Heart className="h-5 w-5" />, color: 'from-rose-500 to-pink-600', title: 'Family Experience Portal', desc: 'Peace of Mind Score™, live care timeline, and photo updates so families always know how Mom is doing.', href: '/solutions/family' },
  { icon: <Users className="h-5 w-5" />, color: 'from-indigo-500 to-blue-600', title: 'Caregiver Workspace', desc: 'GPS visit verification, smart routing, AI shift reports, and digital care checklists for field teams.', href: '/solutions/caregiver' },
  { icon: <Brain className="h-5 w-5" />, color: 'from-violet-500 to-purple-600', title: 'AI Care Copilot', desc: 'Generative visit summaries, behavioral pattern insights, predictive risk alerts, and family-friendly reports.', href: '/dashboard' },
  { icon: <Pill className="h-5 w-5" />, color: 'from-amber-500 to-orange-600', title: 'Medication Intelligence', desc: 'Adherence tracking, refill automation, missed-dose detection, and pharmacy-ready inventory reports.', href: '/dashboard' },
  { icon: <Activity className="h-5 w-5" />, color: 'from-emerald-500 to-teal-600', title: 'Wellness Monitoring', desc: 'Daily vitals trends, nutrition tracking, mood analysis, and 7-day health pattern visualization.', href: '/dashboard' },
  { icon: <BarChart3 className="h-5 w-5" />, color: 'from-cyan-500 to-blue-600', title: 'Operations Console', desc: 'Agency KPIs, staffing forecasts, revenue intelligence, compliance scorecards, and multi-location management.', href: '/dashboard' },
  { icon: <Shield className="h-5 w-5" />, color: 'from-slate-500 to-zinc-600', title: 'Enterprise Security', desc: 'RBAC, MFA, HIPAA audit logs, AES-256 encryption, session management, and SOC 2 Type II controls.', href: '/about' },
  { icon: <Globe className="h-5 w-5" />, color: 'from-teal-500 to-emerald-600', title: 'Multi-Tenant SaaS', desc: 'White-label deployment for enterprise healthcare networks with full organizational hierarchy management.', href: '/about' },
];

// ── Integration logos ─────────────────────────────────────────────────────────
const INTEGRATIONS = [
  { name: 'FHIR R4', color: 'text-sky-400' },
  { name: 'HL7', color: 'text-violet-400' },
  { name: 'EHR / EMR', color: 'text-emerald-400' },
  { name: 'Stripe', color: 'text-indigo-400' },
  { name: 'Twilio', color: 'text-rose-400' },
  { name: 'SendGrid', color: 'text-cyan-400' },
  { name: 'Apple Health', color: 'text-slate-300' },
  { name: 'Google Fit', color: 'text-emerald-400' },
  { name: 'AWS S3', color: 'text-amber-400' },
  { name: 'Google Calendar', color: 'text-blue-400' },
];

// ── Security Features ─────────────────────────────────────────────────────────
const SECURITY = [
  { icon: <Lock className="h-5 w-5" />, title: 'Role-Based Access Control', desc: 'Every user sees only what their role permits — senior, family, caregiver, nurse, physician, admin.' },
  { icon: <Shield className="h-5 w-5" />, title: 'HIPAA Compliance Framework', desc: 'End-to-end encryption, BAA agreements, PHI data handling, breach notification protocols built-in.' },
  { icon: <FileText className="h-5 w-5" />, title: 'Immutable Audit Logs', desc: 'Every action is timestamped and logged — who accessed what, when, and from which device.' },
  { icon: <Zap className="h-5 w-5" />, title: 'MFA & Session Management', desc: 'Multi-factor authentication, session timeouts, device fingerprinting, and anomaly detection.' },
];

// ── Stats ─────────────────────────────────────────────────────────────────────
const STATS = [
  { value: 25000, suffix: '+', label: 'Connected Families', prefix: '' },
  { value: 99, suffix: '.4%', label: 'Medication Adherence', prefix: '' },
  { value: 340, suffix: '+', label: 'Care Agencies', prefix: '' },
  { value: 3, suffix: '.4 hrs', label: 'Saved Per Caregiver / Week', prefix: '' },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { name: 'Dr. Karen Liu', role: 'Medical Director, Pacific Care Group', quote: 'CareBridge AI has completely transformed how our care teams document and communicate. The AI Copilot alone saves each caregiver 45 minutes per shift.', stars: 5 },
  { name: 'Sarah Davis', role: 'Family Member', quote: "I used to call David every day just to know how Mom was doing. Now I open CareBridge and see her entire day — medications, meals, mood, vitals. It's given our family real peace of mind.", stars: 5 },
  { name: 'Mark Chen', role: 'CEO, SunBridge Home Care (12 Locations)', quote: 'We evaluated 6 platforms before choosing CareBridge. The enterprise multi-tenant architecture and compliance tooling is light-years ahead of the competition.', stars: 5 },
];

// ── Life Timeline Feature ─────────────────────────────────────────────────────
const TIMELINE_MILESTONES = [
  { date: 'March 2024', icon: '📋', event: 'Initial Assessment Completed', detail: 'Baseline health profile, medication schedule, and care plan established.' },
  { date: 'April 2024', icon: '🏥', event: 'Care Plan Activated', detail: 'Daily routines, medication schedule, and caregiver assignments deployed.' },
  { date: 'May 2024', icon: '🌿', event: 'Mobility Milestone', detail: 'Completed 50 consecutive daily walks. Physical therapy goals achieved.' },
  { date: 'June 2024', icon: '💊', event: 'Medication Optimized', detail: 'Physician updated care plan following cardiology follow-up. Full adherence maintained.' },
  { date: 'Aug 2024', icon: '👨‍👩‍👧', event: 'Family Visit & Connection', detail: 'Extended family gathering coordinated through the family portal.' },
  { date: 'Oct 2024', icon: '⭐', event: 'Wellness Milestone', detail: "12 months of continuous care coordination. Blood pressure normalized within target range." },
];

export default function Home() {
  const stat1 = useCounter(25000);
  const stat2 = useCounter(340);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950">
      <Header />

      <main className="flex-grow">

        {/* ══════════════════════════════════════════════════════════
            HERO — Enterprise Dark
        ══════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-enterprise-hero min-h-[92vh] flex items-center">
          {/* Ambient glows */}
          <div className="absolute top-0 left-1/4 -z-0 h-[500px] w-[500px] rounded-full bg-primary-600/10 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 -z-0 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-0 h-[600px] w-[600px] rounded-full bg-teal-500/5 blur-[140px]" />

          {/* Dot grid overlay */}
          <div className="absolute inset-0 bg-dot-grid-dark opacity-40" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">

            {/* Platform badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/20 bg-primary-500/8 mb-8">
              <div className="h-1.5 w-1.5 rounded-full bg-primary-400 animate-ping" />
              <span className="text-xs font-bold text-primary-300 uppercase tracking-wider">Enterprise Care Management OS</span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl font-black tracking-tight text-white max-w-5xl mx-auto leading-[1.05]">
              The Care Operating System{' '}
              <span className="block mt-2 gradient-text-enterprise">Built for Enterprise.</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Trusted by Home Care Agencies, Assisted Living Communities, Nursing Homes, Hospice Organizations, and Healthcare Networks to manage the complete care journey — from referral to long-term wellness.
            </p>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {['HIPAA Compliant', 'SOC 2 Type II', 'FHIR R4', 'AES-256 Encrypted', 'HL7 Ready'].map(b => (
                <span key={b} className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-700/50 bg-slate-800/50">
                  <CheckCircle className="h-3 w-3 text-emerald-500" />
                  {b}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 rounded-2xl shadow-2xl shadow-primary-500/25 transition-all hover:-translate-y-0.5 interactive-hover">
                <Zap className="h-5 w-5" />
                See the Platform Live
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white bg-white/8 hover:bg-white/12 border border-white/15 hover:border-white/25 rounded-2xl transition-all">
                Request Enterprise Demo
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            {/* Product preview card */}
            <div className="mt-20 max-w-4xl mx-auto">
              <div className="glass-card-enterprise rounded-3xl p-1 gradient-border">
                <div className="bg-slate-900/80 rounded-[22px] p-6 space-y-4">
                  {/* Fake browser chrome */}
                  <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                    <div className="flex gap-1.5">
                      <div className="h-3 w-3 rounded-full bg-rose-500/70" />
                      <div className="h-3 w-3 rounded-full bg-amber-500/70" />
                      <div className="h-3 w-3 rounded-full bg-emerald-500/70" />
                    </div>
                    <div className="flex-grow h-5 rounded bg-slate-800 mx-4 flex items-center px-3">
                      <span className="text-[10px] text-slate-500">carebridge.ai/dashboard</span>
                    </div>
                  </div>

                  {/* Mock dashboard stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'Active Clients', val: '1,840', icon: '👤', color: 'from-indigo-500/20 to-indigo-600/10', txt: 'text-indigo-400' },
                      { label: 'Med Compliance', val: '99.4%', icon: '💊', color: 'from-emerald-500/20 to-emerald-600/10', txt: 'text-emerald-400' },
                      { label: 'Peace of Mind™', val: '94/100', icon: '❤️', color: 'from-rose-500/20 to-rose-600/10', txt: 'text-rose-400' },
                      { label: 'Active Alerts', val: '3', icon: '🔔', color: 'from-amber-500/20 to-amber-600/10', txt: 'text-amber-400' },
                    ].map(card => (
                      <div key={card.label} className={`p-3 rounded-xl bg-gradient-to-br ${card.color} border border-white/5 text-center`}>
                        <div className="text-xl mb-1">{card.icon}</div>
                        <p className={`text-lg font-black ${card.txt}`}>{card.val}</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{card.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Mock timeline */}
                  <div className="space-y-2">
                    {[
                      { t: '08:02 AM', ev: '💊 Amlodipine 10mg — Administered by David Miller', ok: true },
                      { t: '09:30 AM', ev: '🌿 Morning Garden Walk — 20 min completed', ok: true },
                      { t: '12:15 PM', ev: '🥗 Lunch served — Full portion consumed, appetite excellent', ok: true },
                      { t: '02:00 PM', ev: '❤️ Wellness Check — BP: 124/80 · Mood: Positive · Sleep: 7.5h', ok: true },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/3 border border-white/5">
                        <span className="text-[10px] font-bold text-slate-500 shrink-0 w-16">{item.t}</span>
                        <span className="text-xs text-slate-300 flex-grow">{item.ev}</span>
                        {item.ok && <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            STATS BAR
        ══════════════════════════════════════════════════════════ */}
        <section className="border-y border-slate-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/30">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div ref={stat1.ref} className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 text-center">
              {STATS.map((stat, i) => (
                <div key={i} className="flex flex-col items-center stat-reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
                    {i === 0 ? stat1.value.toLocaleString() : i === 2 ? stat2.value : stat.value}{stat.suffix}
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-slate-500 dark:text-zinc-400">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            WHO IT'S FOR
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-slate-50/50 dark:bg-zinc-900/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest">Built for Healthcare Enterprises</span>
              <h2 className="mt-3 text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                Who CareBridge serves
              </h2>
              <p className="mt-4 text-slate-500 dark:text-zinc-400 font-medium text-lg leading-relaxed">
                One platform purpose-built for every organization delivering professional senior care.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BUYERS.map((buyer, i) => (
                <div key={i} className="group p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 hover:border-primary-300 dark:hover:border-primary-700 shadow-sm hover:shadow-lg hover:shadow-primary-500/8 transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{buyer.icon}</span>
                    {buyer.tag && (
                      <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full ${buyer.tag === 'Enterprise' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300' : 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300'}`}>
                        {buyer.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white mb-2">{buyer.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">{buyer.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            CARE JOURNEY FLOW
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-white dark:bg-zinc-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">End-to-End Platform</span>
              <h2 className="mt-3 text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                The complete care journey,<br />managed in one place.
              </h2>
            </div>

            <div className="relative">
              {/* Connecting line */}
              <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-200 via-primary-400 to-emerald-400 dark:from-primary-900 dark:via-primary-600 dark:to-emerald-700 hidden sm:block" />

              <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8">
                {JOURNEY.map((item, i) => (
                  <div key={i} className={`relative flex gap-5 items-start p-5 rounded-2xl border border-slate-100 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/50 hover:shadow-md transition-shadow ${i % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:mt-10'}`}>
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary-50 to-indigo-50 dark:from-primary-950/50 dark:to-indigo-950/50 border border-primary-100 dark:border-primary-900/40 flex items-center justify-center text-2xl shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-extrabold text-primary-500 dark:text-primary-400 uppercase tracking-widest">Step {item.step}</span>
                      </div>
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">{item.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            PLATFORM MODULES — Bento Grid
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-slate-50/50 dark:bg-zinc-900/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest">Platform Architecture</span>
              <h2 className="mt-3 text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                11 integrated modules.<br />One unified platform.
              </h2>
              <p className="mt-4 text-slate-500 dark:text-zinc-400 font-medium text-lg leading-relaxed">
                Every module is deeply integrated — data flows seamlessly from the caregiver's tablet to the family's phone to the administrator's analytics dashboard.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {MODULES.map((mod, i) => (
                <Link href={mod.href} key={i}
                  className={`group p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${i === 0 || i === 4 ? 'lg:col-span-2' : ''}`}>
                  <div className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-105 transition-transform`}>
                    {mod.icon}
                  </div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white mb-2">{mod.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">{mod.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-bold text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore module <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            AI INTELLIGENCE LAYER
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-enterprise-hero relative overflow-hidden">
          <div className="absolute top-0 right-0 -z-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
          <div className="absolute bottom-0 left-0 -z-0 h-80 w-80 rounded-full bg-indigo-600/10 blur-[100px]" />
          <div className="absolute inset-0 bg-dot-grid-dark opacity-30" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/8">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400 animate-spin" />
                  <span className="text-xs font-bold text-violet-300 uppercase tracking-wider">AI Intelligence Layer</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                  AI that supports caregivers,<br />not replaces them.
                </h2>
                <p className="text-slate-400 font-medium leading-relaxed text-lg">
                  The CareBridge AI Copilot analyzes care data in real time to surface insights, draft documentation, and flag concerns — always surfacing suggestions for human review.
                </p>
                <div className="space-y-3">
                  {[
                    { icon: '📝', text: 'Auto-generate shift summaries from caregiver notes in seconds' },
                    { icon: '🚨', text: 'Detect risk patterns: missed meds + low activity + poor sleep' },
                    { icon: '❤️', text: 'Identify loneliness signals from engagement frequency patterns' },
                    { icon: '📊', text: 'Behavioral insights: "Mary responds best after morning walks"' },
                    { icon: '🔮', text: 'Predictive alerts: refill needed in 5 days, extra visit recommended' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-lg shrink-0">{item.icon}</span>
                      <span className="text-sm font-medium text-slate-300 leading-relaxed">{item.text}</span>
                    </div>
                  ))}
                </div>
                <Link href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-all shadow-lg shadow-violet-500/25">
                  Try the AI Copilot <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* AI Demo Card */}
              <div className="glass-card-enterprise rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-white/8">
                  <div className="h-9 w-9 rounded-xl bg-violet-600/20 border border-violet-500/20 flex items-center justify-center">
                    <Sparkles className="h-4.5 w-4.5 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">AI Care Copilot</p>
                    <p className="text-[10px] text-slate-500">Real-time analysis · Mary Davis</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[10px] text-emerald-400 font-bold">Active</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-emerald-500/8 border border-emerald-500/15">
                    <p className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider mb-1">✓ AI Summary Generated</p>
                    <p className="text-xs text-slate-300 leading-relaxed">Mary had an excellent day. All 3 medications administered on time. Morning walk completed, BP stable at 124/80. Caregiver David reports positive mood and strong appetite at lunch.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/8 border border-amber-500/15">
                    <p className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider mb-1">⚠ Pattern Alert Detected</p>
                    <p className="text-xs text-slate-300 leading-relaxed">Sleep dropped below 6 hrs on 3 of the last 5 nights. Systolic BP correlates with poor sleep. Recommend reviewing evening routine with Dr. Aris at next visit.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-violet-500/8 border border-violet-500/15">
                    <p className="text-[10px] font-extrabold text-violet-400 uppercase tracking-wider mb-1">🔮 Predictive Planning</p>
                    <p className="text-xs text-slate-300 leading-relaxed">Senior Multivitamin stock at 4 pills. Based on daily schedule, refill required by July 8. Family notified. Pharmacy auto-refill request ready.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            LIFE TIMELINE — Signature Feature
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-white dark:bg-zinc-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Timeline visual */}
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 via-emerald-400 to-teal-400 dark:from-primary-700 dark:via-emerald-600 dark:to-teal-700" />
                <div className="space-y-5">
                  {TIMELINE_MILESTONES.map((m, i) => (
                    <div key={i} className="relative flex gap-5 items-start pl-2">
                      <div className="h-10 w-10 rounded-full bg-white dark:bg-zinc-900 border-2 border-primary-300 dark:border-primary-700 flex items-center justify-center text-lg shrink-0 z-10 shadow-sm">
                        {m.icon}
                      </div>
                      <div className="flex-grow p-4 bg-slate-50/70 dark:bg-zinc-900/60 border border-slate-100 dark:border-zinc-800 rounded-2xl hover:shadow-sm transition-shadow">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-xs font-black text-slate-900 dark:text-white">{m.event}</h4>
                          <span className="text-[9px] font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/30 px-2 py-0.5 rounded-full">{m.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">{m.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/8">
                  <Star className="h-3.5 w-3.5 text-emerald-400 fill-emerald-400" />
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Signature Feature</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                  The Life Timeline.<br />
                  <span className="gradient-text-wellness">Your loved one's journey, preserved.</span>
                </h2>
                <p className="text-slate-600 dark:text-zinc-300 font-medium leading-relaxed text-lg">
                  Instead of isolated notes and scattered records, CareBridge builds a beautiful, chronological timeline of the entire care journey — milestones, achievements, health improvements, and family moments.
                </p>
                <div className="space-y-3">
                  {[
                    'Families look back and see real, meaningful progress',
                    'Care teams reference history to spot long-term patterns',
                    'Physicians use it as a clinical longitudinal record',
                    'A lasting legacy of love, care, and coordination',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-slate-700 dark:text-zinc-300">{point}</span>
                    </div>
                  ))}
                </div>
                <Link href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl transition-all shadow-lg shadow-emerald-500/20">
                  See the Life Timeline <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            ENTERPRISE SECURITY
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-slate-50/50 dark:bg-zinc-900/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-black text-rose-600 dark:text-rose-400 uppercase tracking-widest">Enterprise Security</span>
              <h2 className="mt-3 text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                HIPAA-grade security.<br />Built-in, not bolted-on.
              </h2>
              <p className="mt-4 text-slate-500 dark:text-zinc-400 font-medium text-lg leading-relaxed">
                Every data point, message, and record in CareBridge is protected by enterprise-grade security controls from day one.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {SECURITY.map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 space-y-3 hover:shadow-md transition-shadow">
                  <div className="h-10 w-10 rounded-xl bg-slate-900 dark:bg-white/5 text-white dark:text-slate-300 flex items-center justify-center">{item.icon}</div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {['HIPAA Compliant', 'SOC 2 Type II', 'AES-256', 'GDPR Ready', 'BAA Available'].map((badge, i) => (
                <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 text-center">
                  <CheckCircle className="h-6 w-6 text-emerald-500" />
                  <span className="text-xs font-extrabold text-slate-700 dark:text-zinc-300 uppercase tracking-wider">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            INTEGRATIONS
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-white dark:bg-zinc-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest">Integration Ecosystem</span>
              <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Connects with the tools your team already uses.
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {INTEGRATIONS.map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-200/60 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-primary-300 dark:hover:border-primary-700 shadow-sm hover:shadow-md transition-all">
                  <Globe className={`h-4 w-4 ${item.color}`} />
                  <span className="text-sm font-bold text-slate-700 dark:text-zinc-300">{item.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-slate-50 dark:bg-zinc-900/50 border border-slate-200/60 dark:border-zinc-800 text-center max-w-2xl mx-auto">
              <p className="text-sm font-bold text-slate-600 dark:text-zinc-300">
                <span className="text-primary-600 dark:text-primary-400">FHIR R4 API</span> ready for EHR/EMR integration. Plug CareBridge into your existing Epic, Cerner, or Athena workflow.
              </p>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            MULTI-TENANT ARCHITECTURE
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-slate-50/50 dark:bg-zinc-900/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/8">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Multi-Tenant SaaS</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                  Scale across your entire<br />care network.
                </h2>
                <p className="text-slate-600 dark:text-zinc-300 font-medium leading-relaxed text-lg">
                  CareBridge's enterprise multi-tenant architecture lets healthcare groups manage multiple agencies, campuses, or care teams from a single unified Operations Console — with full data isolation between tenants.
                </p>
                <div className="space-y-2 text-sm">
                  {[
                    { label: 'Healthcare Group (Root)', icon: '🏢', color: 'text-primary-600 dark:text-primary-400' },
                    { label: '↳ Agency A — San Francisco', icon: '🏠', color: 'text-indigo-600 dark:text-indigo-400', indent: true },
                    { label: '↳ Agency B — Oakland', icon: '🏠', color: 'text-indigo-600 dark:text-indigo-400', indent: true },
                    { label: '↳ Agency C — San Jose', icon: '🏠', color: 'text-indigo-600 dark:text-indigo-400', indent: true },
                    { label: '↳ Staff, Families, Patients (all isolated)', icon: '👥', color: 'text-slate-500 dark:text-zinc-400', indent: true },
                  ].map((item, i) => (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 ${item.indent ? 'ml-6' : ''}`}>
                      <span className="text-lg">{item.icon}</span>
                      <span className={`font-semibold ${item.color}`}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { icon: <Building2 className="h-5 w-5 text-indigo-400" />, title: 'Full Data Isolation', desc: "Each tenant's data is cryptographically isolated. No cross-tenant data leakage, ever." },
                  { icon: <Globe className="h-5 w-5 text-teal-400" />, title: 'White-Label Ready', desc: 'Deploy CareBridge under your brand with custom domain, logo, and color palette.' },
                  { icon: <TrendingUp className="h-5 w-5 text-emerald-400" />, title: 'Centralized Analytics', desc: 'Aggregate KPIs across all locations from the root Operations Console.' },
                  { icon: <Lock className="h-5 w-5 text-rose-400" />, title: 'Granular Permissions', desc: 'Admin, supervisor, caregiver, family — each role sees only what they need.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-zinc-800 flex items-center justify-center shrink-0">{item.icon}</div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900 dark:text-white">{item.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            TESTIMONIALS
        ══════════════════════════════════════════════════════════ */}
        <section className="py-24 bg-white dark:bg-zinc-950">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-widest">Trusted Voices</span>
              <h2 className="mt-3 text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                What care leaders are saying.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 space-y-4 hover:shadow-lg transition-shadow">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, si) => (
                      <Star key={si} className="h-4 w-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-medium italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <p className="text-sm font-black text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            FINAL ENTERPRISE CTA
        ══════════════════════════════════════════════════════════ */}
        <section className="relative py-24 bg-enterprise-hero overflow-hidden">
          <div className="absolute inset-0 bg-dot-grid-dark opacity-30" />
          <div className="absolute top-0 left-1/3 -z-0 h-80 w-80 rounded-full bg-primary-600/10 blur-[100px]" />
          <div className="absolute bottom-0 right-1/3 -z-0 h-80 w-80 rounded-full bg-indigo-600/10 blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/20 bg-primary-500/8 mb-8">
              <Sparkles className="h-3.5 w-3.5 text-primary-400" />
              <span className="text-xs font-bold text-primary-300 uppercase tracking-wider">Ready to Transform Your Care Organization?</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight">
              Start your enterprise<br />care journey today.
            </h2>
            <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto font-medium leading-relaxed">
              Join 340+ care organizations already running on CareBridge AI. Fully functional demo available immediately — no credit card required.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 rounded-2xl shadow-2xl shadow-primary-500/30 transition-all hover:-translate-y-0.5 interactive-hover">
                <Zap className="h-5 w-5" />
                Launch Live Platform
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white bg-white/8 hover:bg-white/12 border border-white/15 hover:border-white/25 rounded-2xl transition-all">
                Request Enterprise Demo
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <p className="mt-6 text-xs text-slate-600 font-semibold">
              HIPAA Compliant · SOC 2 Type II · AES-256 Encrypted · FHIR R4 Ready
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
