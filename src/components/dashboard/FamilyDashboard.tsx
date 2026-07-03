'use client';

import React, { useState, useEffect } from 'react';
import { useCareData } from '@/context/CareDataContext';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  Heart, Pill, Activity, Calendar, FileText, ShieldAlert, CreditCard,
  MessageSquare, Send, Plus, Trash2, CheckCircle, AlertTriangle, MapPin,
  Clock, Download, AlertCircle, Sparkles, Brain, Film, Users, TrendingUp,
  Phone, Video, Award
} from 'lucide-react';

// New AI-powered tabs
import AICareSummaryTab from './AICareSummaryTab';
import SafetyIntelligenceTab from './SafetyIntelligenceTab';
import CareTimelineTab from './CareTimelineTab';
import FamilyCollaborationTab from './FamilyCollaborationTab';
import CareInsightsTab from './CareInsightsTab';

interface PortalProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

// ── Mini Peace of Mind ring for overview sidebar ──────────────────────────────
function MiniScoreRing({ score }: { score: number }) {
  const [animated, setAnimated] = useState(0);
  const size = 80; const sw = 8; const r = (size - sw) / 2;
  const circ = r * 2 * Math.PI;
  const offset = circ - (animated / 100) * circ;
  useEffect(() => { const t = setTimeout(() => setAnimated(score), 200); return () => clearTimeout(t); }, [score]);
  const color = score >= 85 ? '#10b981' : score >= 70 ? '#8b5cf6' : '#f59e0b';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={sw} className="text-slate-100 dark:text-zinc-800" stroke="currentColor" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={sw}
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.2s ease' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-black text-slate-900 dark:text-white">{animated}</span>
      </div>
    </div>
  );
}

