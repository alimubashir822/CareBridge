'use client';

import React from 'react';
import { useCareData } from '@/context/CareDataContext';
import { Camera } from 'lucide-react';

interface TLEvent {
  id: string;
  time: string;
  type: 'medication' | 'meal' | 'visit' | 'activity' | 'mood' | 'note';
  title: string;
  detail: string;
  status: 'done' | 'pending' | 'alert';
  icon: string;
  hasPhoto?: boolean;
  photoEmoji?: string;
}

const DOT_COLORS: Record<TLEvent['type'], { dot: string; bg: string; border: string }> = {
  medication: { dot: 'bg-indigo-500', bg: 'bg-indigo-50/60 dark:bg-indigo-950/20', border: 'border-indigo-200/60 dark:border-indigo-800/40' },
  meal:       { dot: 'bg-orange-500', bg: 'bg-orange-50/60 dark:bg-orange-950/20', border: 'border-orange-200/60 dark:border-orange-800/40' },
  visit:      { dot: 'bg-purple-500', bg: 'bg-purple-50/60 dark:bg-purple-950/20', border: 'border-purple-200/60 dark:border-purple-800/40' },
  activity:   { dot: 'bg-emerald-500', bg: 'bg-emerald-50/60 dark:bg-emerald-950/20', border: 'border-emerald-200/60 dark:border-emerald-800/40' },
  mood:       { dot: 'bg-pink-500', bg: 'bg-pink-50/60 dark:bg-pink-950/20', border: 'border-pink-200/60 dark:border-pink-800/40' },
  note:       { dot: 'bg-amber-500', bg: 'bg-amber-50/60 dark:bg-amber-950/20', border: 'border-amber-200/60 dark:border-amber-800/40' },
};

