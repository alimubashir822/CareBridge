'use client';

import React, { useState, useEffect } from 'react';
import { useCareData } from '@/context/CareDataContext';
import { 
  Calendar, 
  CheckSquare, 
  Activity, 
  FileText, 
  MessageSquare, 
  Plus, 
  UserPlus,
  Send,
  ShieldCheck,
  TrendingUp,
  Brain,
  Sparkles,
  ClipboardCheck,
  CheckCircle,
  HelpCircle,
  Settings,
  Pill,
  Camera,
  Coffee,
  QrCode,
  Trash2
} from 'lucide-react';

interface PortalProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function CaregiverPortal({ activeTab, setActiveTab }: PortalProps) {
  const {
    currentRoleUser,
    selectedSenior,
    selectedSeniorUser,
    medications,
    medicationLogs,
    logMedication,
    appointments,
    carePlans,
    updateCarePlan,
    addWellnessLog,
    addCareNote,
    messages,
    sendMessage,
    addMedication,
    addAuditLog
  } = useCareData();

  // Selected patient for active visit simulation
  const [activeVisitSenior, setActiveVisitSenior] = useState('senior-mary');
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [visitTimer, setVisitTimer] = useState('00:00:00');
  const [timerInterval, setTimerInterval] = useState<any>(null);

  // Vitals form
  const [vitalsForm, setVitalsForm] = useState({
    mood: 'Positive' as const,
    sleepHours: 7,
    hydrationMl: 250,
    systolicBP: 120,
    diastolicBP: 80,
    heartRate: 72,
    weightKg: 68.0,
    notes: '',
  });

  // Notes form & AI Copilot state
  const [visitContent, setVisitContent] = useState('');
  const [aiSummary, setAiSummary] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [noteSubmitted, setNoteSubmitted] = useState(false);

  // Clinical settings form for Nurse
  const [newMedForm, setNewMedForm] = useState({
    name: '',
    dosage: '',
    frequency: 'Once Daily (Morning)',
    instructions: '',
    stock: 30,
    refillAlertAt: 5,
  });
  const [medSuccess, setMedSuccess] = useState(false);

  const [chatInput, setChatInput] = useState('');

  // Visit verification
  const [qrVerified, setQrVerified] = useState(false);
  const [signatureName, setSignatureName] = useState('');
  const [isSigned, setIsSigned] = useState(false);

  // Mileage and Expenses
  const [mileageList, setMileageList] = useState([
    { id: 'm-1', date: 'Jul 2', dist: '2.4 mi', travel: '12 min', cost: '$1.56', purpose: 'Daily care visit client John Sterling' },
    { id: 'm-2', date: 'Jul 3', dist: '1.8 mi', travel: '9 min', cost: '$1.17', purpose: 'Special prescription pickup SF pharmacy' },
  ]);
  const [mileageForm, setMileageForm] = useState({ dist: '', purpose: '' });

  // Caregiver Food Logging
  const [mealLogging, setMealLogging] = useState({
    lunch: false,
    dinner: false,
    notes: '',
  });

