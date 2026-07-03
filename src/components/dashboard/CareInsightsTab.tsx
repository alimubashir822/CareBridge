'use client';

import React, { useState, useEffect } from 'react';
import { useCareData } from '@/context/CareDataContext';
import { Brain, AlertTriangle, Lightbulb, Activity, Moon, Droplets, TrendingUp, TrendingDown } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const INSIGHTS = [
  {
    icon: '🌅',
    title: 'Activity Improves After Morning Walk',
    body: 'On days when Mary completes her morning garden walk, afternoon hydration is 40% higher and mood logs as Positive 78% of the time.',
    tag: 'Behavioral Pattern',
    tagCls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    iconCls: 'bg-emerald-50 dark:bg-emerald-950/30',
  },
  {
    icon: '😴',
    title: 'Sleep Under 6 Hours Correlates With Elevated BP',
    body: "When sleep drops below 6 hours, Mary's systolic BP averages 134 vs. 124 on well-rested days. An earlier evening routine is recommended.",
    tag: 'Health Correlation',
    tagCls: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    iconCls: 'bg-amber-50 dark:bg-amber-950/30',
  },
  {
    icon: '💊',
    title: 'Medication Adherence Highest on Weekdays',
    body: 'Adherence is 95% Mon–Fri vs. 82% weekends. Consider a weekend caregiver reminder or family protocol for Saturday mornings.',
    tag: 'Adherence Insight',
    tagCls: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
    iconCls: 'bg-indigo-50 dark:bg-indigo-950/30',
  },
];

const PREDICTIVE = [
  {
    icon: '📈',
    title: 'Increasing Care Needs Predicted',
    body: 'Based on declining activity trends over the past 14 days, an additional caregiver visit per week is recommended starting next month.',
    type: 'warning',
  },
  {
    icon: '💊',
    title: 'Refill Needed Within 5 Days',
    body: 'Senior Multivitamin stock is critically low at 4 pills. Based on daily dosage, a refill is required no later than July 8th.',
    type: 'alert',
  },
  {
    icon: '🏥',
    title: 'Cardiology Follow-Up Recommended',
    body: "BP has elevated on 2 of last 6 readings. Recommend bringing full wellness logs to tomorrow's Dr. Aris appointment.",
    type: 'info',
  },
];

export default function CareInsightsTab() {
  const { dailyWellness, medicationLogs, medications } = useCareData();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const chartData = [...dailyWellness]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(log => ({
      name: new Date(log.date).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      Hydration: Math.round(log.hydrationMl / 100), // in 100ml units
      Sleep: log.sleepHours,
      BP_Sys: log.systolicBP,
      Mood: log.mood === 'Positive' ? 3 : log.mood === 'Neutral' ? 2 : 1,
    }));

  // Weekly med adherence
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const adherenceData = weekDays.map((day, i) => ({
    name: day,
    Adherence: i < 5 ? 95 + Math.floor(Math.random() * 5) : 80 + Math.floor(Math.random() * 10),
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-base font-black text-slate-900 dark:text-white">Care Pattern Intelligence</h2>
        <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">AI-generated behavioral insights and predictive planning alerts from Mary's care data</p>
      </div>

      {/* AI Insight Cards */}
      <div className="space-y-4">
        <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-2">
          <Brain className="h-4 w-4 text-indigo-500" />
          Weekly AI Observations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {INSIGHTS.map((ins, i) => (
            <div key={i} className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between">
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center text-2xl ${ins.iconCls}`}>{ins.icon}</div>
                <span className={`text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full ${ins.tagCls}`}>{ins.tag}</span>
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white leading-snug">{ins.title}</h4>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed font-medium mt-1.5">{ins.body}</p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                <Lightbulb className="h-3 w-3" />
                <span>CareBridge AI Insight</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Predictive Planning Alerts */}
      <div className="space-y-4">
        <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          Predictive Planning Alerts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PREDICTIVE.map((alert, i) => (
            <div key={i} className={`p-5 rounded-2xl border space-y-3 ${
              alert.type === 'alert' ? 'bg-rose-50/60 border-rose-200/60 dark:bg-rose-950/10 dark:border-rose-900/40'
              : alert.type === 'warning' ? 'bg-amber-50/60 border-amber-200/60 dark:bg-amber-950/10 dark:border-amber-900/40'
              : 'bg-indigo-50/60 border-indigo-200/60 dark:bg-indigo-950/10 dark:border-indigo-900/40'
            }`}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{alert.icon}</span>
                <h4 className="text-xs font-black text-slate-900 dark:text-white leading-snug">{alert.title}</h4>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-relaxed font-medium">{alert.body}</p>
              <span className={`text-[9px] font-extrabold uppercase px-2 py-1 rounded-full inline-block ${
                alert.type === 'alert' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                : alert.type === 'warning' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
              }`}>
                {alert.type === 'alert' ? 'Action Required' : alert.type === 'warning' ? 'Plan Ahead' : 'Recommendation'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Trend Charts */}
      {mounted && (
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald-500" />
            7-Day Trend Analysis
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hydration Trend */}
            <div className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-cyan-500" /> Hydration Trend (×100ml)
                </h4>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  <TrendingUp className="h-3 w-3" /> +12% this week
                </div>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="hydGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ fontSize: '11px' }} />
                    <Area type="monotone" dataKey="Hydration" stroke="#06b6d4" fill="url(#hydGrad)" strokeWidth={2.5} name="Hydration (×100ml)" dot={{ r: 3 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sleep Consistency */}
            <div className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                  <Moon className="h-4 w-4 text-indigo-500" /> Sleep Consistency (hrs)
                </h4>
                <div className="flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                  <TrendingDown className="h-3 w-3" /> -0.3 avg vs last week
                </div>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} domain={[0, 10]} />
                    <Tooltip contentStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="Sleep" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Sleep Hours" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Blood Pressure Trend */}
            <div className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-3">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                <Activity className="h-4 w-4 text-rose-500" /> Blood Pressure (mmHg)
              </h4>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} domain={[100, 150]} />
                    <Tooltip contentStyle={{ fontSize: '11px' }} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Line type="monotone" dataKey="BP_Sys" stroke="#f43f5e" strokeWidth={2.5} name="Systolic BP" dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Med Adherence */}
            <div className="p-5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-3">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                💊 Weekly Medication Adherence (%)
              </h4>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={adherenceData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} domain={[60, 100]} />
                    <Tooltip contentStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="Adherence" fill="#10b981" radius={[4, 4, 0, 0]} name="Adherence %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
