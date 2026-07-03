'use client';

import React, { useState, useEffect } from 'react';
import { useCareData } from '@/context/CareDataContext';
import {
  Pill, Calendar, Smile, CheckCircle, MessageSquare, Volume2,
  Sparkles, Send, Mic, Coffee, Moon, Activity, Heart,
  Plus, Trash2, Award, Info, Coffee as MealIcon, Compass
} from 'lucide-react';

interface PortalProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

// ── Big Health Snapshot Card ─────────────────────────────────────────────────
interface SnapCardProps {
  icon: string;
  label: string;
  value: string;
  sub?: string;
  status: 'good' | 'warning' | 'unknown';
  onClick?: () => void;
}

function SnapCard({ icon, label, value, sub, status, onClick }: SnapCardProps) {
  const cls = {
    good:    { wrap: 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-800/40', val: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
    warning: { wrap: 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200/60 dark:border-amber-800/40', val: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
    unknown: { wrap: 'bg-slate-50 dark:bg-zinc-900 border-slate-200/60 dark:border-zinc-800', val: 'text-slate-500 dark:text-zinc-400', dot: 'bg-slate-300' },
  }[status];

  return (
    <button
      onClick={onClick}
      className={`w-full p-6 rounded-3xl border-2 text-center space-y-3 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ${cls.wrap}`}
    >
      <div className="text-4xl">{icon}</div>
      <div className="space-y-1">
        <p className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-zinc-550 tracking-widest">{label}</p>
        <p className={`text-2xl font-black ${cls.val}`}>{value}</p>
        {sub && <p className="text-[11px] font-semibold text-slate-400 dark:text-zinc-500">{sub}</p>}
      </div>
      <div className={`h-1.5 w-12 mx-auto rounded-full ${cls.dot}`} />
    </button>
  );
}

export default function SeniorPortal({ activeTab, setActiveTab }: PortalProps) {
  const {
    selectedSenior, medications, medicationLogs, logMedication,
    appointments, carePlans, addWellnessLog, sendMessage, messages
  } = useCareData();

  const [aiOpen, setAiOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: "Hello Mary! 👋 I'm your AI Care Companion. How can I help you today? Ask me about your medications, schedule, or how you're feeling!" }
  ]);
  const [isReadingAloud, setIsReadingAloud] = useState(false);
  const [loggedWellnessToday, setLoggedWellnessToday] = useState(false);
  const [voiceListening, setVoiceListening] = useState(false);

  // Nutrition state
  const [meals, setMeals] = useState({
    breakfast: true,
    lunch: false,
    dinner: false,
    waterMl: 750,
  });

  // Activities participation tracker state
  const [activities, setActivities] = useState([
    { id: 'act-1', time: '10:00 AM', name: 'Gentle Walk in Garden', completed: true, points: 15 },
    { id: 'act-2', time: '11:30 AM', name: 'Word Search Puzzle', completed: false, points: 10 },
    { id: 'act-3', time: '02:00 PM', name: 'Therapy Stretch Routine', completed: true, points: 20 },
    { id: 'act-4', time: '04:00 PM', name: 'Family Video Call', completed: false, points: 10 },
  ]);

  const maryMeds = medications.filter(m => m.seniorId === 'senior-mary');
  const upcomingApt = appointments
    .filter(a => a.seniorId === 'senior-mary' && a.status === 'SCHEDULED')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
  const maryPlan = carePlans.find(p => p.seniorId === 'senior-mary');

  const today = new Date().toISOString().split('T')[0];
  const isMedLoggedToday = (medId: string) =>
    medicationLogs.some(log => log.medicationId === medId && log.timestamp.startsWith(today) && log.status === 'TAKEN');
  const takenCount = maryMeds.filter(m => isMedLoggedToday(m.id)).length;
  const allTaken = takenCount === maryMeds.length && maryMeds.length > 0;

  const handleLogMed = (medId: string) => {
    if (isMedLoggedToday(medId)) return;
    logMedication(medId, 'TAKEN', 'Mary Davis (Senior)');
  };

  const handleWellnessCheck = (mood: 'Positive' | 'Neutral' | 'Negative') => {
    addWellnessLog({ seniorId: 'senior-mary', date: today, mood, sleepHours: 7.5, hydrationMl: 250, systolicBP: 124, diastolicBP: 80, heartRate: 72, weightKg: 68.2, notes: `Self-logged mood as ${mood} via Senior Portal.` });
    setLoggedWellnessToday(true);
    triggerAiResponse(`I just logged my mood as ${mood.toLowerCase()}.`);
  };

  const triggerAiResponse = (userText: string) => {
    setChatHistory(prev => [...prev, { sender: 'user', text: userText }]);
    const txt = userText.toLowerCase();
    let reply = 'I have recorded that. Keep following your daily care routine, and remember David is here to help!';
    if (txt.includes('medication') || txt.includes('pill') || txt.includes('medicine') || txt.includes('amlodipine')) {
      reply = "Your morning medication is Amlodipine 10mg taken with breakfast. Your evening pill is Donepezil 5mg before bed. You also take a Senior Multivitamin at lunchtime. Tap any pill below to mark it as taken!";
    } else if (txt.includes('donepezil')) {
      reply = "Donepezil 5mg is your evening memory support medication, taken right before bedtime with a light snack to prevent any nausea. It helps support your cognitive stability.";
    } else if (txt.includes('schedule') || txt.includes('appointment') || txt.includes('doctor')) {
      if (upcomingApt) {
        reply = `You have an upcoming appointment: "${upcomingApt.title}" on ${new Date(upcomingApt.date).toLocaleDateString()} at ${new Date(upcomingApt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. David will coordinate your transport.`;
      } else {
        reply = "You have no upcoming appointments in the next few days. Stay on schedule with your daily care routine!";
      }
    } else if (txt.includes('water') || txt.includes('drink') || txt.includes('hydrat')) {
      reply = "You should drink about 5 to 6 glasses of water per day (roughly 1.5 liters). Staying hydrated helps your energy, kidneys, and keeps your blood pressure stable. Have a glass right now! 💧";
    } else if (txt.includes('mood') || txt.includes('feel') || txt.includes('wellness')) {
      reply = "Thank you for sharing! Your mood updates help Sarah, David, and Dr. Elena understand how your routines are affecting you. Every check-in makes a difference. 😊";
    } else if (txt.includes('call') || txt.includes('family') || txt.includes('sarah')) {
      reply = "To call Sarah, I can notify her through the messaging system right now! She loves hearing from you. Would you like me to send her a message?";
    } else if (txt.includes('exercise') || txt.includes('walk') || txt.includes('garden')) {
      reply = "Your daily 20-minute garden walk is wonderful for your health! It improves your energy, mood, and helps keep your blood pressure in check. David can assist you when you're ready to go outside.";
    }
    setTimeout(() => {
      setChatHistory(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 700);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    triggerAiResponse(chatInput);
    setChatInput('');
  };

  const handleReadAloud = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
    setIsReadingAloud(true);
    setTimeout(() => setIsReadingAloud(false), 4000);
  };

  const handleVoicePrompt = (prompt: string) => {
    setVoiceListening(true);
    setTimeout(() => {
      setVoiceListening(false);
      setAiOpen(true);
      triggerAiResponse(prompt);
    }, 1500);
  };

  const handleLogWater = (ml: number) => {
    setMeals(prev => ({ ...prev, waterMl: prev.waterMl + ml }));
  };

  const handleToggleActivity = (id: string) => {
    setActivities(prev => prev.map(a => a.id === id ? { ...a, completed: !a.completed } : a));
  };

  // Health Snapshot status
  const medStatus: 'good' | 'warning' = allTaken ? 'good' : 'warning';
  const moodStatus: 'good' | 'warning' | 'unknown' = loggedWellnessToday ? 'good' : 'unknown';

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  })();

  // Milestone list for Life Timeline signature feature (Feature #22 style)
  const timelineMilestones = [
    { date: 'June 2026', icon: '🏆', title: 'Walk Consistency Award', details: 'Completed 20 garden walks this month. Great stamina!' },
    { date: 'May 2026', icon: '🩺', title: 'Cardiologist Checkup', details: 'Vitals verified stable. Daily medication schedule optimized with Amlodipine.' },
    { date: 'April 2026', icon: '🧠', title: 'Cognitive Stretch Routine Set', details: 'Established early memory word exercises. Mary responds with high engagement levels.' },
    { date: 'March 2026', icon: '👵', title: 'Welcome to CareBridge AI', details: 'Onboarding completed. Care plan mapped, emergency direct contacts confirmed.' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 space-y-8 flex-grow">

      {/* Hero Greeting */}
      <div className="bg-gradient-to-r from-primary-600 to-indigo-650 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">{greeting}, Mary 👋</h1>
          <p className="text-primary-100 font-semibold text-sm sm:text-base">
            {upcomingApt ? `You have an appointment on ${new Date(upcomingApt.date).toLocaleDateString()}. Let's get ready!` : `Today is a great day. Let's complete your morning care routine!`}
          </p>
        </div>
        <button onClick={() => setAiOpen(true)}
          className="flex items-center gap-2 px-5 py-3 bg-white text-primary-950 hover:bg-slate-50 font-bold rounded-2xl shadow-md text-sm shrink-0 transition-transform active:scale-95 cursor-pointer">
          <Sparkles className="h-4.5 w-4.5 text-primary-600 animate-spin" />
          Talk to AI Companion
        </button>
      </div>

      {/* ── CONDITIONAL SUB-TAB VIEWS (Enables complete SaaS experience) ── */}

      {/* OVERVIEW TAB */}
      {(activeTab === 'overview' || !['timeline', 'wellness', 'schedule'].includes(activeTab)) && (
        <div className="space-y-8">
          {/* Health Snapshot Cards (Feature #12) */}
          <div className="space-y-4">
            <h2 className="text-sm font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Health Snapshot</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <SnapCard
                icon="💊" label="Medication"
                value={allTaken ? 'All Done ✓' : `${takenCount}/${maryMeds.length}`}
                sub={allTaken ? 'Great job today!' : 'Tap to take pills'}
                status={medStatus}
                onClick={() => document.getElementById('med-checklist')?.scrollIntoView({ behavior: 'smooth' })}
              />
              <SnapCard
                icon="🥗" label="Meals"
                value={meals.breakfast ? 'Breakfast ✓' : 'Log Meals'}
                sub={meals.breakfast ? 'Lunch coming soon' : 'Log daily food'}
                status="good"
                onClick={() => setActiveTab('wellness')}
              />
              <SnapCard
                icon="🚶" label="Activity"
                value={`${activities.filter(a=>a.completed).length}/${activities.length}`}
                sub="Daily Activities"
                status="good"
                onClick={() => setActiveTab('schedule')}
              />
              <SnapCard
                icon={loggedWellnessToday ? '😊' : '😐'}
                label="Mood"
                value={loggedWellnessToday ? 'Logged ✓' : 'Check In'}
                sub={loggedWellnessToday ? 'Feeling great!' : 'Tap to log mood'}
                status={moodStatus}
                onClick={() => document.getElementById('mood-checkin')?.scrollIntoView({ behavior: 'smooth' })}
              />
            </div>
          </div>

          {/* Voice-First Quick Commands (Feature #6) */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-2xl ${voiceListening ? 'bg-primary-100 dark:bg-primary-950 animate-pulse' : 'bg-slate-50 dark:bg-zinc-800'}`}>
                <Mic className={`h-5 w-5 ${voiceListening ? 'text-primary-600' : 'text-slate-400'}`} />
              </div>
              <div>
                <h2 className="text-sm font-black text-slate-900 dark:text-white">Voice Quick Commands</h2>
                <p className="text-xs text-slate-400 dark:text-zinc-500 font-medium">Tap a question or speak to your AI companion</p>
              </div>
              {voiceListening && (
                <div className="ml-auto flex items-center gap-1.5 text-[10px] font-bold text-primary-600 dark:text-primary-400">
                  <span className="h-2 w-2 rounded-full bg-primary-500 animate-ping" />
                  Listening…
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: '💊', q: 'What are my medications today?', label: 'My Medications' },
                { icon: '📅', q: 'What is my schedule today?', label: 'My Schedule' },
                { icon: '👩', q: 'Call my family', label: 'Call Family' },
                { icon: '💧', q: 'How much water should I drink?', label: 'Hydration Tips' },
                { icon: '🌿', q: 'What exercise should I do today?', label: 'Daily Exercise' },
                { icon: '🏥', q: 'When is my next doctor appointment?', label: 'Next Appointment' },
              ].map(cmd => (
                <button key={cmd.q}
                  onClick={() => handleVoicePrompt(cmd.q)}
                  className="flex items-center gap-3 p-3.5 bg-slate-50 dark:bg-zinc-900/50 hover:bg-primary-50 dark:hover:bg-primary-950/20 border border-slate-200 dark:border-zinc-800 hover:border-primary-300 dark:hover:border-primary-700 rounded-2xl cursor-pointer transition-all group text-left">
                  <span className="text-2xl shrink-0">{cmd.icon}</span>
                  <span className="text-xs font-bold text-slate-700 dark:text-zinc-300 group-hover:text-primary-700 dark:group-hover:text-primary-300">{cmd.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Grid: Medications + Mood */}
          <div id="med-checklist" className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Medication Checklist */}
            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-zinc-900">
                <span className="p-3 bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400 rounded-2xl">
                  <Pill className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Today&apos;s Medications</h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium">Tap a pill to mark it as taken</p>
                </div>
              </div>
              <div className="space-y-3">
                {maryMeds.map(med => {
                  const logged = isMedLoggedToday(med.id);
                  return (
                    <button key={med.id} onClick={() => handleLogMed(med.id)} disabled={logged}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        logged
                          ? 'bg-emerald-50/50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900 dark:text-emerald-300'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 dark:bg-zinc-900/50 dark:border-zinc-800 dark:hover:bg-zinc-800/80 text-slate-800 dark:text-zinc-200 hover:border-slate-350'
                      }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">💊</span>
                        <div>
                          <h4 className="text-sm font-bold">{med.name}</h4>
                          <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-500">{med.dosage} • {med.frequency}</p>
                        </div>
                      </div>
                      {logged ? (
                        <span className="flex items-center gap-1 text-[10px] font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-1 rounded-full">
                          <CheckCircle className="h-3.5 w-3.5" /> Taken ✓
                        </span>
                      ) : (
                        <span className="text-[10px] font-extrabold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 px-3 py-1.5 rounded-xl">Take Pill</span>
                      )}
                    </button>
                  );
                })}
              </div>
              {allTaken && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 rounded-2xl text-center">
                  <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">🎉 All medications taken today! Wonderful job, Mary.</p>
                </div>
              )}
            </div>

            {/* Mood / Wellness Check-in */}
            <div id="mood-checkin" className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-zinc-900">
                <span className="p-3 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-indigo-400 rounded-2xl">
                  <Smile className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">How are you feeling?</h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium">Log your daily wellness check-in</p>
                </div>
              </div>
              {loggedWellnessToday ? (
                <div className="text-center py-10 bg-emerald-55/20 dark:bg-emerald-950/10 rounded-2xl border border-emerald-200/40 p-4 space-y-2">
                  <div className="text-4xl">😊</div>
                  <h4 className="text-sm font-bold text-emerald-850 dark:text-emerald-450">Wellness Checked In!</h4>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-500 font-semibold leading-relaxed">Your mood has been shared. Sarah and David have been notified that you are doing well today.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Select how you are feeling right now:</p>
                  <div className="grid grid-cols-3 gap-3">
                    {([
                      { mood: 'Positive' as const, emoji: '😊', label: 'Feeling Good', hover: 'hover:bg-emerald-50 hover:border-emerald-300 dark:hover:bg-emerald-950/20' },
                      { mood: 'Neutral' as const, emoji: '😐', label: 'Just Okay', hover: 'hover:bg-slate-100 hover:border-slate-350 dark:hover:bg-zinc-800' },
                      { mood: 'Negative' as const, emoji: '🙁', label: 'Not Great', hover: 'hover:bg-red-50 hover:border-red-300 dark:hover:bg-red-950/20' },
                    ]).map(item => (
                      <button key={item.mood} onClick={() => handleWellnessCheck(item.mood)}
                        className={`flex flex-col items-center gap-2 p-5 bg-slate-50 border border-slate-200 dark:bg-zinc-900/50 dark:border-zinc-800 rounded-2xl cursor-pointer group transition-all ${item.hover}`}>
                        <span className="text-4xl group-hover:scale-110 transition-transform">{item.emoji}</span>
                        <span className="text-[10px] font-bold text-slate-700 dark:text-zinc-300">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Appointment + Tasks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-400 dark:text-zinc-555 uppercase tracking-widest flex items-center gap-1.5">
                <Calendar className="h-4 w-4" /> Upcoming Appointment
              </h3>
              {upcomingApt ? (
                <div className="p-4 bg-primary-50/50 dark:bg-primary-950/15 border border-primary-200/40 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-black bg-primary-100 text-primary-850 dark:bg-primary-950 dark:text-primary-350 px-2 py-0.5 rounded-md">{upcomingApt.type}</span>
                    <span className="text-[10px] font-semibold text-slate-500">{new Date(upcomingApt.date).toLocaleDateString(undefined, { weekday: 'long' })}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 dark:text-white leading-snug">{upcomingApt.title}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-zinc-555 leading-relaxed mt-1">{upcomingApt.description}</p>
                  </div>
                  <div className="pt-2 border-t border-primary-200/20 text-xs text-primary-750 dark:text-primary-350 font-bold flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(upcomingApt.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — David will arrange transport
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-4 text-center">No upcoming appointments scheduled</p>
              )}
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-400 dark:text-zinc-555 uppercase tracking-widest flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4" /> Today&apos;s Care Schedule
              </h3>
              {maryPlan ? (
                <div className="space-y-3">
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase text-indigo-500 tracking-wider mb-2">Morning Routine</h4>
                    <ul className="space-y-1.5">
                      {maryPlan.morningTasks.slice(1, 4).map((task, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-zinc-900">
                    <h4 className="text-[10px] font-extrabold uppercase text-emerald-500 tracking-wider mb-2">Afternoon Routine</h4>
                    <ul className="space-y-1.5">
                      {maryPlan.afternoonTasks.slice(0, 3).map((task, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-4 text-center">No care tasks mapped</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* LIFE TIMELINE TAB (Feature #22 style) */}
      {activeTab === 'timeline' && (
        <div className="space-y-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 p-6 rounded-3xl shadow-sm">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-zinc-900">
            <Award className="h-5 w-5 text-emerald-500" />
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">My Life Journey Timeline</h2>
              <p className="text-xs text-slate-500">Milestones, achievements, and special moments shared on CareBridge</p>
            </div>
          </div>
          <div className="relative pl-6 border-l-2 border-slate-200 dark:border-zinc-800 space-y-8">
            {timelineMilestones.map((m, i) => (
              <div key={i} className="relative">
                {/* Dot */}
                <div className="absolute -left-9 top-1.5 h-6 w-6 rounded-full bg-white dark:bg-zinc-900 border-2 border-primary-500 flex items-center justify-center text-xs">
                  {m.icon}
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{m.date}</span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{m.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">{m.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NUTRITION TRACKER TAB (Feature #13) */}
      {activeTab === 'wellness' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Meals Logger */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-zinc-900">
              <span className="p-3 bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400 rounded-2xl">
                <MealIcon className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Nutrition & Meal Logger</h2>
                <p className="text-xs text-slate-500 font-medium">Log what you ate today</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { key: 'breakfast' as const, label: 'Breakfast', menu: 'Low-sodium oatmeal with berries', icon: '🥣' },
                { key: 'lunch' as const, label: 'Lunch', menu: 'Chicken soup & Whole wheat bread', icon: '🍲' },
                { key: 'dinner' as const, label: 'Dinner', menu: 'Baked salmon with steamed broccoli', icon: '🍣' },
              ].map(meal => (
                <button
                  key={meal.key}
                  onClick={() => setMeals(p => ({ ...p, [meal.key]: !p[meal.key] }))}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    meals[meal.key]
                      ? 'bg-emerald-50/50 border-emerald-250 text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900 dark:text-emerald-300'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 dark:bg-zinc-900/50 dark:border-zinc-800 dark:hover:bg-zinc-800/80 text-slate-800 dark:text-zinc-200 hover:border-slate-350'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{meal.icon}</span>
                    <div>
                      <h4 className="text-sm font-bold">{meal.label}</h4>
                      <p className="text-[11px] font-semibold text-slate-500">{meal.menu}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                    meals[meal.key] ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-850 dark:bg-amber-950/40 dark:text-amber-300'
                  }`}>
                    {meals[meal.key] ? 'Eaten ✓' : 'Pending'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Water Hydration */}
          <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-zinc-900">
              <span className="p-3 bg-cyan-50 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-400 rounded-2xl">
                💧
              </span>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Water & Hydration</h2>
                <p className="text-xs text-slate-500 font-medium">Goal: 1500 ml daily</p>
              </div>
            </div>
            <div className="text-center py-4 bg-slate-50 dark:bg-zinc-950 border border-slate-150 dark:border-zinc-900 rounded-2xl space-y-3">
              <p className="text-3xl font-black text-slate-900 dark:text-white">{meals.waterMl} ml</p>
              <div className="w-48 h-3 bg-slate-200 dark:bg-zinc-900 mx-auto rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full transition-all" style={{ width: `${Math.min(100, (meals.waterMl/1500)*100)}%` }} />
              </div>
              <p className="text-[11px] text-slate-455 font-bold">Progress: {Math.round((meals.waterMl/1500)*100)}% of goal</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => handleLogWater(250)} className="py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-xs shadow-sm transition-all cursor-pointer">
                +250 ml (1 glass)
              </button>
              <button onClick={() => handleLogWater(500)} className="py-2.5 bg-cyan-750 hover:bg-cyan-700 text-white font-bold rounded-xl text-xs shadow-sm transition-all cursor-pointer">
                +500 ml (1 bottle)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITY & ENGAGEMENT TAB (Feature #14) */}
      {activeTab === 'schedule' && (
        <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-zinc-900">
            <div className="flex items-center gap-3">
              <span className="p-3 bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400 rounded-2xl">
                <Compass className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Activity & Engagement Center</h2>
                <p className="text-xs text-slate-500 font-medium">Keep active, social, and track your daily wellness tasks</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-extrabold uppercase text-slate-455 block">Activity Care Score</span>
              <span className="text-xl font-black text-indigo-600">{Math.round((activities.filter(a=>a.completed).length / activities.length)*100)}%</span>
            </div>
          </div>

          <div className="space-y-3">
            {activities.map(a => (
              <button
                key={a.id}
                onClick={() => handleToggleActivity(a.id)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  a.completed
                    ? 'bg-emerald-50/50 border-emerald-250 text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900 dark:text-emerald-300'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 dark:bg-zinc-900/50 dark:border-zinc-800 dark:hover:bg-zinc-800/80 text-slate-800 dark:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{a.completed ? '🎉' : '🎯'}</span>
                  <div>
                    <h4 className="text-sm font-bold">{a.name}</h4>
                    <p className="text-[10px] text-slate-500 font-semibold">Time: {a.time} • Gain +{a.points} pts</p>
                  </div>
                </div>
                <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                  a.completed ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-slate-200 text-slate-600'
                }`}>
                  {a.completed ? 'Completed ✓' : 'Mark Done'}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* AI Companion Chat Panel */}
      {aiOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white dark:bg-zinc-955 h-full flex flex-col shadow-2xl">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary-600 to-indigo-650 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-amber-300 animate-spin" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">AI Care Companion</h3>
                  <p className="text-[10px] text-primary-100">Mary&apos;s personal health guide</p>
                </div>
              </div>
              <button onClick={() => setAiOpen(false)} className="text-xs font-bold px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white cursor-pointer">Close</button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {chatHistory.map((chat, idx) => (
                <div key={idx} className={`flex flex-col ${chat.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed font-semibold ${
                    chat.sender === 'user'
                      ? 'bg-primary-600 text-white rounded-tr-none shadow-md'
                      : 'bg-slate-100 text-slate-800 dark:bg-zinc-900 dark:text-zinc-200 rounded-tl-none border border-slate-200/50 dark:border-zinc-800/80'
                  }`}>
                    {chat.text}
                  </div>
                  {chat.sender === 'ai' && (
                    <button onClick={() => handleReadAloud(chat.text)}
                      className="mt-1 flex items-center gap-1 text-[9px] font-bold text-primary-650 hover:underline px-1 py-0.5 cursor-pointer">
                      <Volume2 className="h-3 w-3" /> Read Aloud
                    </button>
                  )}
                </div>
              ))}
              {isReadingAloud && (
                <div className="p-3 bg-slate-50 dark:bg-zinc-900/60 rounded-xl border border-slate-200/60 dark:border-zinc-800/80 flex items-center gap-3">
                  <div className="flex gap-0.5 items-end h-4">
                    {[2, 4, 3, 1, 4, 2, 3].map((h, i) => (
                      <span key={i} className="w-0.5 bg-primary-600 rounded-full voice-wave" style={{ height: `${h * 4}px`, animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 italic">Reading aloud…</span>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="p-3 border-t border-slate-100 dark:border-zinc-900 bg-slate-50/50 dark:bg-zinc-950 space-y-1.5">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Suggested Questions</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'What does Amlodipine do?',
                  'When is my next doctor visit?',
                  'How much water should I drink?',
                  'Call my family',
                ].map((q, i) => (
                  <button key={i} onClick={() => { triggerAiResponse(q); }}
                    className="text-[10px] font-bold px-2.5 py-1.5 bg-white border border-slate-200 hover:border-primary-400 hover:bg-primary-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-primary-500 dark:hover:bg-primary-950/20 rounded-lg text-left cursor-pointer">
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form onSubmit={handleSendChat} className="p-3 border-t border-slate-200/80 dark:border-zinc-850 flex gap-2 bg-white dark:bg-zinc-955">
              <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)}
                placeholder="Ask your AI companion…"
                className="flex-grow px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50 dark:bg-zinc-900 text-xs focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white" />
              <button type="submit" className="p-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl shadow-md cursor-pointer active:scale-95 shrink-0">
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