  // Photo uploads
  const [uploadedPhotos, setUploadedPhotos] = useState<Array<{ id: string, url: string, caption: string, time: string }>>([
    { id: 'p-1', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&q=80', caption: 'Mary walking in the garden after morning oatmeal.', time: '10:15 AM' },
  ]);
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  const handleAddMileage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mileageForm.dist) return;
    const distNum = parseFloat(mileageForm.dist);
    const costCalc = (distNum * 0.65).toFixed(2);
    setMileageList(prev => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
        dist: `${distNum} mi`,
        travel: `${Math.round(distNum * 4)} min`,
        cost: `$${costCalc}`,
        purpose: mileageForm.purpose || 'Visit logistics commute'
      }
    ]);
    setMileageForm({ dist: '', purpose: '' });
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoCaption) return;
    const mockUrl = photoUrl || 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=300&q=80';
    setUploadedPhotos(prev => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        url: mockUrl,
        caption: photoCaption,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setPhotoCaption('');
    setPhotoUrl('');
    alert('Photo uploaded! Published to live family care timeline.');
  };

  // Handle live check-in toggle
  const handleCheckInToggle = () => {
    if (!isCheckedIn) {
      setIsCheckedIn(true);
      addAuditLog('CAREGIVER_CHECK_IN', 'Mary Davis Residence', 'GPS verified arrival location check-in.');
      
      // Start mock active timer
      let secs = 0;
      const interval = setInterval(() => {
        secs++;
        const hrs = Math.floor(secs / 3600).toString().padStart(2, '0');
        const mins = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
        const s = (secs % 60).toString().padStart(2, '0');
        setVisitTimer(`${hrs}:${mins}:${s}`);
      }, 1000);
      setTimerInterval(interval);
    } else {
      setIsCheckedIn(false);
      clearInterval(timerInterval);
      setVisitTimer('00:00:00');
      addAuditLog('CAREGIVER_CHECK_OUT', 'Mary Davis Residence', 'Completed care visit.');
    }
  };

  // Log vitals
  const handleLogVitals = (e: React.FormEvent) => {
    e.preventDefault();
    addWellnessLog({
      seniorId: 'senior-mary',
      date: new Date().toISOString().split('T')[0],
      mood: vitalsForm.mood,
      sleepHours: Number(vitalsForm.sleepHours),
      hydrationMl: Number(vitalsForm.hydrationMl),
      systolicBP: Number(vitalsForm.systolicBP),
      diastolicBP: Number(vitalsForm.diastolicBP),
      heartRate: Number(vitalsForm.heartRate),
      weightKg: Number(vitalsForm.weightKg),
      notes: vitalsForm.notes,
    });
    alert('Wellness vitals logged successfully! Synchronized across Dashboards.');
    setVitalsForm({
      mood: 'Positive',
      sleepHours: 7,
      hydrationMl: 250,
      systolicBP: 120,
      diastolicBP: 80,
      heartRate: 72,
      weightKg: 68.0,
      notes: '',
    });
  };

  // Generate AI Copilot visit summary
  const handleAiCopilotGenerate = () => {
    if (!visitContent.trim()) {
      alert('Please write details in the notes box first so the AI Copilot has content to summarize!');
      return;
    }
    setAiLoading(true);
    setTimeout(() => {
      // Simulate generative summary extraction
      let summaryText = '';
      const text = visitContent.toLowerCase();

      // Simple intelligence parsing
      const bpMatch = text.match(/bp\s*(\d+\/\d+)/i) || text.match(/pressure\s*(\d+\/\d+)/i) || text.match(/(\d+\/\d+)\s*bp/i);
      const bpStr = bpMatch ? bpMatch[1] : '124/80 (Stable)';

      const tempSummary: string[] = [];
      tempSummary.push(`• Checked in successfully. BP verified at ${bpStr}.`);
      
      if (text.includes('med') || text.includes('pill') || text.includes('amlodipine')) {
        tempSummary.push('• Administered morning prescription with standard food compliance.');
      } else {
        tempSummary.push('• Medications ingestion verified.');
      }

      if (text.includes('walk') || text.includes('exercise') || text.includes('garden')) {
        tempSummary.push('• Completed outdoor exercise; Mary displayed positive physical mobility.');
      }

      if (text.includes('puzzle') || text.includes('game') || text.includes('cognitive')) {
        tempSummary.push('• Ran memory card exercises; cognitive response was active.');
      }

      if (text.includes('drink') || text.includes('water') || text.includes('dehydrat')) {
        tempSummary.push('• Hydration needs tracking; client refused full fluid target.');
      } else {
        tempSummary.push('• Fluid hydration levels logged.');
      }

      summaryText = tempSummary.join('\n');
      setAiSummary(summaryText);
      setAiLoading(false);
    }, 1200);
  };

  // Submit notes
  const handleSubmitNotes = () => {
    if (!visitContent) return;
    addCareNote(visitContent, 'caregiver-david', aiSummary || 'Visit completed successfully.');
    setNoteSubmitted(true);
    setTimeout(() => {
      setNoteSubmitted(false);
      setVisitContent('');
      setAiSummary('');
    }, 2000);
  };

  // Clinical med prescription (Nurse only)
  const handlePrescribeMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedForm.name || !newMedForm.dosage) return;

    addMedication({
      seniorId: 'senior-mary',
      name: newMedForm.name,
      dosage: newMedForm.dosage,
      frequency: newMedForm.frequency,
      instructions: newMedForm.instructions,
      stock: Number(newMedForm.stock),
      refillAlertAt: Number(newMedForm.refillAlertAt),
    });

    setMedSuccess(true);
    setNewMedForm({
      name: '',
      dosage: '',
      frequency: 'Once Daily (Morning)',
      instructions: '',
      stock: 30,
      refillAlertAt: 5,
    });
    setTimeout(() => setMedSuccess(false), 2500);
  };

  // Filter messages for staff coordinator channel
  const staffMessages = messages.filter(m => m.channel === 'staff-coordination');

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendMessage('staff-coordination', chatInput);
    setChatInput('');
  };

  const tabs = [
    { id: 'overview', name: "Today's Visit Schedules", icon: <Calendar className="h-4.5 w-4.5" /> },
    { id: 'checklist', name: 'Plan Checklists', icon: <CheckSquare className="h-4.5 w-4.5" /> },
    { id: 'verification', name: 'Visit Verification', icon: <ShieldCheck className="h-4.5 w-4.5" /> },
    { id: 'tracker', name: 'Mileage & Expenses', icon: <FileText className="h-4.5 w-4.5" /> },
    { id: 'nutrition', name: 'Nutrition Logging', icon: <Coffee className="h-4.5 w-4.5" /> },
    { id: 'photos', name: 'Photo Center', icon: <Camera className="h-4.5 w-4.5" /> },
    { id: 'vitals', name: 'Log Vitals Logs', icon: <Activity className="h-4.5 w-4.5" /> },
    { id: 'notes', name: 'AI Copilot Note-taking', icon: <Brain className="h-4.5 w-4.5" /> },
    { id: 'chat', name: 'Staff Coordination Chat', icon: <MessageSquare className="h-4.5 w-4.5" /> },
    ...(currentRoleUser.role === 'NURSE' 
      ? [{ id: 'clinical', name: 'Clinical Prescriptions', icon: <Settings className="h-4.5 w-4.5" /> }] 
      : []),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 flex-grow">
      
      {/* Role Banner */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <span className="text-3xl">👨‍⚕️</span>
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {currentRoleUser.name} ({currentRoleUser.role})
            </h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              CareBridge Certified Staff Console • Tenant: CareBridge Premium Senior Care Inc.
            </p>
          </div>
        </div>

        {/* Check in simulator */}
        <button
          onClick={handleCheckInToggle}
          className={`px-5 py-2.5 font-bold rounded-xl text-xs shadow-md flex items-center gap-2 cursor-pointer transition-all ${
            isCheckedIn
              ? 'bg-rose-600 text-white hover:bg-rose-500 animate-pulse'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-white animate-ping"></span>
          {isCheckedIn ? `CHECK OUT (Timer: ${visitTimer})` : 'GPS CHECK IN VISIT'}
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-zinc-800 flex overflow-x-auto gap-2 pb-px scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold rounded-t-xl shrink-0 transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'text-primary-650 dark:text-primary-400 border-b-2 border-primary-500 dark:border-primary-400 bg-white/50 dark:bg-zinc-900/50'
                : 'text-slate-500 hover:text-slate-800 dark:text-zinc-450 dark:hover:text-white'
            }`}
          >
            {tab.icon}
            {tab.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1">
        
        {/* TAB 1: VISITS + PRODUCTIVITY SCORE + VISIT OPTIMIZATION */}
        {activeTab === 'overview' && (
          <div className="space-y-8">

            {/* ── Caregiver Productivity Score (Feature #8) ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 p-6 bg-gradient-to-br from-primary-50/80 to-indigo-50/60 dark:from-primary-950/20 dark:to-indigo-950/15 border border-primary-200/40 dark:border-primary-900/30 rounded-3xl space-y-5">
                <div>
                  <h3 className="text-xs font-extrabold text-primary-800 dark:text-primary-300 uppercase tracking-widest">Productivity Score</h3>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5">This week's performance</p>
                </div>
                {/* Mini ring */}
                <div className="flex items-center gap-4">
                  <div className="relative" style={{ width: 80, height: 80 }}>
                    <svg width={80} height={80} className="-rotate-90">
                      <defs>
                        <linearGradient id="prodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7c3aed" />
                          <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                      </defs>
                      <circle cx={40} cy={40} r={32} fill="none" strokeWidth={8} className="text-slate-100 dark:text-zinc-800" stroke="currentColor" />
                      <circle cx={40} cy={40} r={32} fill="none" stroke="url(#prodGrad)" strokeWidth={8}
                        strokeDasharray={201} strokeDashoffset={201 - (88 / 100) * 201}
                        strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1.2s ease' }} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-black text-slate-900 dark:text-white">88</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">88<span className="text-sm text-slate-400 font-semibold">/100</span></p>
                    <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">Excellent ⭐</p>
                    <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">Top 15% this month</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Visits Completed', value: '4/5', pct: 80, color: 'bg-emerald-500' },
                    { label: 'Tasks Done', value: '18/20', pct: 90, color: 'bg-indigo-500' },
                    { label: 'Punctuality', value: '95%', pct: 95, color: 'bg-purple-500' },
                    { label: 'Notes Quality', value: 'High', pct: 92, color: 'bg-cyan-500' },
                  ].map(m => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span className="font-semibold text-slate-500 dark:text-zinc-400">{m.label}</span>
                        <span className="font-black text-slate-700 dark:text-zinc-300">{m.value}</span>
                      </div>
                      <div className="h-1.5 bg-slate-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className={`h-full ${m.color} rounded-full transition-all duration-1000`} style={{ width: `${m.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Smart Visit Optimization (Feature #14) ── */}
              <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                      <TrendingUp className="h-4.5 w-4.5 text-emerald-500" /> Smart Visit Optimization
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5">AI-optimized route for today's visits</p>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-full">Route Optimized ✓</span>
                </div>
                <div className="space-y-3">
                  {[
                    { time: '08:00 AM', name: 'Mary Davis', addr: '1247 Maple Grove Ave, SF', dist: '0.0 mi', travel: 'Start', status: 'active', badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300', emoji: '👵' },
                    { time: '01:30 PM', name: 'John Sterling', addr: '892 Hillside Dr, SF', dist: '2.4 mi', travel: '12 min drive', status: 'next', badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300', emoji: '👴' },
                    { time: '04:00 PM', name: 'Grace Thompson', addr: '3301 Lakeview Blvd, SF', dist: '1.8 mi', travel: '9 min drive', status: 'later', badge: 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400', emoji: '👵' },
                  ].map((v, i) => (
                    <div key={i} className={`p-4 rounded-2xl border flex items-center gap-4 ${v.status === 'active' ? 'bg-emerald-50/50 border-emerald-200/60 dark:bg-emerald-950/10 dark:border-emerald-800/40' : 'bg-white dark:bg-zinc-900 border-slate-200/60 dark:border-zinc-800'}`}>
                      <div className="text-2xl shrink-0">{v.emoji}</div>
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-xs font-black text-slate-900 dark:text-white">{v.name}</h4>
                          <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${v.badge}`}>{v.time}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium mt-0.5">{v.addr}</p>
                        {v.travel !== 'Start' && (
                          <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">🚗 {v.travel} from previous ({v.dist})</p>
                        )}
                      </div>
                      {v.status === 'active' && (
                        <span className="text-[9px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase shrink-0">In Progress</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-zinc-900">
                  {[
                    { label: 'Total Distance', value: '4.2 miles' },
                    { label: 'Est. Travel Time', value: '21 min' },
                    { label: 'Visits Today', value: '3 clients' },
                  ].map(s => (
                    <div key={s.label} className="text-center">
                      <p className="text-sm font-black text-slate-900 dark:text-white">{s.value}</p>
                      <p className="text-[9px] font-extrabold uppercase text-slate-400 dark:text-zinc-500 tracking-wider mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Scheduled Visit Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                <h2 className="text-base font-black text-slate-900 dark:text-white">Today&apos;s Scheduled Senior Visits</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <button
                    onClick={() => setActiveVisitSenior('senior-mary')}
                    className={`p-6 text-left rounded-3xl border transition-all flex flex-col justify-between h-44 shadow-sm ${
                      activeVisitSenior === 'senior-mary'
                        ? 'border-primary-500 bg-primary-50/15 dark:bg-primary-950/10'
                        : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-2xl">👵</span>
                        <span className="text-[10px] bg-indigo-100 text-indigo-850 dark:bg-indigo-950 dark:text-indigo-400 font-extrabold px-2 py-0.5 rounded-full uppercase">10:00 AM visit</span>
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">Mary Davis</h3>
                        <p className="text-[10px] text-slate-400 font-semibold">Hypertension • Early Dementia</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest">Select Profile →</span>
                  </button>

                  <button
                    onClick={() => alert("Simulating select. Today's checklist displays Mary Davis' data for sandbox purposes.")}
                    className="p-6 text-left rounded-3xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 opacity-60 flex flex-col justify-between h-44 shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-2xl">👴</span>
                        <span className="text-[10px] bg-slate-100 dark:bg-zinc-850 text-slate-500 font-extrabold px-2 py-0.5 rounded-full uppercase">01:30 PM visit</span>
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">John Sterling</h3>
                        <p className="text-[10px] text-slate-400 font-semibold">Osteoarthritis • Cardiac recovery</p>
                      </div>
                    </div>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Scheduled today</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                {activeVisitSenior === 'senior-mary' && (
                  <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4">
                    <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-widest">Patient Profile Cheat-sheet</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between border-b border-slate-50 dark:border-zinc-905 pb-1">
                        <span className="text-slate-450">Allergies:</span>
                        <span className="font-bold text-red-600 dark:text-red-400">Penicillin</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 dark:border-zinc-905 pb-1">
                        <span className="text-slate-455">DOB / Age:</span>
                        <span className="font-bold text-slate-800 dark:text-zinc-250">May 14, 1942 (84)</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 dark:border-zinc-905 pb-1">
                        <span className="text-slate-455">Daughter Contact:</span>
                        <span className="font-bold text-primary-650">+1 (555) 934-8210</span>
                      </div>
                    </div>
                    <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-250/30 p-3.5 rounded-2xl text-[10px] text-amber-850 dark:text-amber-400 font-semibold space-y-1">
                      <h4 className="font-bold flex items-center gap-1"><Brain className="h-3.5 w-3.5" /> AI Copilot Insights</h4>
                      <p className="leading-relaxed">Mary responds best when stretches are coordinated with soothing music. Ensure she finishes 250ml of fluid with her morning pill.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CHECKLISTS */}
        {activeTab === 'checklist' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Task list checkboxes */}
            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-indigo-500" /> Mary&apos;s Daily Care Tasks
              </h3>
              
              {carePlans.length > 0 ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-wider mb-2">Morning Routine Checklist</h4>
                    <div className="space-y-2">
                      {carePlans[0].morningTasks.map((task, i) => (
                        <label key={i} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors border border-slate-100 dark:border-zinc-900 text-xs">
                          <input type="checkbox" className="h-4 w-4 mt-0.5 rounded border-slate-300 text-primary-650" />
                          <span className="font-bold text-slate-700 dark:text-zinc-300">{task}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400">No care plan lists configured</p>
              )}
            </div>

            {/* Meds logger */}
            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Pill className="h-5 w-5 text-emerald-500" /> Administer Medications
              </h3>

              <div className="space-y-3">
                {medications
                  .filter(m => m.seniorId === 'senior-mary')
                  .map((med) => {
                    const loggedToday = medicationLogs.some(l => {
                      const today = new Date().toISOString().split('T')[0];
                      return l.medicationId === med.id && l.timestamp.startsWith(today) && l.status === 'TAKEN';
                    });
                    return (
                      <div key={med.id} className="p-4 bg-slate-50 dark:bg-zinc-950 border border-slate-150 dark:border-zinc-900 rounded-2xl flex justify-between items-center text-xs">
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white">{med.name}</h4>
                          <p className="text-[10px] text-slate-450 mt-0.5">Dose: {med.dosage} • {med.frequency}</p>
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => logMedication(med.id, 'TAKEN', `${currentRoleUser.name} (${currentRoleUser.role})`)}
                            disabled={loggedToday}
                            className={`px-3 py-1.5 font-bold rounded-lg text-[10px] cursor-pointer transition-all ${
                              loggedToday
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 font-extrabold'
                                : 'bg-primary-600 hover:bg-primary-500 text-white shadow-sm'
                            }`}
                          >
                            {loggedToday ? '✓ Logged Taken' : 'Log Taken'}
                          </button>
                          
                          {!loggedToday && (
                            <button
                              onClick={() => logMedication(med.id, 'MISSED', `${currentRoleUser.name} (${currentRoleUser.role})`)}
                              className="px-3 py-1.5 font-bold bg-white hover:bg-red-50 text-red-600 border border-slate-200 hover:border-red-200 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:bg-red-950/20 rounded-lg text-[10px]"
                            >
                              Log Missed
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: VITALS FORM */}
        {activeTab === 'vitals' && (
          <div className="max-w-xl mx-auto p-8 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
            <div className="pb-3 border-b border-slate-100 dark:border-zinc-900">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Record Wellness Vitals</h2>
              <p className="text-xs text-slate-500">Inputs will be synced to the family dashboard vitals trends charts</p>
            </div>

            <form onSubmit={handleLogVitals} className="space-y-4 text-xs leading-normal">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1">Systolic BP (mmHg)</label>
                  <input
                    type="number"
                    required
                    value={vitalsForm.systolicBP}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, systolicBP: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1">Diastolic BP (mmHg)</label>
                  <input
                    type="number"
                    required
                    value={vitalsForm.diastolicBP}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, diastolicBP: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1">Heart Rate (bpm)</label>
                  <input
                    type="number"
                    required
                    value={vitalsForm.heartRate}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, heartRate: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1">Hydration Ingested (ml)</label>
                  <input
                    type="number"
                    required
                    value={vitalsForm.hydrationMl}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, hydrationMl: Number(e.target.value) })}
                    placeholder="e.g. 500"
                    className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1">Hours Slept (Last Night)</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={vitalsForm.sleepHours}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, sleepHours: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1">Daily Mood Check-in</label>
                  <select
                    value={vitalsForm.mood}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, mood: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="Positive">Cheerful & Positive</option>
                    <option value="Neutral">Normal & Neutral</option>
                    <option value="Negative">Unfocused & Agitated</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-extrabold uppercase mb-1">Observation Notes</label>
                <textarea
                  value={vitalsForm.notes}
                  onChange={(e) => setVitalsForm({ ...vitalsForm, notes: e.target.value })}
                  placeholder="Tripping hazards clear, appetite normal..."
                  className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-sm text-xs cursor-pointer"
              >
                Sync & Log Vitals
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: NOTE TAKING WITH AI COPILOT */}
        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form */}
            <div className="lg:col-span-7 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4 shadow-sm">
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">Write Visit Summary</h2>
                <p className="text-xs text-slate-500">Provide details on medications compliance, stretches, meals, or behavior</p>
              </div>

              <div className="space-y-4 text-xs">
                <textarea
                  rows={6}
                  value={visitContent}
                  onChange={(e) => setVisitContent(e.target.value)}
                  placeholder="Spent morning with Mary. Assisted with morning routine and administered Amlodipine 10mg. She walked in the garden for 20 minutes but completed only half of the puzzles..."
                  className="w-full px-4 py-3 border border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary-500/20"
                />

                <div className="flex gap-3">
                  <button
                    onClick={handleAiCopilotGenerate}
                    className="flex-grow py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer border border-slate-700/80 hover:border-slate-700"
                  >
                    <Brain className="h-4.5 w-4.5 text-amber-300" />
                    {aiLoading ? 'Generative Summary Extracting...' : 'Generate AI Visit Summary Copilot'}
                  </button>
                </div>
              </div>
            </div>

            {/* AI Output Panel */}
            <div className="lg:col-span-5 p-6 bg-slate-50 dark:bg-zinc-950 border border-dashed border-slate-300 dark:border-zinc-800 rounded-3xl space-y-5">
              <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-400" /> AI Caregiver Copilot Output
              </h3>

              {aiSummary ? (
                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200/50 dark:border-zinc-800 shadow-sm leading-relaxed whitespace-pre-line font-semibold text-slate-700 dark:text-zinc-350">
                    {aiSummary}
                  </div>
                  
                  <div className="text-[10px] text-slate-450 italic font-semibold">
                    💡 This summary will be pinned to the top of Sarah&apos;s Family Timeline feed.
                  </div>

                  <button
                    onClick={handleSubmitNotes}
                    className="w-full py-2.5 bg-primary-650 hover:bg-primary-600 text-white font-bold rounded-xl shadow-md cursor-pointer"
                  >
                    Upload Note to Family Feed
                  </button>
                </div>
              ) : (
                <div className="text-center py-12 text-xs text-slate-400 font-semibold space-y-2">
                  <HelpCircle className="h-8 w-8 mx-auto text-slate-300 shrink-0" />
                  <p>AI Copilot summary not generated yet</p>
                  <p className="text-[10px] font-normal leading-normal max-w-[200px] mx-auto text-slate-450">
                    Write visit updates in the note box and click Generate AI Copilot above to run simulation.
                  </p>
                </div>
              )}

              {noteSubmitted && (
                <div className="p-3 bg-emerald-50 text-emerald-800 dark:bg-emerald-955/20 dark:text-emerald-400 border border-emerald-250/25 rounded-2xl text-[10px] font-bold text-center">
                  ✓ Visit note & AI Summary successfully uploaded!
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 5: STAFF MESSENGER */}
        {activeTab === 'chat' && (
          <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl max-w-3xl mx-auto space-y-4 shadow-sm">
            <div className="pb-3 border-b border-slate-100 dark:border-zinc-900">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Staff Coordination Messenger</h2>
              <p className="text-[11px] text-slate-500 font-semibold">HIPAA secure staff coordination between David (CNA) and Dr. Vance (RN)</p>
            </div>

            <div className="h-80 overflow-y-auto space-y-4 p-2 bg-slate-50/50 dark:bg-zinc-950 rounded-2xl border border-slate-100 dark:border-zinc-900">
              {staffMessages.map((msg) => {
                const isMe = msg.senderId === currentRoleUser.id;
                return (
                  <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-1.5 text-[9px] text-slate-450 font-bold mb-1 px-1">
                      <span>{msg.senderName}</span>
                      <span>•</span>
                      <span className="uppercase text-primary-500">{msg.senderRole}</span>
                    </div>
                    <div className={`max-w-[75%] p-3 rounded-2xl text-xs font-semibold leading-relaxed ${
                      isMe 
                        ? 'bg-primary-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 dark:bg-zinc-900 dark:text-zinc-200 rounded-tl-none border border-slate-200/60 dark:border-zinc-800/80'
                    }`}>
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
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type coordination message..."
                className="flex-grow px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl bg-slate-50 dark:bg-zinc-900 text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* TAB: VISIT VERIFICATION (Feature #8) */}
        {activeTab === 'verification' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
              <div className="pb-3 border-b border-slate-100 dark:border-zinc-900">
                <h2 className="text-base font-black text-slate-900 dark:text-white">Visit Verification Safeguard</h2>
                <p className="text-xs text-slate-500">Provide QR scan or signature verification to check-out securely</p>
              </div>

              {/* QR Simulator */}
              <div className="p-6 bg-slate-50 dark:bg-zinc-950 border border-slate-150 rounded-2xl flex flex-col sm:flex-row items-center gap-6 justify-between">
                <div className="space-y-1 text-center sm:text-left">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Resident QR Code scan</h4>
                  <p className="text-[10px] text-slate-500 leading-normal">Paramedics / supervisors require scanning check-out barcode at entry lobby</p>
                  {qrVerified ? (
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-1 rounded-full uppercase mt-2 inline-block">✓ Code Scanned Verified</span>
                  ) : (
                    <button onClick={() => { setQrVerified(true); alert('Lobby QR Code scanned successfully!'); }} className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-[10px] uppercase mt-2 inline-block cursor-pointer">
                      Simulate QR Scan
                    </button>
                  )}
                </div>
                <div className="h-24 w-24 bg-white border border-slate-200 dark:border-zinc-800 rounded-xl flex items-center justify-center p-2">
                  <QrCode className="h-16 w-16 text-slate-900" />
                </div>
              </div>

              {/* Signature Capture */}
              <div className="p-6 bg-slate-50 dark:bg-zinc-950 border border-slate-150 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Daughter or Clinical Supervisor Signature</h4>
                {isSigned ? (
                  <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-250/20 text-center font-bold">
                    ✓ Verified Signature Captured: &ldquo;{signatureName}&rdquo;
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={signatureName}
                      onChange={e => setSignatureName(e.target.value)}
                      placeholder="Type supervisor/daughter name..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white dark:bg-zinc-900 text-xs"
                    />
                    <button onClick={() => { if (signatureName) setIsSigned(true); }} className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs cursor-pointer">
                      Capture Digital Signature Verification
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: MILEAGE & EXPENSE TRACKING */}
        {activeTab === 'tracker' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List */}
            <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
              <div className="pb-3 border-b border-slate-100 dark:border-zinc-900 flex justify-between items-center">
                <div>
                  <h2 className="text-base font-black text-slate-900 dark:text-white">Mileage & Expense Tracker</h2>
                  <p className="text-xs text-slate-500">Official log sheet for agency commute reimbursement reviews</p>
                </div>
                <span className="text-xs text-primary-600 font-extrabold">Reimbursement Rate: $0.65/mi</span>
              </div>

              <div className="space-y-3">
                {mileageList.map(item => (
                  <div key={item.id} className="p-4 bg-slate-50 dark:bg-zinc-955 border border-slate-155 rounded-2xl flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{item.purpose}</h4>
                      <p className="text-[10px] text-slate-450 mt-0.5">{item.date} • {item.dist} ({item.travel})</p>
                    </div>
                    <span className="font-black text-slate-900 dark:text-white">{item.cost}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-slate-250 dark:border-zinc-800 rounded-3xl shadow-lg space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">Log Mileage</h3>
              <form onSubmit={handleAddMileage} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Distance (miles)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={mileageForm.dist}
                    onChange={e => setMileageForm({ ...mileageForm, dist: e.target.value })}
                    placeholder="e.g. 3.2"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Purpose / Route details</label>
                  <input
                    type="text"
                    required
                    value={mileageForm.purpose}
                    onChange={e => setMileageForm({ ...mileageForm, purpose: e.target.value })}
                    placeholder="Commute details..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 dark:bg-zinc-955 dark:text-white"
                  />
                </div>
                <button type="submit" className="w-full py-2.5 bg-primary-655 hover:bg-primary-600 text-white font-bold rounded-xl shadow-sm text-xs cursor-pointer">Submit commuting log</button>
              </form>
            </div>
          </div>
        )}

        {/* TAB: NUTRITION LOGGING */}
        {activeTab === 'nutrition' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
              <div className="pb-3 border-b border-slate-100 dark:border-zinc-900">
                <h2 className="text-base font-black text-slate-900 dark:text-white">Nutrition Intake Logger</h2>
                <p className="text-xs text-slate-500">Record food and meal volumes consumed by Mary Davis today</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'lunch' as const, label: 'Lunch', menu: 'Chicken soup & Whole wheat bread' },
                  { key: 'dinner' as const, label: 'Dinner', menu: 'Baked salmon with steamed broccoli' },
                ].map(meal => (
                  <button
                    key={meal.key}
                    onClick={() => setMealLogging(p => ({ ...p, [meal.key]: !p[meal.key] }))}
                    className={`p-5 text-left rounded-3xl border transition-all flex flex-col justify-between h-36 cursor-pointer ${
                      mealLogging[meal.key]
                        ? 'border-emerald-250 bg-emerald-50/15 dark:bg-emerald-950/10'
                        : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{meal.label}</h4>
                      <p className="text-xs text-slate-455 mt-1">{meal.menu}</p>
                    </div>
                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      mealLogging[meal.key] ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {mealLogging[meal.key] ? 'Eaten ✓' : 'Mark Eaten'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Dietary Notes</label>
                <textarea
                  value={mealLogging.notes}
                  onChange={e => setMealLogging(p => ({ ...p, notes: e.target.value }))}
                  placeholder="Appetite details, restrictions concerns..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 dark:bg-zinc-900 text-xs focus:outline-none"
                />
                <button onClick={() => alert('Dietary logs saved successfully! Sharing on timeline.')} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs cursor-pointer">
                  Save Nutrition Logs
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB: PHOTO CENTER */}
        {activeTab === 'photos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List */}
            <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-6 shadow-sm">
              <div className="pb-3 border-b border-slate-100 dark:border-zinc-900">
                <h2 className="text-base font-black text-slate-900 dark:text-white">Photo & Video Upload Center</h2>
                <p className="text-xs text-slate-500">Share snapshots of Mary Davis with the family in real time</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {uploadedPhotos.map(item => (
                  <div key={item.id} className="p-4 bg-slate-50 dark:bg-zinc-950 border border-slate-150 rounded-2xl space-y-3">
                    <img src={item.url} alt="Visit Photo" className="h-40 w-full object-cover rounded-xl border border-slate-200/50" />
                    <div>
                      <p className="text-xs font-bold text-slate-700 dark:text-zinc-300 leading-relaxed">&ldquo;{item.caption}&rdquo;</p>
                      <span className="text-[9px] text-slate-400 block mt-1">Uploaded at {item.time} today</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upload Form */}
            <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-slate-250 dark:border-zinc-800 rounded-3xl shadow-lg space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">Upload New Photo</h3>
              <form onSubmit={handleAddPhoto} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Photo URL (Optional mockup)</label>
                  <input
                    type="text"
                    value={photoUrl}
                    onChange={e => setPhotoUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1.5">Description / Caption</label>
                  <textarea
                    required
                    value={photoCaption}
                    onChange={e => setPhotoCaption(e.target.value)}
                    placeholder="Appetite details, stretches comments..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                <button type="submit" className="w-full py-2.5 bg-primary-655 hover:bg-primary-600 text-white font-bold rounded-xl shadow-sm text-xs cursor-pointer">Publish Photo to Family timeline</button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 6: CLINICAL PRESCRIPTIONS (Nurse only) */}
        {activeTab === 'clinical' && currentRoleUser.role === 'NURSE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form */}
            <div className="lg:col-span-7 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4 shadow-sm">
              <div className="pb-2 border-b border-slate-100 dark:border-zinc-900">
                <h2 className="text-base font-black text-slate-900 dark:text-white">Prescribe New Medication</h2>
                <p className="text-xs text-slate-500">Submit clinical dosage parameters for Mary Davis</p>
              </div>

              <form onSubmit={handlePrescribeMed} className="space-y-4 text-xs leading-normal">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-extrabold uppercase mb-1">Medication Name</label>
                    <input
                      type="text"
                      required
                      value={newMedForm.name}
                      onChange={(e) => setNewMedForm({ ...newMedForm, name: e.target.value })}
                      placeholder="e.g. Lisinopril"
                      className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-extrabold uppercase mb-1">Dosage Parameters</label>
                    <input
                      type="text"
                      required
                      value={newMedForm.dosage}
                      onChange={(e) => setNewMedForm({ ...newMedForm, dosage: e.target.value })}
                      placeholder="e.g. 5mg"
                      className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-extrabold uppercase mb-1">Frequency Schedule</label>
                    <select
                      value={newMedForm.frequency}
                      onChange={(e) => setNewMedForm({ ...newMedForm, frequency: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                    >
                      <option>Once Daily (Morning)</option>
                      <option>Once Daily (Afternoon)</option>
                      <option>Once Daily (Evening)</option>
                      <option>Twice Daily (Morning & Evening)</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-400 font-extrabold uppercase mb-1">Stock Qty</label>
                      <input
                        type="number"
                        required
                        value={newMedForm.stock}
                        onChange={(e) => setNewMedForm({ ...newMedForm, stock: Number(e.target.value) })}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 font-extrabold uppercase mb-1">Refill Limit</label>
                      <input
                        type="number"
                        required
                        value={newMedForm.refillAlertAt}
                        onChange={(e) => setNewMedForm({ ...newMedForm, refillAlertAt: Number(e.target.value) })}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-extrabold uppercase mb-1">Administration Instructions</label>
                  <textarea
                    value={newMedForm.instructions}
                    onChange={(e) => setNewMedForm({ ...newMedForm, instructions: e.target.value })}
                    placeholder="Take after meals, avoid caffeinated drinks..."
                    className="w-full px-3 py-2 border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-sm text-xs cursor-pointer"
                >
                  Publish Prescription
                </button>
              </form>

              {medSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-800 dark:bg-emerald-955/20 dark:text-emerald-450 border border-emerald-250/25 rounded-2xl font-bold text-center">
                  ✓ Prescription published! Notification alerts sent to family dashboards.
                </div>
              )}
            </div>

            {/* List */}
            <div className="lg:col-span-5 p-6 bg-slate-50 dark:bg-zinc-950 border border-slate-200/50 dark:border-zinc-900 rounded-3xl space-y-4">
              <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-widest flex items-center gap-1">
                Active Prescriptions Grid
              </h3>
              
              <div className="space-y-2 text-xs leading-normal">
                {medications
                  .filter(m => m.seniorId === 'senior-mary')
                  .map((med) => (
                    <div key={med.id} className="p-3 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800 rounded-xl flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">{med.name} ({med.dosage})</h4>
                        <span className="text-[10px] text-slate-400">{med.frequency}</span>
                      </div>
                      <span className="text-[10px] font-extrabold text-indigo-650 bg-indigo-50 dark:bg-indigo-950 dark:text-indigo-400 px-2 py-0.5 rounded-full">
                        Stock: {med.stock} pills
                      </span>
                    </div>
                  ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
