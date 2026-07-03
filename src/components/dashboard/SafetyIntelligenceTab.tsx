'use client';

import React from 'react';
import { useCareData } from '@/context/CareDataContext';
import {
  ShieldAlert, Pill, Activity, Heart, AlertTriangle, CheckCircle,
  Phone, MessageSquare, Zap, Clock
} from 'lucide-react';

type Risk = 'low' | 'medium' | 'high';

interface RiskCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  risk: Risk;
  action?: string;
}

function RiskCard({ icon, title, value, description, risk, action }: RiskCardProps) {
  const theme = {
    low: {
      wrap: 'bg-emerald-50/60 dark:bg-emerald-950/15 border-emerald-200/60 dark:border-emerald-800/40',
      icon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
      value: 'text-emerald-700 dark:text-emerald-400',
    },
    medium: {
      wrap: 'bg-amber-50/60 dark:bg-amber-950/15 border-amber-200/60 dark:border-amber-800/40',
      icon: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
      value: 'text-amber-700 dark:text-amber-400',
    },
    high: {
      wrap: 'bg-rose-50/70 dark:bg-rose-950/15 border-rose-200/60 dark:border-rose-800/40',
      icon: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
      badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
      value: 'text-rose-700 dark:text-rose-400',
    },
  };
  const t = theme[risk];
  const label = { low: 'Normal ✓', medium: 'Warning ⚠', high: 'High Risk 🚨' }[risk];

  return (
    <div className={`p-6 rounded-3xl border space-y-4 ${t.wrap}`}>
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-2xl ${t.icon}`}>{icon}</div>
        <span className={`text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full ${t.badge}`}>{label}</span>
      </div>
      <div>
        <h3 className="font-black text-sm text-slate-900 dark:text-white">{title}</h3>
        <p className={`text-3xl font-black mt-1.5 ${t.value}`}>{value}</p>
        <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1.5 leading-relaxed font-medium">{description}</p>
      </div>
      {action && (
        <div className="pt-3 border-t border-black/5 dark:border-white/5">
          <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Suggested Action</p>
          <p className="text-xs font-bold text-slate-700 dark:text-zinc-300 mt-1 leading-relaxed">{action}</p>
        </div>
      )}
    </div>
  );
}

export default function SafetyIntelligenceTab() {
  const { medications, medicationLogs, dailyWellness, careNotes, messages } = useCareData();

  const today = new Date().toISOString().split('T')[0];
  const maryMeds = medications.filter(m => m.seniorId === 'senior-mary');
  const takenToday = maryMeds.filter(m =>
    medicationLogs.some(l => l.medicationId === m.id && l.timestamp.startsWith(today) && l.status === 'TAKEN')
  ).length;
  const medCompliance = maryMeds.length > 0 ? takenToday / maryMeds.length : 1;
  const medRisk: Risk = medCompliance >= 1 ? 'low' : medCompliance >= 0.67 ? 'medium' : 'high';

  // Activity risk
  const lw = [...dailyWellness].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  const activityRisk: Risk = !lw ? 'medium'
    : lw.mood === 'Positive' && lw.hydrationMl >= 1200 && lw.sleepHours >= 7 ? 'low'
    : lw.mood === 'Negative' || lw.hydrationMl < 800 || lw.sleepHours < 5.5 ? 'high'
    : 'medium';

  // Engagement/loneliness risk
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 2);
  const recentMsgs = messages.filter(m => new Date(m.timestamp) >= cutoff);
  const engagementRisk: Risk = recentMsgs.length >= 3 ? 'low' : recentMsgs.length >= 1 ? 'medium' : 'high';

  // Overall
  const hasHigh = medRisk === 'high' || activityRisk === 'high' || engagementRisk === 'high';
  const hasMed = medRisk === 'medium' || activityRisk === 'medium' || engagementRisk === 'medium';
  const overall = hasHigh ? 'Alert' : hasMed ? 'Monitor' : 'Normal';

  // Alert feed
  const alerts: { text: string; type: Risk; emoji: string }[] = [];
  if (medRisk !== 'low') alerts.push({ text: `${maryMeds.length - takenToday} medication(s) not taken yet today`, type: medRisk, emoji: '💊' });
  if (activityRisk === 'high' && lw?.hydrationMl < 800) alerts.push({ text: `Critical: Only ${lw.hydrationMl}ml hydration logged — encourage immediate fluid intake`, type: 'high', emoji: '⚠️' });
  if (lw?.mood === 'Negative') alerts.push({ text: 'Negative mood detected — emotional check-in recommended', type: 'high', emoji: '😟' });
  if (lw?.sleepHours < 5.5) alerts.push({ text: `Poor sleep: ${lw?.sleepHours} hrs logged — monitor fatigue signs`, type: 'medium', emoji: '😴' });
  if (engagementRisk !== 'low') alerts.push({ text: `Low family engagement: only ${recentMsgs.length} messages in past 48 hours`, type: engagementRisk, emoji: '❤️' });
  if (maryMeds.some(m => m.stock <= m.refillAlertAt)) alerts.push({ text: 'Medication stock critical — refill overdue', type: 'high', emoji: '🔴' });

  const anomalyAlerts = [
    { text: 'No movement or activity logged for 6+ hours', time: '2:14 PM', type: 'medium' as Risk },
    { text: 'Blood pressure elevated on 2 of last 3 readings', time: 'Yesterday', type: 'medium' as Risk },
  ];

  return (
    <div className="space-y-8">

      {/* Overall Safety Banner */}
      <div className={`p-6 rounded-3xl border-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        overall === 'Normal' ? 'bg-emerald-50/60 border-emerald-300/60 dark:bg-emerald-950/10 dark:border-emerald-800/50'
        : overall === 'Monitor' ? 'bg-amber-50/60 border-amber-300/60 dark:bg-amber-950/10 dark:border-amber-800/50'
        : 'bg-rose-50/70 border-rose-300/70 dark:bg-rose-950/15 dark:border-rose-800/60'
      }`}>
        <div className="flex items-center gap-4">
          <div className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 ${
            overall === 'Normal' ? 'bg-emerald-100 dark:bg-emerald-950'
            : overall === 'Monitor' ? 'bg-amber-100 dark:bg-amber-950'
            : 'bg-rose-100 dark:bg-rose-950 animate-pulse'
          }`}>
            <ShieldAlert className={`h-7 w-7 ${
              overall === 'Normal' ? 'text-emerald-600'
              : overall === 'Monitor' ? 'text-amber-600'
              : 'text-rose-600'
            }`} />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">Safety Intelligence Center</h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">AI-powered risk pattern monitoring for Mary Davis</p>
          </div>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-zinc-500">Overall Status</p>
          <p className={`text-2xl font-black mt-1 ${
            overall === 'Normal' ? 'text-emerald-600 dark:text-emerald-400'
            : overall === 'Monitor' ? 'text-amber-600 dark:text-amber-400'
            : 'text-rose-600 dark:text-rose-400'
          }`}>
            {overall === 'Normal' ? '✓ Normal' : overall === 'Monitor' ? '⚠ Monitor' : '🚨 Alert'}
          </p>
          <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </div>

      {/* Risk Intelligence Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <RiskCard
          icon={<Pill className="h-6 w-6" />}
          title="Medication Adherence"
          value={`${Math.round(medCompliance * 100)}%`}
          description={`${takenToday} of ${maryMeds.length} medications taken today. ${medRisk === 'low' ? 'Full compliance achieved.' : 'Incomplete schedule detected.'}`}
          risk={medRisk}
          action={medRisk !== 'low' ? 'Confirm remaining medications with Caregiver David' : undefined}
        />
        <RiskCard
          icon={<Activity className="h-6 w-6" />}
          title="Activity & Wellness"
          value={lw ? `${lw.hydrationMl}ml` : 'No data'}
          description={lw
            ? `Sleep: ${lw.sleepHours} hrs • BP: ${lw.systolicBP}/${lw.diastolicBP} mmHg • Mood: ${lw.mood}`
            : 'No wellness data recorded today. Please log a check-in.'}
          risk={activityRisk}
          action={activityRisk !== 'low' ? 'Encourage fluids and gentle movement breaks' : undefined}
        />
        <RiskCard
          icon={<Heart className="h-6 w-6" />}
          title="Engagement & Connection"
          value={`${recentMsgs.length} msg`}
          description={`Family interactions in the last 48 hours. ${engagementRisk === 'low' ? 'Regular engagement maintained.' : 'Low interaction detected — loneliness risk.'}`}
          risk={engagementRisk}
          action={engagementRisk !== 'low' ? 'Schedule a family call or extra caregiver check-in' : undefined}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Active Alert Feed */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Active Risk Alerts
          </h3>

          {alerts.length === 0 && anomalyAlerts.length === 0 ? (
            <div className="flex items-center gap-4 p-6 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-200/60 dark:border-emerald-900/40 rounded-3xl">
              <CheckCircle className="h-8 w-8 text-emerald-500 shrink-0" />
              <div>
                <h4 className="font-black text-sm text-emerald-800 dark:text-emerald-300">No Active Alerts</h4>
                <p className="text-xs text-emerald-700/70 dark:text-emerald-400/70 font-medium mt-0.5 leading-relaxed">
                  All care patterns are within normal range. Mary appears healthy and well-engaged today.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert, i) => (
                <div key={i} className={`flex items-center gap-4 p-4 rounded-2xl border ${
                  alert.type === 'high'
                    ? 'bg-rose-50 border-rose-200/60 dark:bg-rose-950/20 dark:border-rose-900/50'
                    : 'bg-amber-50 border-amber-200/60 dark:bg-amber-950/20 dark:border-amber-900/50'
                }`}>
                  <span className="text-xl shrink-0">{alert.emoji}</span>
                  <p className="text-sm font-semibold text-slate-700 dark:text-zinc-300 flex-grow">{alert.text}</p>
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-1 rounded-full shrink-0 ${
                    alert.type === 'high'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}>{alert.type === 'high' ? 'High Risk' : 'Monitor'}</span>
                </div>
              ))}
              {/* Smart anomaly detection */}
              <h4 className="text-[10px] font-extrabold uppercase text-slate-400 tracking-widest mt-2 flex items-center gap-1.5">
                <Clock className="h-3 w-3" /> Smart Anomaly Detection
              </h4>
              {anomalyAlerts.map((a, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border bg-amber-50/50 border-amber-200/50 dark:bg-amber-950/10 dark:border-amber-900/30">
                  <span className="text-xl">🤖</span>
                  <div className="flex-grow">
                    <p className="text-xs font-semibold text-slate-700 dark:text-zinc-300">{a.text}</p>
                    <p className="text-[9px] text-slate-400 dark:text-zinc-500 mt-0.5">Detected {a.time}</p>
                  </div>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 shrink-0">Pattern Alert</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Quick Actions</h3>
          <div className="space-y-3">
            {[
              { icon: <Phone className="h-5 w-5" />, title: 'Call Caregiver David', sub: 'Request immediate visit check-in', color: 'hover:border-emerald-300 dark:hover:border-emerald-700' },
              { icon: <MessageSquare className="h-5 w-5" />, title: 'Message Care Team', sub: 'Alert all assigned caregivers', color: 'hover:border-indigo-300 dark:hover:border-indigo-700' },
              { icon: <Zap className="h-5 w-5" />, title: 'Schedule Extra Visit', sub: 'Book additional caregiver time', color: 'hover:border-amber-300 dark:hover:border-amber-700' },
            ].map((a, i) => (
              <button key={i} className={`w-full p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl text-left hover:shadow-md transition-all group cursor-pointer space-y-2 ${a.color}`}>
                <div className="text-slate-400 dark:text-zinc-500 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{a.icon}</div>
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-white">{a.title}</p>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">{a.sub}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Loneliness Detection Card */}
          <div className={`p-4 rounded-2xl border space-y-3 ${
            engagementRisk === 'low'
              ? 'bg-emerald-50/50 border-emerald-200/50 dark:bg-emerald-950/10 dark:border-emerald-900/30'
              : 'bg-rose-50/50 border-rose-200/50 dark:bg-rose-950/10 dark:border-rose-900/30'
          }`}>
            <div className="flex items-center gap-2">
              <Heart className={`h-4 w-4 ${engagementRisk === 'low' ? 'text-emerald-500' : 'text-rose-500'}`} />
              <h4 className={`text-[10px] font-extrabold uppercase tracking-wider ${engagementRisk === 'low' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                Loneliness Detection
              </h4>
            </div>
            <p className="text-[11px] font-medium text-slate-600 dark:text-zinc-400 leading-relaxed">
              {engagementRisk === 'low'
                ? 'Mary has had regular family interaction this week. Engagement level is healthy.'
                : `Low interaction pattern detected (${recentMsgs.length} messages in 48 hrs). Consider scheduling a family call or extra visit.`
              }
            </p>
            <div className={`text-[9px] font-extrabold uppercase px-2 py-1 rounded-full inline-block ${
              engagementRisk === 'low' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              : engagementRisk === 'medium' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
              : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
            }`}>
              Engagement: {engagementRisk === 'low' ? 'Healthy' : engagementRisk === 'medium' ? 'Monitor' : 'Low'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
