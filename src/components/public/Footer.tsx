'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Heart, Mail, Phone, MapPin, CheckCircle, ExternalLink } from 'lucide-react';

const PLATFORM_LINKS = [
  { label: 'Family Experience Portal', href: '/solutions/family' },
  { label: 'Caregiver Workspace', href: '/solutions/caregiver' },
  { label: 'Medication Intelligence', href: '/dashboard' },
  { label: 'AI Care Copilot', href: '/dashboard' },
  { label: 'Wellness Monitoring', href: '/dashboard' },
  { label: 'Operations Console', href: '/dashboard' },
];

const SOLUTIONS_LINKS = [
  { label: 'Home Care Agencies', href: '/solutions/caregiver' },
  { label: 'Assisted Living Communities', href: '/services' },
  { label: 'Nursing Homes', href: '/services' },
  { label: 'Healthcare Networks', href: '/about' },
  { label: 'Hospice Organizations', href: '/services' },
  { label: 'Private Care Providers', href: '/solutions/family' },
];

const COMPANY_LINKS = [
  { label: 'About CareBridge', href: '/about' },
  { label: 'Enterprise Pricing', href: '/pricing' },
  { label: 'Contact & Support', href: '/contact' },
  { label: 'Privacy Policy & HIPAA', href: '#' },
  { label: 'Security & Compliance', href: '#' },
  { label: 'API Documentation', href: '#' },
];

const INTEGRATIONS = ['FHIR R4', 'HL7', 'Stripe', 'Twilio', 'EHR/EMR', 'Apple Health'];

const COMPLIANCE = [
  'HIPAA Compliant',
  'SOC 2 Type II',
  'AES-256 Encryption',
  'GDPR Ready',
];

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 dark:bg-[#030712] border-t border-slate-800/60 dark:border-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Grid */}
        <div className="pt-16 pb-12 grid grid-cols-2 md:grid-cols-5 gap-8">

          {/* Brand Column — 2 cols */}
          <div className="col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-500 text-white shadow-md shadow-primary-500/30">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-black tracking-tight text-white">
                  CareBridge<span className="text-primary-400">.AI</span>
                </span>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.12em]">
                  Enterprise Care OS
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              The AI-Powered Enterprise Care Management Operating System connecting seniors, families, caregivers, and healthcare professionals.
            </p>

            {/* Compliance badges */}
            <div className="flex flex-wrap gap-2">
              {COMPLIANCE.map(badge => (
                <span key={badge} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700/50 text-[10px] font-semibold text-slate-300">
                  <CheckCircle className="h-2.5 w-2.5 text-emerald-500 shrink-0" />
                  {badge}
                </span>
              ))}
            </div>

            {/* Integration row */}
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Integrations</p>
              <div className="flex flex-wrap gap-1.5">
                {INTEGRATIONS.map(i => (
                  <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-semibold text-slate-400 border border-slate-700/40">
                    {i}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>Built with</span>
              <Heart className="h-3 w-3 text-rose-500 fill-rose-500" />
              <span>for modern care teams</span>
            </div>
          </div>

          {/* Platform */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold tracking-wider text-slate-200 uppercase">Platform</h3>
            <ul className="space-y-2.5">
              {PLATFORM_LINKS.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold tracking-wider text-slate-200 uppercase">Solutions</h3>
            <ul className="space-y-2.5">
              {SOLUTIONS_LINKS.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + Contact */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold tracking-wider text-slate-200 uppercase">Company</h3>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-slate-800 space-y-2.5">
              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Contact</h4>
              <div className="space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-primary-400 shrink-0" />
                  <span>+1 (800) 555-CARE</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-primary-400 shrink-0" />
                  <span>enterprise@carebridge.ai</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-primary-400 shrink-0 mt-0.5" />
                  <span>100 Innovation Way, Ste 400<br />San Francisco, CA 94107</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/60 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CareBridge AI Technologies Inc. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-[11px] sm:text-xs">
            <span>HIPAA Compliant · AES-256 Encrypted · SOC 2 Type II</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <a href="https://www.medclinicx.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors flex items-center gap-1 font-semibold">
              Healthcare system by Med Clinic X <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