export default function FamilyDashboard({ activeTab, setActiveTab }: PortalProps) {
  const {
    selectedSenior, selectedSeniorUser, medications, medicationLogs,
    dailyWellness, appointments, carePlans, careNotes, messages,
    documents, payments, notifications, sendMessage, addAppointment,
    deleteAppointment, refillMedication, addAuditLog
  } = useCareData();

  const [mounted, setMounted] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [aptForm, setAptForm] = useState({ title: '', description: '', date: '', time: '', type: 'MEDICAL' as const });
  const [aptOpen, setAptOpen] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const familyMessages = messages.filter(m => m.channel === 'family-mary');

  const getTimelineItems = () => {
    const items: Array<{ id: string; type: string; title: string; time: string; details: string; status?: string; author?: string }> = [];
    medicationLogs.forEach(log => {
      const medName = medications.find(m => m.id === log.medicationId)?.name || 'Medication';
      items.push({ id: log.id, type: 'MED', title: 'Medication Administered', time: log.timestamp, details: `${medName} logged as ${log.status.toLowerCase()} by ${log.loggedBy}`, status: log.status });
    });
    dailyWellness.forEach(log => {
      items.push({ id: log.id, type: 'WELLNESS', title: 'Wellness Check-in Submitted', time: new Date(log.date).toISOString(), details: `Mood: ${log.mood} | Sleep: ${log.sleepHours} hrs | Hydration: ${log.hydrationMl}ml | BP: ${log.systolicBP}/${log.diastolicBP}`, status: log.mood });
    });
    careNotes.forEach(note => {
      items.push({ id: note.id, type: 'NOTE', title: 'Caregiver Note Uploaded', time: note.date, details: note.content, author: 'David Miller (CNA)' });
    });
    return items.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  };

  const timelineItems = getTimelineItems();
  const today = new Date().toISOString().split('T')[0];
  const totalMedsToday = medications.length;
  const takenMedsToday = medications.filter(m => {
    return medicationLogs.some(log => log.medicationId === m.id && log.timestamp.startsWith(today) && log.status === 'TAKEN');
  }).length;
  const compliancePercent = totalMedsToday > 0 ? Math.round((takenMedsToday / totalMedsToday) * 100) : 100;

  // Peace of Mind Score (used in overview sidebar)
  const lw = [...dailyWellness].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  const lastNote = careNotes[careNotes.length - 1];
  const medScore = totalMedsToday > 0 ? (takenMedsToday / totalMedsToday) * 30 : 30;
  const moodScore = !lw ? 12 : lw.mood === 'Positive' ? 25 : lw.mood === 'Neutral' ? 16 : 6;
  const visitScore = lastNote ? 20 : 8;
  const hydScore = !lw ? 8 : lw.hydrationMl >= 1400 ? 15 : lw.hydrationMl >= 1000 ? 10 : 4;
  const sleepScore = !lw ? 5 : lw.sleepHours >= 7.5 ? 10 : lw.sleepHours >= 6 ? 7 : 3;
  const peaceScore = Math.min(100, Math.round(medScore + moodScore + visitScore + hydScore + sleepScore));

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendMessage('family-mary', chatInput);
    setChatInput('');
  };

  const handleAddApt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aptForm.title || !aptForm.date || !aptForm.time) return;
    addAppointment({ seniorId: 'senior-mary', title: aptForm.title, description: aptForm.description, date: new Date(`${aptForm.date}T${aptForm.time}`).toISOString(), type: aptForm.type, status: 'SCHEDULED' });
    setAptOpen(false);
    setAptForm({ title: '', description: '', date: '', time: '', type: 'MEDICAL' });
  };

  const chartData = dailyWellness.slice().reverse().map(log => ({
    name: new Date(log.date).toLocaleDateString([], { month: 'short', day: 'numeric' }),
    BP_Systolic: log.systolicBP, BP_Diastolic: log.diastolicBP,
    HeartRate: log.heartRate, Hydration: log.hydrationMl, Sleep: log.sleepHours,
  }));

  // Medication intelligence: weekly missed doses
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
  const weeklyLogs = medicationLogs.filter(l => new Date(l.timestamp) >= weekAgo);
  const weeklyMissed = weeklyLogs.filter(l => l.status === 'MISSED').length;
  const weeklyTaken = weeklyLogs.filter(l => l.status === 'TAKEN').length;
  const weeklyAdherence = weeklyLogs.length > 0 ? Math.round((weeklyTaken / weeklyLogs.length) * 100) : 100;
  const lowStockMeds = medications.filter(m => m.seniorId === 'senior-mary' && m.stock <= m.refillAlertAt);

  const tabs = [
    { id: 'overview',       name: 'Activity Feed',         icon: <Clock className="h-4 w-4" /> },
    { id: 'ai-summary',     name: 'AI Daily Summary',      icon: <Sparkles className="h-4 w-4" /> },
    { id: 'safety',         name: 'Safety Intelligence',   icon: <ShieldAlert className="h-4 w-4" /> },
    { id: 'timeline',       name: 'Live Care Timeline',    icon: <Film className="h-4 w-4" /> },
    { id: 'collaboration',  name: 'Family Collaboration',  icon: <Users className="h-4 w-4" /> },
    { id: 'insights',       name: 'Care Insights',         icon: <Brain className="h-4 w-4" /> },
    { id: 'meds',           name: 'Medications',           icon: <Pill className="h-4 w-4" /> },
    { id: 'wellness',       name: 'Wellness Trends',       icon: <Activity className="h-4 w-4" /> },
    { id: 'schedule',       name: 'Appointments & Calendar', icon: <Calendar className="h-4 w-4" /> },
    { id: 'telehealth',     name: 'Telehealth Call',       icon: <Video className="h-4 w-4" /> },
    { id: 'life-timeline',  name: 'Life Journey',          icon: <Award className="h-4 w-4" /> },
    { id: 'chat',           name: 'Secure Messenger',      icon: <MessageSquare className="h-4 w-4" /> },
    { id: 'vault',          name: 'Documents Vault',       icon: <FileText className="h-4 w-4" /> },
    { id: 'emergency',      name: 'Emergency Center',      icon: <ShieldAlert className="h-4 w-4" /> },
    { id: 'billing',        name: 'Billing & Invoice',     icon: <CreditCard className="h-4 w-4" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 flex-grow">

      {/* Patient info banner */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-slate-100 dark:bg-zinc-850 flex items-center justify-center text-3xl select-none">👵</div>
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">Mary Davis (Mom)</h1>
            <p className="text-xs text-slate-500 dark:text-zinc-500 font-semibold mt-0.5">
              DOB: May 14, 1942 (84 yrs) • Allergies: Penicillin, Strawberries
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col text-right">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase">Today&apos;s Meds</span>
            <span className={`text-xs font-bold mt-0.5 px-2.5 py-1 rounded-full ${
              compliancePercent >= 100
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-450'
                : 'bg-amber-50 text-amber-800 dark:bg-amber-950/25 dark:text-amber-400'
            }`}>
              {compliancePercent}% ({takenMedsToday}/{totalMedsToday} taken)
            </span>
          </div>
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase">Primary Caregiver</span>
            <span className="text-xs font-bold mt-0.5 text-slate-700 dark:text-zinc-300">David Miller (CNA)</span>
          </div>
          {/* Quick Peace of Mind badge */}
          <div className="hidden lg:flex flex-col items-center text-center">
            <span className="text-[10px] text-slate-400 font-extrabold uppercase mb-1">Peace of Mind</span>
            <MiniScoreRing score={peaceScore} />
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="border-b border-slate-200 dark:border-zinc-800 flex overflow-x-auto gap-1 pb-px scrollbar-none">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3.5 py-3 text-[11px] font-bold rounded-t-xl shrink-0 transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'text-primary-650 dark:text-primary-400 border-b-2 border-primary-500 dark:border-primary-400 bg-white/50 dark:bg-zinc-900/50'
                : 'text-slate-500 hover:text-slate-800 dark:text-zinc-450 dark:hover:text-white'
            }`}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.name}</span>
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <div className="grid grid-cols-1">

        {/* NEW: AI Daily Summary */}
        {activeTab === 'ai-summary' && <AICareSummaryTab />}

        {/* NEW: Safety Intelligence */}
        {activeTab === 'safety' && <SafetyIntelligenceTab />}

        {/* NEW: Live Care Timeline */}
        {activeTab === 'timeline' && <CareTimelineTab />}

        {/* NEW: Family Collaboration */}
        {activeTab === 'collaboration' && <FamilyCollaborationTab />}

        {/* NEW: Care Insights */}
        {activeTab === 'insights' && <CareInsightsTab />}

        {/* NEW: Telehealth Call */}
        {activeTab === 'telehealth' && (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-zinc-900">
                <span className="p-3 bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-450 rounded-2xl">
                  <Video className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Telehealth Video Consultations</h2>
                  <p className="text-xs text-slate-500 font-medium">HIPAA-compliant secure consultations with caregivers & doctors</p>
                </div>
              </div>

              {/* Call Simulation Panel */}
              <div className="p-6 bg-slate-900 rounded-2xl text-white text-center space-y-4">
                <div className="h-44 bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden">
                  <span className="text-4xl">👵</span>
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 rounded text-[10px] font-bold">Mary Davis (Residence Room)</div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-emerald-500 rounded text-[9px] font-extrabold uppercase animate-pulse">Live Feed</div>
                </div>
                <div className="flex justify-center gap-3">
                  <button onClick={() => alert('Starting HIPAA-compliant Telehealth call...')} className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 font-bold rounded-xl text-xs cursor-pointer">
                    Start Video Consultation
                  </button>
                  <button onClick={() => alert('Sharing screen with Dr. Katherine Aris...')} className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 font-bold rounded-xl text-xs cursor-pointer border border-white/10">
                    Screen Share Care Plan
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Scheduled Conferences</h3>
                <div className="p-4 bg-slate-50 dark:bg-zinc-950 border border-slate-150 dark:border-zinc-900 rounded-2xl flex justify-between items-center text-xs">
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 dark:text-white">Cardiology Progress Review</h4>
                    <p className="text-[10px] text-slate-455 font-semibold">With Dr. Katherine Aris & Sarah Davis (Daughter)</p>
                  </div>
                  <span className="text-primary-650 font-black">Tomorrow 10:30 AM</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* NEW: Life Timeline Milestone View */}
        {activeTab === 'life-timeline' && (
          <div className="space-y-6 max-w-3xl mx-auto bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 p-6 rounded-3xl shadow-sm">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-zinc-900">
              <Award className="h-5 w-5 text-emerald-500" />
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">Mary&apos;s Care Journey Milestones</h2>
                <p className="text-xs text-slate-500">Milestone timeline tracking recovery, stability, and accomplishments</p>
              </div>
            </div>
            <div className="relative pl-6 border-l-2 border-slate-200 dark:border-zinc-800 space-y-8">
              {[
                { date: 'June 2026', icon: '🏆', title: 'Walk Consistency Award', details: 'Mary has completed 20 garden walks this month. Displayed strong stamina levels and mood!' },
                { date: 'May 2026', icon: '🩺', title: 'Cardiologist Checkup Sync', details: 'Vitals verified stable. Daily medication schedule optimized with Amlodipine.' },
                { date: 'April 2026', icon: '🧠', title: 'Cognitive Stretch Routine Set', details: 'Established early memory word exercises. Mary responds with high engagement levels.' },
                { date: 'March 2026', icon: '👵', title: 'Welcome to CareBridge AI', details: 'Onboarding completed. Care plan mapped, emergency direct contacts confirmed.' },
              ].map((m, i) => (
                <div key={i} className="relative">
                  {/* Dot */}
                  <div className="absolute -left-9 top-1.5 h-6 w-6 rounded-full bg-white dark:bg-zinc-900 border-2 border-primary-500 flex items-center justify-center text-xs select-none">
                    {m.icon}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{m.date}</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{m.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 font-semibold leading-relaxed">{m.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── EXISTING: Activity Feed (enhanced with Peace of Mind) ── */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            <div className="lg:col-span-8 space-y-6">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Daily Care Feed & Logs</h2>
              <div className="space-y-4 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200 dark:before:bg-zinc-800">
                {timelineItems.map(item => (
                  <div key={item.id} className="relative pl-12 flex gap-4">
                    <div className={`absolute left-2.5 top-0.5 h-7 w-7 rounded-full flex items-center justify-center ring-4 ring-slate-50 dark:ring-zinc-950 text-xs shrink-0 select-none ${
                      item.type === 'MED' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                      : item.type === 'WELLNESS' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}>
                      {item.type === 'MED' ? '💊' : item.type === 'WELLNESS' ? '❤️' : '📝'}
                    </div>
                    <div className="flex-grow p-4 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800 rounded-2xl shadow-sm space-y-1">
                      <div className="flex justify-between items-center gap-1.5">
                        <h4 className="text-xs font-black text-slate-900 dark:text-white">{item.title}</h4>
                        <span className="text-[10px] text-slate-400 dark:text-zinc-550">
                          {new Date(item.time).toLocaleDateString()} at {new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-semibold">{item.details}</p>
                      {item.author && (
                        <span className="text-[9px] text-primary-600 dark:text-primary-400 font-extrabold uppercase block mt-1">Posted by: {item.author}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar: Peace of Mind + GPS */}
            <div className="lg:col-span-4 space-y-5">
              {/* Peace of Mind mini card */}
              <div className="p-5 bg-gradient-to-br from-purple-50/80 to-indigo-50/60 dark:from-purple-950/20 dark:to-indigo-950/15 border border-purple-200/40 dark:border-purple-900/30 rounded-3xl space-y-4">
                <h3 className="text-xs font-extrabold text-purple-700 dark:text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" /> Peace of Mind Score™
                </h3>
                <div className="flex items-center gap-4">
                  <MiniScoreRing score={peaceScore} />
                  <div>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">{peaceScore}<span className="text-sm text-slate-400 font-semibold">/100</span></p>
                    <p className={`text-xs font-bold mt-0.5 ${peaceScore >= 85 ? 'text-emerald-600 dark:text-emerald-400' : peaceScore >= 70 ? 'text-indigo-600 dark:text-indigo-400' : 'text-amber-600 dark:text-amber-400'}`}>
                      {peaceScore >= 85 ? '✓ Excellent' : peaceScore >= 70 ? '◐ Good' : '⚠ Monitor'}
                    </p>
                    <button onClick={() => setActiveTab('ai-summary')} className="text-[10px] font-extrabold text-primary-600 dark:text-primary-400 hover:underline mt-1 block cursor-pointer">
                      View full summary →
                    </button>
                  </div>
                </div>
              </div>

              {/* Live GPS Verification */}
              <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4">
                <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-widest flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-emerald-500 animate-bounce" /> Live GPS Verification
                </h3>
                <div className="h-40 bg-slate-100 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl relative overflow-hidden flex flex-col justify-center items-center text-center p-4">
                  <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                  <div className="h-10 w-10 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center animate-pulse z-10">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="z-10 mt-3">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Mary Davis Residence</h4>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-450 font-extrabold mt-0.5 flex items-center gap-1 justify-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Caregiver Checked In (David M.)
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-zinc-900/40 p-3 rounded-xl border border-slate-100 dark:border-zinc-850/80 text-[10px] font-semibold text-slate-500 dark:text-zinc-400 space-y-2">
                  <div className="flex justify-between"><span>Check-in Time:</span><span className="text-slate-800 dark:text-zinc-250 font-extrabold">08:02 AM Today</span></div>
                  <div className="flex justify-between"><span>GPS Coordinates:</span><span className="text-slate-800 dark:text-zinc-250 font-extrabold">37.7749° N, 122.4194° W</span></div>
                  <div className="flex justify-between"><span>Device Verified:</span><span className="text-emerald-600 font-extrabold">Authenticated Mobile IP</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── EXISTING: Medications (enhanced with Intelligence) ── */}
        {activeTab === 'meds' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">Active Prescriptions Schedule</h2>
                <p className="text-xs text-slate-500">Monitor stock levels, dosage times, and request refills</p>
              </div>
            </div>

            {/* ── Medication Intelligence Section (NEW) ── */}
            <div className="p-6 bg-gradient-to-br from-indigo-50/80 to-purple-50/60 dark:from-indigo-950/20 dark:to-purple-950/15 border border-indigo-200/40 dark:border-indigo-900/30 rounded-3xl space-y-5">
              <div className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-xs font-extrabold text-indigo-800 dark:text-indigo-300 uppercase tracking-wider">Medication Intelligence</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Weekly Adherence', value: `${weeklyAdherence}%`, ok: weeklyAdherence >= 90, icon: '📊' },
                  { label: 'Doses Taken', value: weeklyTaken.toString(), ok: true, icon: '✅' },
                  { label: 'Missed This Week', value: weeklyMissed.toString(), ok: weeklyMissed === 0, icon: weeklyMissed > 0 ? '⚠️' : '✓' },
                  { label: 'Low Stock Alerts', value: lowStockMeds.length.toString(), ok: lowStockMeds.length === 0, icon: lowStockMeds.length > 0 ? '🔴' : '✓' },
                ].map(stat => (
                  <div key={stat.label} className={`p-4 rounded-2xl border text-center space-y-1.5 ${stat.ok ? 'bg-emerald-50/60 border-emerald-200/60 dark:bg-emerald-950/15 dark:border-emerald-800/40' : 'bg-amber-50/60 border-amber-200/60 dark:bg-amber-950/15 dark:border-amber-800/40'}`}>
                    <div className="text-xl">{stat.icon}</div>
                    <p className={`text-lg font-black ${stat.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>{stat.value}</p>
                    <p className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-zinc-500 tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>
              {lowStockMeds.length > 0 && (
                <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 rounded-2xl flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                  <div>
                    <p className="text-xs font-black text-amber-900 dark:text-amber-300">Refill Alert: {lowStockMeds.map(m => m.name).join(', ')}</p>
                    <p className="text-[10px] font-medium text-amber-700/80 dark:text-amber-400/80 mt-0.5">Stock is critically low — request a refill immediately to avoid a missed dose.</p>
                  </div>
                </div>
              )}
              {weeklyMissed > 0 && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 rounded-2xl flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
                  <div>
                    <p className="text-xs font-black text-rose-900 dark:text-rose-300">Missed Dose History: {weeklyMissed} missed this week</p>
                    <p className="text-[10px] font-medium text-rose-700/80 dark:text-rose-400/80 mt-0.5">Trend needs attention. Review schedule with caregiver or doctor to prevent missed doses.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Medication Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {medications.map(med => {
                const isLow = med.stock <= med.refillAlertAt;
                return (
                  <div key={med.id} className={`p-6 bg-white dark:bg-zinc-900 border rounded-3xl space-y-5 flex flex-col justify-between ${isLow ? 'border-amber-400 shadow-amber-500/5' : 'border-slate-200/60 dark:border-zinc-800'}`}>
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-2xl">💊</span>
                        {isLow ? (
                          <span className="flex items-center gap-1 text-[9px] font-black bg-amber-100 text-amber-850 dark:bg-amber-950 dark:text-amber-300 px-2 py-0.5 rounded-full">
                            <AlertTriangle className="h-3 w-3" /> Low Stock ({med.stock} left)
                          </span>
                        ) : (
                          <span className="text-[9px] font-black bg-slate-100 text-slate-500 dark:bg-zinc-850 dark:text-zinc-400 px-2 py-0.5 rounded-full">Stock: {med.stock} pills</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-black text-slate-900 dark:text-white">{med.name}</h3>
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-zinc-500">Dosage: {med.dosage} • {med.frequency}</p>
                      </div>
                      {med.instructions && (
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 bg-slate-50 dark:bg-zinc-950 p-2.5 rounded-xl border border-slate-100 dark:border-zinc-900">{med.instructions}</p>
                      )}
                    </div>
                    <button onClick={() => refillMedication(med.id, 30)}
                      className="w-full py-2 bg-slate-50 hover:bg-primary-50 hover:text-primary-700 text-slate-700 font-bold rounded-xl text-xs border border-slate-200 hover:border-primary-250 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-primary-950/20 dark:hover:text-primary-300 dark:border-zinc-700 cursor-pointer transition-colors">
                      Request 30-Day Refill
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── EXISTING: Wellness Trends ── */}
        {activeTab === 'wellness' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">Wellness Trends & Metrics</h2>
              <p className="text-xs text-slate-500">Weekly tracking of blood pressure, sleep cycles, and fluid hydration levels</p>
            </div>
            {mounted ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4">
                  <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Blood Pressure (mmHg)</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} domain={[60, 160]} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="BP_Systolic" stroke="#f43f5e" strokeWidth={2} name="Systolic" activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="BP_Diastolic" stroke="#3b82f6" strokeWidth={2} name="Diastolic" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4">
                  <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Daily Hydration Log (ml)</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 10 }} />
                        <Bar dataKey="Hydration" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Water Intake (ml)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-xs text-slate-400">Loading charts…</div>
            )}
          </div>
        )}

        {/* ── EXISTING: Schedule ── */}
        {activeTab === 'schedule' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-base font-black text-slate-900 dark:text-white">Scheduled Appointments</h2>
                <button onClick={() => setAptOpen(true)} className="flex items-center gap-1.5 px-3.5 py-2 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer">
                  <Plus className="h-3.5 w-3.5" /> Book Appointment
                </button>
              </div>
              <div className="space-y-3">
                {appointments.filter(a => a.seniorId === 'senior-mary').map(apt => (
                  <div key={apt.id} className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800 rounded-2xl flex justify-between items-center shadow-sm">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl mt-0.5">{apt.type === 'MEDICAL' ? '🏥' : apt.type === 'THERAPY' ? '🧘' : '🚗'}</span>
                      <div>
                        <span className="text-[9px] font-extrabold uppercase bg-slate-100 dark:bg-zinc-850 px-2 py-0.5 rounded-md text-slate-500">{apt.type}</span>
                        <h4 className="text-sm font-black text-slate-900 dark:text-white mt-1.5">{apt.title}</h4>
                        <p className="text-[11px] text-slate-400 dark:text-zinc-550 leading-relaxed mt-0.5">{apt.description}</p>
                        <div className="flex items-center gap-4 text-[10px] text-slate-500 mt-2 font-bold">
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(apt.date).toLocaleDateString()}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(apt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => deleteAppointment(apt.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-all cursor-pointer" title="Cancel">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            {aptOpen ? (
              <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-slate-250 dark:border-zinc-800 rounded-3xl shadow-lg space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-zinc-900">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">Schedule Booking</h3>
                  <button onClick={() => setAptOpen(false)} className="text-[10px] text-slate-400 font-extrabold hover:text-slate-600">Close</button>
                </div>
                <form onSubmit={handleAddApt} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Appointment Title</label>
                    <input type="text" required value={aptForm.title} onChange={e => setAptForm({ ...aptForm, title: e.target.value })} placeholder="e.g. Cardiologist Checkup" className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Description</label>
                    <textarea value={aptForm.description} onChange={e => setAptForm({ ...aptForm, description: e.target.value })} placeholder="Special instructions…" className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Date</label>
                      <input type="date" required value={aptForm.date} onChange={e => setAptForm({ ...aptForm, date: e.target.value })} className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white" />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Time</label>
                      <input type="time" required value={aptForm.time} onChange={e => setAptForm({ ...aptForm, time: e.target.value })} className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-850 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Visit Type</label>
                    <select value={aptForm.type} onChange={e => setAptForm({ ...aptForm, type: e.target.value as any })} className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-850 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white">
                      <option value="MEDICAL">Clinical Medical visit</option>
                      <option value="THERAPY">Recreational / Physical Therapy</option>
                      <option value="TRANSPORT">Transit Transport</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full py-2.5 bg-primary-650 hover:bg-primary-600 text-white font-bold rounded-xl shadow-sm text-xs cursor-pointer">Confirm Booking</button>
                </form>
              </div>
            ) : (
              <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4 shadow-sm">
                <h3 className="text-xs font-extrabold text-slate-455 uppercase tracking-widest">Shared Family Calendar</h3>
                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
                    <span key={idx}>{d}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold">
                  {Array.from({ length: 30 }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const isToday = dayNum === 3;
                    const hasApt = dayNum === 4 || dayNum === 11 || dayNum === 18;
                    const duty = dayNum % 7 === 6 || dayNum % 7 === 0 ? 'Family' : 'David M.';
                    return (
                      <div
                        key={idx}
                        className={`p-1.5 sm:p-2 rounded-lg relative flex flex-col items-center justify-between min-h-[44px] ${
                          isToday
                            ? 'bg-primary-600 text-white font-bold'
                            : hasApt
                            ? 'bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/50'
                            : 'bg-slate-50 dark:bg-zinc-950 text-slate-800 dark:text-zinc-200'
                        }`}
                        title={`Duty: ${duty}`}
                      >
                        <span>{dayNum}</span>
                        {hasApt && <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />}
                        <span className={`text-[7px] font-medium leading-none ${isToday ? 'text-white' : 'text-slate-400'}`}>
                          {duty === 'Family' ? '🏠' : '🩺'}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl text-[10px] text-slate-500 font-semibold space-y-2 border border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-indigo-500" />
                    <span>Clinical Appointments</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🩺 David M. (Caregiver) Mon–Fri</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span>🏠 Family Support Weekends</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── EXISTING: Messenger ── */}
        {activeTab === 'chat' && (
          <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl max-w-3xl mx-auto space-y-4 shadow-sm">
            <div className="pb-3 border-b border-slate-100 dark:border-zinc-900">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Family Support Messenger</h2>
              <p className="text-[11px] text-slate-500">Authorized thread between Sarah (Daughter) and Caregiver David</p>
            </div>
            <div className="h-80 overflow-y-auto space-y-4 p-2 bg-slate-50/50 dark:bg-zinc-950 rounded-2xl border border-slate-100 dark:border-zinc-900">
              {familyMessages.map(msg => {
                const isMe = msg.senderRole === 'FAMILY';
                return (
                  <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-1.5 text-[9px] text-slate-450 font-bold mb-1 px-1">
                      <span>{msg.senderName}</span><span>•</span>
                      <span className="uppercase text-primary-500">{msg.senderRole}</span>
                    </div>
                    <div className={`max-w-[75%] p-3 rounded-2xl text-xs font-semibold leading-relaxed ${isMe ? 'bg-primary-600 text-white rounded-tr-none' : 'bg-white text-slate-800 dark:bg-zinc-900 dark:text-zinc-200 rounded-tl-none border border-slate-200/60 dark:border-zinc-800/80'}`}>
                      {msg.content}
                    </div>
                    <span className="text-[8px] text-slate-400 mt-1 px-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}
            </div>
            <form onSubmit={handleSendChat} className="flex gap-2">
              <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Type message to David…"
                className="flex-grow px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50 dark:bg-zinc-900 text-xs focus:outline-none" />
              <button type="submit" className="p-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl cursor-pointer">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* ── EXISTING: Documents Vault ── */}
        {activeTab === 'vault' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">Mom&apos;s Documents Vault</h2>
              <p className="text-xs text-slate-500">Secure clinical, labs, insurance, and care plan reports</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {documents.filter(d => d.seniorId === 'senior-mary').map(doc => (
                <div key={doc.id} className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl flex justify-between items-start shadow-sm">
                  <div className="space-y-3">
                    <div className="h-10 w-10 bg-indigo-50 dark:bg-zinc-850 text-indigo-650 flex items-center justify-center rounded-xl">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 dark:text-white leading-normal">{doc.title}</h4>
                      <span className="text-[9px] font-extrabold uppercase bg-indigo-100 text-indigo-850 dark:bg-indigo-950 dark:text-indigo-400 px-2 py-0.5 rounded-full mt-1.5 inline-block">{doc.category}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 block font-semibold">Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}</span>
                  </div>
                  <a href="#" onClick={e => { e.preventDefault(); alert('File download simulator: document details decrypted safely!'); }}
                    className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-xl" title="Download">
                    <Download className="h-4.5 w-4.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── ENHANCED: Emergency Center ── */}
        {activeTab === 'emergency' && (
          <div className="space-y-6 max-w-3xl mx-auto">
            {/* One-click Emergency Mode Button */}
            <div className="p-6 bg-gradient-to-br from-rose-500 to-rose-700 rounded-3xl text-white text-center space-y-3 shadow-xl">
              <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <Phone className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-black">Emergency Mode</h2>
              <p className="text-rose-200 text-sm font-medium">One tap to share Mary's emergency info with first responders</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                {[
                  { label: 'Call 911', icon: '📞' },
                  { label: 'Alert Caregiver', icon: '👨‍⚕️' },
                  { label: 'Call Family', icon: '👩' },
                  { label: 'Share Med Info', icon: '💊' },
                ].map(btn => (
                  <button key={btn.label} onClick={() => alert(`Emergency action: ${btn.label}`)}
                    className="p-3 bg-white/15 hover:bg-white/25 rounded-2xl text-center space-y-1 cursor-pointer transition-colors border border-white/20">
                    <span className="text-xl">{btn.icon}</span>
                    <p className="text-[10px] font-extrabold">{btn.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Emergency Medical Info */}
            <div className="p-8 bg-rose-50/40 dark:bg-rose-950/10 border-2 border-rose-200 dark:border-rose-900/60 rounded-3xl space-y-6 shadow-sm">
              <div className="flex items-center gap-3 pb-3 border-b border-rose-200/60 dark:border-rose-900/40">
                <span className="h-12 w-12 rounded-full bg-rose-100 dark:bg-rose-950 flex items-center justify-center text-rose-600 animate-pulse">
                  <ShieldAlert className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-black text-rose-900 dark:text-rose-455">Emergency Medical Center</h2>
                  <p className="text-xs text-rose-700/80">Immediate data retrieval for paramedics and clinicians</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs leading-normal">
                <div className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl space-y-2">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider block">Critical Allergies</span>
                  <p className="font-extrabold text-red-600 dark:text-red-400 text-sm">{selectedSenior?.allergies?.join(', ') || 'None listed'}</p>
                </div>
                <div className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl space-y-2">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider block">Active Clinical Conditions</span>
                  <p className="font-bold text-slate-800 dark:text-zinc-200 text-sm">{selectedSenior?.conditions?.join(', ') || 'None'}</p>
                </div>
                <div className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl space-y-2">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider block">Primary Blood Group</span>
                  <p className="font-black text-slate-850 dark:text-zinc-150 text-sm">{selectedSenior?.bloodType || 'Unknown'}</p>
                </div>
                <div className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl space-y-2">
                  <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wider block">Emergency Coordinators</span>
                  <p className="font-bold text-slate-800 dark:text-zinc-200">
                    {selectedSenior?.emergencyContactName}<br />
                    <span className="font-black text-primary-600">{selectedSenior?.emergencyContactPhone}</span>
                  </p>
                </div>
              </div>
              <div className="p-4 bg-red-100 border border-red-200 rounded-2xl text-[10px] text-red-900 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold">Clinical Care Directive</h4>
                  <p className="mt-1 font-semibold leading-normal">In case of high blood pressure shifts, notify cardiologist Dr. Katherine Aris instantly. Bring medications logs summary INV forms. Do not administer aspirin without confirming.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── EXISTING: Billing ── */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-sm">
              <div className="space-y-2">
                <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">Active Subscription</span>
                <h3 className="font-display text-lg font-black text-slate-900 dark:text-white">Family Premium Care OS Plan</h3>
                <p className="text-xs text-slate-500">Auto-renews next on August 1, 2026 for $149.00</p>
              </div>
              <button onClick={() => alert('Redirecting to secure Stripe billing simulator console panel…')}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer">
                Manage Payment Card
              </button>
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-widest">Invoices History</h3>
              {payments.map(p => (
                <div key={p.id} className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800 rounded-2xl flex justify-between items-center shadow-sm text-xs">
                  <div className="flex items-center gap-4">
                    <span className="p-2 bg-slate-50 dark:bg-zinc-850 rounded-xl text-slate-500">📄</span>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{p.plan}</h4>
                      <p className="text-[10px] text-slate-450 mt-0.5">Invoice: {p.invoiceNumber} • Paid: {new Date(p.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-slate-900 dark:text-white">${p.amount.toFixed(2)}</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold px-2.5 py-1 rounded-full uppercase">{p.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
