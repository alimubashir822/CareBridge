'use client';

import React, { useState } from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import Link from 'next/link';
import { Check, ShieldCheck, HelpCircle, BadgeInfo, CheckCircle } from 'lucide-react';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('annual');

  const tiers = [
    {
      name: 'Family Circle',
      monthlyPrice: 49,
      annualPrice: 39,
      period: 'month',
      description: 'Perfect for families coordinating care for one senior relative.',
      features: [
        'Single Senior profile',
        'Up to 5 Family Member accounts',
        'Smart Medication Center & logs',
        'Wellness & Vitals tracking charts',
        'AI Care Assistant chatbot',
        'Chronological Family Timeline',
      ],
      cta: 'Start Family Trial',
      popular: false,
    },
    {
      name: 'Care Agency Pro',
      monthlyPrice: 299,
      annualPrice: 239,
      period: 'month',
      description: 'For local care organizations with field staff and coordinators.',
      features: [
        'Up to 30 Senior profiles',
        'Unlimited Caregiver & Nurse logins',
        'Care plans & task lists scheduler',
        'AI Caregiver Copilot note summaries',
        'Document Vault clinical storage',
        'GPS Visit Verification logs',
        'Basic SaaS analytics dashboard',
      ],
      cta: 'Get Started Pro',
      popular: true,
    },
    {
      name: 'Enterprise Care',
      monthlyPrice: 'Custom',
      annualPrice: 'Custom',
      period: 'quote',
      description: 'For large providers operating across multiple locations.',
      features: [
        'Unlimited Senior & Family accounts',
        'Multi-Organization/Multi-Location support',
        'HL7/FHIR EHR integrations',
        'Custom billing & Stripe configurations',
        'Detailed Audit Logs investigator console',
        'Dedicated success coordinator & SLAs',
        'Custom branding & white labeling',
      ],
      cta: 'Contact Enterprise',
      popular: false,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950">
      <Header />
      <main className="flex-grow py-24 bg-slate-50/50 dark:bg-zinc-900/10 relative overflow-hidden">
        
        {/* Background glows */}
        <div className="absolute top-0 left-1/4 -z-0 h-[400px] w-[400px] rounded-full bg-primary-600/5 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 -z-0 h-[400px] w-[400px] rounded-full bg-indigo-600/5 blur-[100px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest">Transparent Licensing Plans</span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl mt-3">
              Flexible Plans for{' '}
              <span className="block bg-gradient-to-r from-primary-600 to-indigo-650 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent mt-1">
                Every Care Network
              </span>
            </h1>
            <p className="mt-4 text-base text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">
              Choose the tier that fits your coordination scope. All plans offer secure, HIPAA-compliant storage and encryption protocols.
            </p>
          </div>

          {/* Billing Switcher */}
          <div className="flex justify-center items-center gap-3 mb-16">
            <span className={`text-xs font-bold ${billingPeriod === 'monthly' ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Monthly Billing</span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
              className="w-12 h-6 rounded-full bg-primary-600/15 dark:bg-zinc-800 p-1 relative flex items-center cursor-pointer transition-colors"
              aria-label="Toggle billing period"
            >
              <div
                className={`h-4 w-4 rounded-full bg-primary-600 transition-transform ${
                  billingPeriod === 'annual' ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-bold flex items-center gap-1.5 ${billingPeriod === 'annual' ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
              Annual Billing
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-extrabold text-emerald-800 uppercase">Save 20%</span>
            </span>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.map((tier, idx) => {
              const displayPrice = billingPeriod === 'annual' ? tier.annualPrice : tier.monthlyPrice;
              const hasNumericPrice = typeof displayPrice === 'number';

              return (
                <div
                  key={idx}
                  className={`relative p-8 rounded-3xl bg-white dark:bg-zinc-900/60 border flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                    idx === 2 ? 'md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none' : ''
                  } ${
                    tier.popular
                      ? 'border-primary-500 shadow-md ring-2 ring-primary-500/20 dark:border-primary-500/30'
                      : 'border-slate-200 dark:border-zinc-800'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-600 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-md">
                      Most Popular
                    </span>
                  )}

                  <h3 className="font-display text-lg font-black text-slate-900 dark:text-white mb-2">{tier.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6 font-semibold min-h-[32px]">{tier.description}</p>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    {hasNumericPrice ? (
                      <>
                        <span className="text-4xl font-black text-slate-900 dark:text-white">${displayPrice}</span>
                        <span className="text-sm font-semibold text-slate-450">/month</span>
                      </>
                    ) : (
                      <span className="text-4xl font-black text-slate-900 dark:text-white">{displayPrice}</span>
                    )}
                  </div>

                  <ul className="space-y-4 mb-8 text-xs flex-grow font-semibold">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-slate-600 dark:text-zinc-300">
                        <Check className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/dashboard"
                    className={`w-full py-3.5 rounded-2xl font-bold text-center text-xs transition-all ${
                      tier.popular
                        ? 'bg-gradient-to-r from-primary-600 to-indigo-650 hover:from-primary-500 hover:to-indigo-500 text-white shadow-lg shadow-primary-500/25'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Compliance & security highlights */}
          <div className="mt-20 p-6 rounded-3xl bg-slate-50 dark:bg-zinc-900/40 border border-slate-200/60 dark:border-zinc-800/80 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 justify-between">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <span className="text-3xl">🛡️</span>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">HIPAA Compliance & SOC 2 Safeguards</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-semibold">
                  All subscription tiers include active data encryption logs (AES-256) and Business Associate Agreements (BAA) options.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-slate-200/50 dark:bg-zinc-800 text-[10px] font-extrabold text-slate-650 dark:text-zinc-450 uppercase">HIPAA</span>
              <span className="px-2.5 py-1 rounded bg-slate-200/50 dark:bg-zinc-800 text-[10px] font-extrabold text-slate-650 dark:text-zinc-450 uppercase">SOC 2 TYPE II</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
