'use client';

import React, { useState } from 'react';
import { useCareData } from '@/context/CareDataContext';
import { Sparkles, RefreshCw, ChevronDown, ChevronUp, UserCheck } from 'lucide-react';

export default function RoleSwitcher() {
  const { users, currentRoleUser, switchUser } = useCareData();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-full shadow-2xl hover:bg-slate-800 transition-all border border-slate-700/80 text-xs font-bold font-display cursor-pointer"
      >
        <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
        <span>CareBridge OS Simulator Panel</span>
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />}
      </button>

      {/* Switcher Body */}
      {open && (
        <div className="absolute bottom-14 right-0 w-[calc(100vw-2rem)] max-w-xs sm:w-72 bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl p-4 shadow-2xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
            <span className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-1">
              <RefreshCw className="h-3 w-3" /> Select Simulated Role
            </span>
            <span className="text-[9px] bg-primary-100 text-primary-800 font-extrabold px-1.5 py-0.5 rounded-full dark:bg-primary-950 dark:text-primary-400">
              Active Simulation
            </span>
          </div>

          <div className="space-y-1.5 max-h-[300px] overflow-y-auto">
            {users.map((u) => {
              const isActive = u.id === currentRoleUser.id;
              return (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUser(u.id);
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all border ${
                    isActive
                      ? 'bg-primary-50 border-primary-200 text-primary-950 dark:bg-primary-950/40 dark:border-primary-900 dark:text-primary-200 font-bold'
                      : 'bg-slate-50/50 border-slate-100 hover:bg-slate-50 dark:bg-zinc-900/40 dark:border-zinc-900/60 dark:hover:bg-zinc-900 text-slate-700 dark:text-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl shrink-0 select-none">{u.avatar}</span>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold">{u.name}</span>
                      <span className="text-[9px] text-slate-400 dark:text-zinc-500 uppercase tracking-wider -mt-0.5">
                        {u.role === 'SENIOR' ? 'Senior Portal' : 
                         u.role === 'FAMILY' ? 'Family Member' : 
                         u.role === 'CAREGIVER' ? 'Caregiver' : 
                         u.role === 'NURSE' ? 'Nurse Portal' : 'Admin Console'}
                      </span>
                    </div>
                  </div>
                  {isActive && <UserCheck className="h-4 w-4 text-primary-650 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="bg-slate-50 dark:bg-zinc-900/60 p-2 rounded-xl text-[10px] text-slate-500 dark:text-zinc-400 leading-normal border border-slate-100 dark:border-zinc-900/80">
            💡 **Testing Guide**: Modify vitals or medications inside the Caregiver/Senior portal. Switch to **Family** or **Admin** to see charts, compliance gauges, and audit logs update immediately.
          </div>
        </div>
      )}
    </div>
  );
}
