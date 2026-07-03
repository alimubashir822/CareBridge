'use client';

import React, { useState, useEffect } from 'react';
import { useCareData } from '@/context/CareDataContext';
import RoleSwitcher from '@/components/dashboard/RoleSwitcher';
import SeniorPortal from '@/components/dashboard/SeniorPortal';
import FamilyDashboard from '@/components/dashboard/FamilyDashboard';
import CaregiverPortal from '@/components/dashboard/CaregiverPortal';
import AdminConsole from '@/components/dashboard/AdminConsole';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Bell, 
  Sun, 
  Moon, 
  ChevronRight, 
  CheckCircle,
  FileText,
  LogOut,
  Info
} from 'lucide-react';

export default function DashboardPage() {
  const { 
    currentRoleUser, 
    notifications, 
    markNotificationRead, 
    clearNotifications 
  } = useCareData();

  const [activeTab, setActiveTab] = useState('overview');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Initialize theme from storage or system preferences
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark') || 
                   localStorage.getItem('theme') === 'dark' ||
                   (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Reset tab to overview when current role switches
  useEffect(() => {
    setActiveTab('overview');
  }, [currentRoleUser.role]);

  const toggleTheme = () => {
    const newDark = !darkMode;
    setDarkMode(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const unreadNotifs = notifications.filter(n => !n.read);

  // Helper to render role-specific dashboard views
  const renderDashboardView = () => {
    switch (currentRoleUser.role) {
      case 'SENIOR':
        return <SeniorPortal activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'FAMILY':
        return <FamilyDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'CAREGIVER':
      case 'NURSE':
        return <CaregiverPortal activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'ADMIN':
        return <AdminConsole activeTab={activeTab} setActiveTab={setActiveTab} />;
      default:
        return <FamilyDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-650 to-indigo-600 text-white shadow-md">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
                  CareBridge<span className="text-primary-600 dark:text-primary-400">.AI</span>
                </span>
                <span className="text-[9px] text-slate-500 dark:text-zinc-500 font-semibold uppercase tracking-widest -mt-1">
                  Operating System
                </span>
              </div>
            </Link>

            {/* Active Simulation Breadcrumb info */}
            <div className="hidden md:flex items-center gap-2 text-xs font-semibold px-3 py-1 bg-slate-100 border border-slate-200/60 text-slate-600 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse"></span>
              <span>Logged in as:</span>
              <span className="font-bold text-slate-900 dark:text-white">{currentRoleUser.name}</span>
              <span className="text-slate-300 dark:text-zinc-700">|</span>
              <span className="text-[10px] uppercase font-bold text-primary-600 dark:text-primary-400">
                {currentRoleUser.role === 'SENIOR' ? 'Senior Relative' : 
                 currentRoleUser.role === 'FAMILY' ? 'Family Member (Daughter)' : 
                 currentRoleUser.role === 'CAREGIVER' ? 'Professional Caregiver' : 
                 currentRoleUser.role === 'NURSE' ? 'Registered Nurse (RN)' : 'System Admin'}
              </span>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Notification Drawer Trigger */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-900 transition-all relative cursor-pointer"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-zinc-950">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown Drawer */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl p-4 space-y-3 z-40">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-zinc-900">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Bell className="h-4 w-4 text-primary-500" /> Notifications Feed
                    </h4>
                    {unreadNotifs.length > 0 && (
                      <button
                        onClick={clearNotifications}
                        className="text-[10px] text-primary-600 dark:text-primary-400 font-bold hover:underline"
                      >
                        Dismiss All
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 max-h-[250px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-400 dark:text-zinc-500">
                        No notifications logged
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationRead(notif.id)}
                          className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                            notif.read
                              ? 'bg-slate-50/50 border-slate-100 dark:bg-zinc-900/20 dark:border-zinc-900 text-slate-500 dark:text-zinc-400'
                              : 'bg-primary-50/40 border-primary-100 dark:bg-primary-950/10 dark:border-primary-900 text-slate-800 dark:text-zinc-200 font-medium'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-1">
                            <h5 className="text-[11px] font-bold text-slate-900 dark:text-white">{notif.title}</h5>
                            {!notif.read && <span className="h-1.5 w-1.5 rounded-full bg-primary-600 shrink-0 mt-1"></span>}
                          </div>
                          <p className="text-[10px] leading-relaxed mt-0.5">{notif.message}</p>
                          <span className="text-[8px] text-slate-400 dark:text-zinc-500 block mt-1">
                            {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Dark mode switcher */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-900 transition-all cursor-pointer"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Exit/Home button */}
            <Link
              href="/"
              className="flex items-center gap-1 text-xs font-semibold px-3 py-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-zinc-450 dark:hover:text-white dark:hover:bg-zinc-900 rounded-xl transition-all"
              title="Return to Website"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Exit Console</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Console Content View */}
      <main className="flex-grow flex flex-col">
        {renderDashboardView()}
      </main>

      {/* Floating Simulation Panel */}
      <RoleSwitcher />
    </div>
  );
}