export default function CareTimelineTab() {
  const { medications, medicationLogs, dailyWellness, careNotes } = useCareData();

  const today = new Date().toISOString().split('T')[0];

  // Build timeline events from real data + synthetic enrichment
  const events: TLEvent[] = [];

  // Morning routine
  events.push({ id: 'tl-wake', time: '06:45 AM', type: 'activity', title: 'Morning Wake-Up Routine', detail: 'David assisted with morning hygiene, dressing, and a comfortable start to the day. Mary was cooperative and in good spirits.', status: 'done', icon: '🌅' });

  // Wellness check
  const lw = dailyWellness[dailyWellness.length - 1];
  if (lw) {
    events.push({
      id: lw.id, time: '07:30 AM', type: 'mood',
      title: `Wellness Check-in — Mood: ${lw.mood}`,
      detail: `Sleep: ${lw.sleepHours} hrs • Hydration: ${lw.hydrationMl}ml • BP: ${lw.systolicBP}/${lw.diastolicBP} mmHg • HR: ${lw.heartRate} bpm`,
      status: lw.mood === 'Positive' ? 'done' : lw.mood === 'Neutral' ? 'pending' : 'alert',
      icon: lw.mood === 'Positive' ? '😊' : lw.mood === 'Neutral' ? '😐' : '🙁',
    });
  }

  // Breakfast
  events.push({ id: 'tl-breakfast', time: '08:00 AM', type: 'meal', title: 'Breakfast Served', detail: 'High-fiber oatmeal with chamomile tea and fresh berries. Mary finished her plate. Appetite was good this morning.', status: 'done', icon: '🥣', hasPhoto: true, photoEmoji: '🥣' });

  // Medications from logs
  const seenMeds = new Set<string>();
  medicationLogs.forEach(log => {
    const med = medications.find(m => m.id === log.medicationId);
    if (!med || seenMeds.has(log.id)) return;
    seenMeds.add(log.id);
    const hour = new Date(log.timestamp).getHours();
    const timeLabel = `${hour < 12 ? hour : hour - 12 || 12}:${new Date(log.timestamp).getMinutes().toString().padStart(2,'0')} ${hour < 12 ? 'AM' : 'PM'}`;
    events.push({
      id: log.id, time: timeLabel, type: 'medication',
      title: `${med.name} ${log.status === 'TAKEN' ? 'Administered ✓' : log.status === 'MISSED' ? 'Missed ✗' : 'Delayed ⚠'}`,
      detail: `${med.dosage} ${med.frequency}. Logged by ${log.loggedBy}.`,
      status: log.status === 'TAKEN' ? 'done' : log.status === 'MISSED' ? 'alert' : 'pending',
      icon: '💊',
    });
  });

  // Garden walk
  events.push({ id: 'tl-walk', time: '10:00 AM', type: 'activity', title: 'Morning Garden Walk', detail: '20-minute gentle walk completed with David. Energy level was strong. Mary paused to enjoy the roses and seemed very relaxed.', status: 'done', icon: '🌿', hasPhoto: true, photoEmoji: '🌿' });

  // Lunch
  events.push({ id: 'tl-lunch', time: '12:30 PM', type: 'meal', title: 'Lunch Completed', detail: 'Low-sodium chicken vegetable soup with whole-grain bread. Mary consumed a full portion — excellent appetite.', status: 'done', icon: '🍲', hasPhoto: true, photoEmoji: '🍲' });

  // Caregiver notes
  careNotes.slice(-2).forEach((note, i) => {
    events.push({
      id: note.id, time: i === 0 ? '03:00 PM' : '05:30 PM', type: 'visit',
      title: 'Caregiver Visit Logged',
      detail: note.aiSummary || note.content.substring(0, 120) + '…',
      status: 'done', icon: '🏠',
    });
  });

  // Evening med note
  events.push({ id: 'tl-eve', time: '09:00 PM', type: 'note', title: 'Evening Routine Completed', detail: 'Bedtime routine completed. Donepezil administered. Paths cleared. Relaxing music played. Mary settled comfortably for the night.', status: 'done', icon: '🌙' });

  // Sort by time string (simple hour extraction)
  const parseHour = (t: string) => {
    const [h, rest] = t.split(':');
    const pm = rest.includes('PM') && h !== '12';
    return parseInt(h) + (pm ? 12 : 0);
  };
  const sorted = events.sort((a, b) => parseHour(a.time) - parseHour(b.time));

  const photoUpdates = [
    { emoji: '🥣', label: 'Breakfast — 8:02 AM', sub: 'Logged by David Miller' },
    { emoji: '🌿', label: 'Garden Walk — 10:15 AM', sub: 'Activity confirmed' },
    { emoji: '💊', label: 'Morning Meds — 8:18 AM', sub: 'All doses administered' },
    { emoji: '🍲', label: 'Lunch Meal — 12:35 PM', sub: 'Full portion consumed' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-base font-black text-slate-900 dark:text-white">Family Live Care Timeline</h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
            {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 px-3 py-1.5 rounded-full">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
          Live Updates
        </span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {[
          { label: 'Medications', dot: 'bg-indigo-500' },
          { label: 'Meals', dot: 'bg-orange-500' },
          { label: 'Caregiver Visit', dot: 'bg-purple-500' },
          { label: 'Activity', dot: 'bg-emerald-500' },
          { label: 'Mood / Wellness', dot: 'bg-pink-500' },
          { label: 'Notes', dot: 'bg-amber-500' },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 dark:text-zinc-400">
            <span className={`h-2 w-2 rounded-full ${item.dot}`} />
            {item.label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Timeline */}
        <div className="lg:col-span-8">
          <div className="relative space-y-4 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-zinc-800">
            {sorted.map(ev => {
              const c = DOT_COLORS[ev.type];
              return (
                <div key={ev.id} className="relative pl-14">
                  {/* Timeline dot */}
                  <div className={`absolute left-3 top-3.5 h-5 w-5 rounded-full flex items-center justify-center ring-4 ring-slate-50 dark:ring-zinc-950 text-white text-[8px] font-extrabold shrink-0 ${c.dot}`}>
                    {ev.status === 'done' ? '✓' : ev.status === 'alert' ? '!' : '○'}
                  </div>

                  {/* Card */}
                  <div className={`p-4 rounded-2xl border space-y-2 hover:shadow-sm transition-shadow ${c.bg} ${c.border}`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg leading-none">{ev.icon}</span>
                        <h4 className="text-xs font-black text-slate-900 dark:text-white leading-snug">{ev.title}</h4>
                      </div>
                      <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-bold shrink-0">{ev.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">{ev.detail}</p>

                    {/* Photo slot */}
                    {ev.hasPhoto && (
                      <div className="mt-1 h-14 bg-white/60 dark:bg-zinc-900/60 rounded-xl border border-current/10 flex items-center justify-center gap-3">
                        <span className="text-2xl">{ev.photoEmoji}</span>
                        <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-semibold">Photo logged by caregiver</span>
                        <Camera className="h-3.5 w-3.5 text-slate-300 dark:text-zinc-600" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Photo Updates Panel */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
            <Camera className="h-4 w-4" /> Photo Care Updates
          </h3>
          <div className="space-y-3">
            {photoUpdates.map((p, i) => (
              <div key={i} className="flex items-center gap-3 p-3.5 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-slate-50 dark:bg-zinc-950 rounded-xl flex items-center justify-center text-2xl shrink-0 border border-slate-100 dark:border-zinc-800">{p.emoji}</div>
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-white leading-snug">{p.label}</p>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium mt-0.5">{p.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-5 bg-slate-50 dark:bg-zinc-900/50 rounded-2xl border border-dashed border-slate-300 dark:border-zinc-700 text-center space-y-2">
            <Camera className="h-7 w-7 text-slate-300 dark:text-zinc-600 mx-auto" />
            <p className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 leading-relaxed">
              Caregivers upload real care photos<br />through the Caregiver Portal
            </p>
          </div>

          {/* Daily Summary Mini Card */}
          <div className="p-4 bg-gradient-to-br from-purple-50/80 to-indigo-50/60 dark:from-purple-950/20 dark:to-indigo-950/15 border border-purple-200/40 dark:border-purple-900/30 rounded-2xl space-y-3">
            <h4 className="text-[10px] font-extrabold uppercase text-purple-700 dark:text-purple-400 tracking-wider">Today at a Glance</h4>
            {[
              { icon: '🥣', label: 'Breakfast', done: true },
              { icon: '💊', label: 'Morning Meds', done: medications.length > 0 },
              { icon: '🌿', label: 'Garden Walk', done: true },
              { icon: '🍲', label: 'Lunch', done: true },
              { icon: '🎯', label: 'Cognitive Exercise', done: true },
              { icon: '🌙', label: 'Evening Routine', done: true },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2 text-[11px]">
                <span>{item.icon}</span>
                <span className={`flex-grow font-semibold ${item.done ? 'text-slate-700 dark:text-zinc-300' : 'text-slate-400 dark:text-zinc-600'}`}>{item.label}</span>
                <span className={`text-[10px] font-black ${item.done ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-zinc-600'}`}>{item.done ? '✓' : '○'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
