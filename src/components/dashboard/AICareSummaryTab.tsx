'use client';

import React, { useState, useEffect } from 'react';
import { useCareData } from '@/context/CareDataContext';
import { Sparkles, Heart, BookOpen, CheckCircle, Star, TrendingUp } from 'lucide-react';

// ── Peace of Mind Score Animated Ring ─────────────────────────────────────────
interface ScoreRingProps { score: number }

function ScoreRing({ score }: ScoreRingProps) {
  const [animated, setAnimated] = useState(0);
  const size = 190;
  const sw = 14;
  const r = (size - sw) / 2;
  const circ = r * 2 * Math.PI;
  const offset = circ - (animated / 100) * circ;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 150);
    return () => clearTimeout(t);
  }, [score]);

  const grade = score >= 90 ? {
    p: '#10b981', s: '#06b6d4', label: 'Excellent', pill: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
  } : score >= 75 ? {
    p: '#8b5cf6', s: '#3b82f6', label: 'Good', pill: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
  } : score >= 60 ? {
    p: '#f59e0b', s: '#f97316', label: 'Fair', pill: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
  } : {
    p: '#ef4444', s: '#f43f5e', label: 'Needs Attention', pill: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id="pomGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={grade.p} />
              <stop offset="100%" stopColor={grade.s} />
            </linearGradient>
          </defs>
          {/* Background track */}
          <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={sw}
            className="text-slate-100 dark:text-zinc-800" stroke="currentColor" />
          {/* Score arc */}
          <circle cx={size/2} cy={size/2} r={r} fill="none"
            stroke="url(#pomGrad)" strokeWidth={sw}
            strokeDasharray={circ} strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.3s cubic-bezier(0.4, 0, 0.2, 1)' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-black text-slate-900 dark:text-white">{animated}</span>
          <span className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest mt-0.5">/ 100</span>
        </div>
      </div>
      <span className={`text-sm font-black px-4 py-1.5 rounded-full ${grade.pill}`}>{grade.label}</span>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function AICareSummaryTab() {
  const { medications, medicationLogs, dailyWellness, appointments, careNotes } = useCareData();

  const today = new Date().toISOString().split('T')[0];
  const maryMeds = medications.filter(m => m.seniorId === 'senior-mary');
  const takenToday = maryMeds.filter(m =>
    medicationLogs.some(log => log.medicationId === m.id && log.timestamp.startsWith(today) && log.status === 'TAKEN')
  ).length;

  const latestWellness = [...dailyWellness].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )[0];
  const latestNote = careNotes[careNotes.length - 1];
  const nextApt = appointments
    .filter(a => a.seniorId === 'senior-mary' && a.status === 'SCHEDULED')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  // ── Peace of Mind Score Calculation ─────────────────────────────────────────
  const medPct = maryMeds.length > 0 ? takenToday / maryMeds.length : 1;
  const moodPts = !latestWellness ? 12 : latestWellness.mood === 'Positive' ? 25 : latestWellness.mood === 'Neutral' ? 16 : 6;
  const visitPts = latestNote ? 20 : 8;
  const hydPts = !latestWellness ? 8 : latestWellness.hydrationMl >= 1400 ? 15 : latestWellness.hydrationMl >= 1000 ? 10 : 4;
  const sleepPts = !latestWellness ? 5 : latestWellness.sleepHours >= 7.5 ? 10 : latestWellness.sleepHours >= 6 ? 7 : 3;
  const peaceScore = Math.min(100, Math.round(medPct * 30 + moodPts + visitPts + hydPts + sleepPts));

  // ── AI Narrative ─────────────────────────────────────────────────────────────
  const narrativePoints = [
    takenToday === maryMeds.length
      ? `All ${maryMeds.length} medications taken on schedule today ✓`
      : `${takenToday} of ${maryMeds.length} medications taken — ${maryMeds.length - takenToday} still pending`,
    latestWellness
      ? `Mood: ${latestWellness.mood} • Sleep: ${latestWellness.sleepHours} hrs • BP: ${latestWellness.systolicBP}/${latestWellness.diastolicBP} mmHg`
      : 'No wellness check-in logged yet today',
    latestWellness
      ? `Hydration at ${latestWellness.hydrationMl}ml — ${latestWellness.hydrationMl >= 1200 ? 'excellent fluid intake today' : 'encourage more fluids through the day'}`
      : 'Hydration not yet tracked today',
    latestNote
      ? `Caregiver report: "${(latestNote.aiSummary || latestNote.content).substring(0, 90)}…"`
      : 'No caregiver notes logged today',
  ];

  // ── Care Story ───────────────────────────────────────────────────────────────
  const story = peaceScore >= 85
    ? `Today was a calm and beautifully managed day for your mother. She cooperated with every aspect of her care routine, maintained wonderful energy throughout the day, and her caregivers report she was in great spirits. You can rest easy tonight knowing she is safe, healthy, and well cared for. 💛`
    : peaceScore >= 65
    ? `Your mother had a steady and mostly positive day. While the majority of her care activities went smoothly, a few small items may need attention tomorrow. Her caregiver team is actively monitoring the situation and will keep you updated. A quick family check-in call may brighten her evening! 🌸`
    : `Today presented some care challenges for your mother. Several care activities were flagged for follow-up. We recommend reaching out to Caregiver David for an update, or consider scheduling an additional visit this week. Your attention and love makes a meaningful difference. ❤️`;

  // ── Daily Breakdown Cards ────────────────────────────────────────────────────
  const breakdown = [
    { label: 'Medications', icon: '💊', value: takenToday === maryMeds.length ? 'All Taken ✓' : `${takenToday}/${maryMeds.length}`, ok: takenToday === maryMeds.length },
    { label: 'Mood', icon: '😊', value: latestWellness?.mood || 'Not logged', ok: latestWellness?.mood === 'Positive' },
    { label: 'Hydration', icon: '💧', value: latestWellness ? `${latestWellness.hydrationMl} ml` : '–', ok: (latestWellness?.hydrationMl || 0) >= 1200 },
    { label: 'Caregiver Visit', icon: '🏠', value: latestNote ? 'Completed ✓' : 'Pending', ok: !!latestNote },
  ];

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-md">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="text-base font-black text-slate-900 dark:text-white">AI Daily Care Summary</h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400">Here's how your mother is doing today — powered by CareBridge AI</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ── Peace of Mind Score ── */}
        <div className="lg:col-span-4 p-8 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl flex flex-col items-center gap-5 shadow-sm text-center">
          <div>
            <h3 className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Peace of Mind Score™</h3>
            <p className="text-[9px] text-slate-300 dark:text-zinc-600 font-semibold mt-0.5">CareBridge AI • Real-time</p>
          </div>
          <ScoreRing score={peaceScore} />
          <div className="space-y-2 w-full">
            {[
              { label: 'Medications', value: Math.round(medPct * 30), max: 30 },
              { label: 'Mood & Wellness', value: moodPts, max: 25 },
              { label: 'Caregiver Visit', value: visitPts, max: 20 },
              { label: 'Hydration + Sleep', value: hydPts + sleepPts, max: 25 },
            ].map(row => (
              <div key={row.label} className="flex items-center gap-2 text-[10px]">
                <span className="text-slate-400 dark:text-zinc-500 w-28 text-left font-semibold shrink-0">{row.label}</span>
                <div className="flex-grow h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full transition-all duration-1000"
                    style={{ width: `${(row.value / row.max) * 100}%` }}
                  />
                </div>
                <span className="text-slate-500 dark:text-zinc-400 font-black w-10 text-right">{row.value}/{row.max}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="lg:col-span-8 space-y-6">

          {/* Daily Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {breakdown.map(item => (
              <div key={item.label} className={`p-4 rounded-2xl border text-center space-y-2 transition-all ${
                item.ok
                  ? 'bg-emerald-50/60 border-emerald-200/60 dark:bg-emerald-950/15 dark:border-emerald-800/40'
                  : 'bg-amber-50/60 border-amber-200/60 dark:bg-amber-950/15 dark:border-amber-800/40'
              }`}>
                <div className="text-2xl">{item.icon}</div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-zinc-500 tracking-wider">{item.label}</p>
                  <p className={`text-[11px] font-black mt-0.5 ${item.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>{item.value}</p>
                </div>
                <div className={`h-1 w-3/4 mx-auto rounded-full ${item.ok ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              </div>
            ))}
          </div>

          {/* AI Narrative */}
          <div className="p-6 bg-gradient-to-br from-indigo-50/80 to-purple-50/60 dark:from-indigo-950/20 dark:to-purple-950/15 border border-indigo-200/40 dark:border-indigo-800/30 rounded-3xl space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 animate-spin" />
              <h3 className="text-[10px] font-extrabold text-indigo-800 dark:text-indigo-300 uppercase tracking-wider">AI Health Summary — {new Date().toLocaleDateString()}</h3>
            </div>
            <div className="space-y-2.5">
              {narrativePoints.map((pt, i) => (
                <p key={i} className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-medium flex items-start gap-2.5">
                  <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </p>
              ))}
            </div>
            {nextApt && (
              <div className="pt-3 border-t border-indigo-200/40 dark:border-indigo-800/30 text-[11px] font-semibold text-indigo-700 dark:text-indigo-400 flex items-center gap-2">
                <Star className="h-3.5 w-3.5" />
                <span>Next appointment: <strong>{nextApt.title}</strong> — {new Date(nextApt.date).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          {/* Care Stories */}
          <div className="p-6 bg-gradient-to-br from-rose-50/70 to-pink-50/50 dark:from-rose-950/15 dark:to-pink-950/10 border border-rose-200/50 dark:border-rose-900/30 rounded-3xl space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-rose-500" />
              <h3 className="text-[10px] font-extrabold text-rose-700 dark:text-rose-400 uppercase tracking-wider">Care Story — Today</h3>
            </div>
            <p className="text-sm font-medium text-slate-700 dark:text-zinc-300 leading-relaxed italic">
              &ldquo;{story}&rdquo;
            </p>
            <div className="flex items-center gap-2 pt-1">
              <Heart className="h-3 w-3 text-rose-400" />
              <span className="text-[10px] font-bold text-rose-400 dark:text-rose-500">Narrative generated by CareBridge AI Intelligence Layer</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
