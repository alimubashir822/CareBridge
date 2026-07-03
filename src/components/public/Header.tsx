'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldCheck, Menu, X, Sun, Moon, ArrowRight, ChevronDown,
  Building2, Heart, Activity, Users, Brain, LayoutDashboard,
  Pill, Calendar, MessageSquare, FileText, MapPin, TrendingUp,
  Zap, Globe, Lock
} from 'lucide-react';

const PLATFORM_ITEMS = [
  { icon: <LayoutDashboard className="h-4 w-4 text-primary-500" />, label: 'Operations Dashboard', sub: 'Agency-wide analytics & KPIs', href: '/dashboard' },
  { icon: <Heart className="h-4 w-4 text-rose-500" />, label: 'Family Experience Portal', sub: 'Peace of Mind Score™ & live timeline', href: '/solutions/family' },
  { icon: <Users className="h-4 w-4 text-indigo-500" />, label: 'Caregiver Workspace', sub: 'Visit verification & smart routing', href: '/solutions/caregiver' },
  { icon: <Brain className="h-4 w-4 text-violet-500" />, label: 'AI Care Copilot', sub: 'Generative summaries & risk alerts', href: '/dashboard' },
  { icon: <Pill className="h-4 w-4 text-amber-500" />, label: 'Medication Intelligence', sub: 'Adherence, refills & drug interactions', href: '/dashboard' },
  { icon: <Activity className="h-4 w-4 text-emerald-500" />, label: 'Wellness Monitoring', sub: 'Vitals trends, mood & nutrition', href: '/dashboard' },
];

const SOLUTIONS_ITEMS = [
  { icon: <Building2 className="h-4 w-4 text-indigo-500" />, label: 'Home Care Agencies', sub: 'Field staff, visit routing & compliance', href: '/solutions/caregiver' },
  { icon: <Heart className="h-4 w-4 text-rose-500" />, label: 'Families & Seniors', sub: 'Peace of mind, real-time care visibility', href: '/solutions/family' },
  { icon: <Globe className="h-4 w-4 text-teal-500" />, label: 'Assisted Living Communities', sub: 'Resident management at scale', href: '/services' },
  { icon: <TrendingUp className="h-4 w-4 text-emerald-500" />, label: 'Healthcare Networks', sub: 'Multi-tenant enterprise deployment', href: '/about' },
];

interface DropdownProps {
  label: string;
  items: { icon: React.ReactNode; label: string; sub: string; href: string }[];
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

function NavDropdown({ label, items, open, onOpen, onClose }: DropdownProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div ref={ref} className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${open ? 'text-primary-600 dark:text-primary-400 bg-primary-50/50 dark:bg-primary-950/30' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-900/50'}`}>
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-2xl shadow-2xl shadow-slate-200/50 dark:shadow-black/50 p-2 z-50">
          {/* Triangle pointer */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 bg-white dark:bg-zinc-900 border-l border-t border-slate-200/80 dark:border-zinc-800" />
          {items.map((item, i) => (
            <Link key={i} href={item.href} onClick={onClose}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-800/80 transition-colors group">
              <div className="h-8 w-8 rounded-lg bg-slate-50 dark:bg-zinc-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.label}</p>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">{item.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark') ||
      localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const nd = !darkMode;
    setDarkMode(nd);
    document.documentElement.classList.toggle('dark', nd);
    localStorage.setItem('theme', nd ? 'dark' : 'light');
  };

  const isDash = pathname?.startsWith('/dashboard');

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      scrolled || isDash
        ? 'border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/90 shadow-sm'
        : 'border-b border-transparent bg-transparent'
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-500 text-white shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-shadow">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-black tracking-tight text-slate-900 dark:text-white">
                CareBridge<span className="text-primary-600 dark:text-primary-400">.AI</span>
              </span>
              <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-bold uppercase tracking-[0.12em]">
                Enterprise Care OS
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <NavDropdown
              label="Platform"
              items={PLATFORM_ITEMS}
              open={openDropdown === 'platform'}
              onOpen={() => setOpenDropdown('platform')}
              onClose={() => setOpenDropdown(null)}
            />
            <NavDropdown
              label="Solutions"
              items={SOLUTIONS_ITEMS}
              open={openDropdown === 'solutions'}
              onOpen={() => setOpenDropdown('solutions')}
              onClose={() => setOpenDropdown(null)}
            />
            {[
              { name: 'Services', href: '/services' },
              { name: 'Pricing', href: '/pricing' },
              { name: 'About', href: '/about' },
            ].map(link => (
              <Link key={link.name} href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  pathname === link.href
                    ? 'text-primary-600 dark:text-primary-400 bg-primary-50/50 dark:bg-primary-950/30'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-900/50'
                }`}>
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              aria-label="Toggle theme">
              {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <Link href="/contact"
              className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200/80 rounded-lg hover:bg-slate-50 hover:border-slate-300 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800 dark:hover:bg-zinc-800 transition-all shadow-sm">
              Request Demo
            </Link>
            <Link href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 rounded-lg shadow-md shadow-primary-500/20 hover:shadow-lg hover:shadow-primary-500/30 transition-all interactive-hover">
              Launch Console
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button onClick={toggleTheme}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg dark:text-zinc-400 dark:hover:bg-zinc-900 cursor-pointer">
              {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg dark:text-zinc-400 dark:hover:bg-zinc-900 cursor-pointer">
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-2">
          
          {/* Platform Accordion */}
          <div>
            <button onClick={() => setMobilePlatformOpen(!mobilePlatformOpen)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-700 dark:text-zinc-300 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900 cursor-pointer">
              <span>Platform</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobilePlatformOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobilePlatformOpen && (
              <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50/50 dark:bg-zinc-900/30 rounded-xl mt-1">
                {PLATFORM_ITEMS.map((item, i) => (
                  <Link key={i} href={item.href} onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 p-2 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white">
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Solutions Accordion */}
          <div>
            <button onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-700 dark:text-zinc-300 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-900 cursor-pointer">
              <span>Solutions</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileSolutionsOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileSolutionsOpen && (
              <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50/50 dark:bg-zinc-900/30 rounded-xl mt-1">
                {SOLUTIONS_ITEMS.map((item, i) => (
                  <Link key={i} href={item.href} onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 p-2 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white">
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {[
            { name: 'Services', href: '/services' },
            { name: 'Pricing', href: '/pricing' },
            { name: 'About', href: '/about' },
            { name: 'Contact', href: '/contact' },
          ].map(link => (
            <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                pathname === link.href
                  ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/50'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-900'
              }`}>
              {link.name}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 dark:border-zinc-900 grid grid-cols-2 gap-2">
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800">
              Request Demo
            </Link>
            <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-bold text-white bg-primary-600 rounded-xl shadow-md">
              Launch Console <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
