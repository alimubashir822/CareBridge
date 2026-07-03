'use client';

import React, { useState } from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    role: 'Family Member',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-16 bg-slate-50/50 dark:bg-zinc-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Get in Touch with
              <span className="block bg-gradient-to-r from-primary-600 to-indigo-650 dark:from-primary-400 dark:to-indigo-400 bg-clip-text text-transparent mt-1">
                CareBridge Experts
              </span>
            </h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-zinc-400 font-medium leading-relaxed">
              Have questions about HIPAA compliance, clinical trials, onboarding packages, or multi-location SaaS integrations?
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
            {/* Contact details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800 space-y-6">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Care Operations Office</h3>
                
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-slate-50 dark:bg-zinc-800 flex items-center justify-center rounded-lg text-primary-600 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400">Call Support</h4>
                    <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200 mt-0.5">+1 (800) 555-CARE</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-slate-50 dark:bg-zinc-800 flex items-center justify-center rounded-lg text-primary-600 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400">Email Inquiry</h4>
                    <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200 mt-0.5">hello@carebridge.ai</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-slate-50 dark:bg-zinc-800 flex items-center justify-center rounded-lg text-primary-600 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400">Headquarters</h4>
                    <p className="text-sm font-semibold text-slate-700 dark:text-zinc-200 mt-0.5 leading-relaxed">
                      100 Innovation Way, Suite 400<br />
                      San Francisco, CA 94107
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200/60 dark:border-zinc-850 shadow-sm">
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="mx-auto h-16 w-16 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Inquiry Received!</h3>
                    <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-sm mx-auto font-medium">
                      Thank you for contacting CareBridge AI. A client success manager will reach out within the next 2 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 bg-slate-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-white text-sm"
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 bg-slate-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-white text-sm"
                          placeholder="jane@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Organization</label>
                        <input
                          type="text"
                          value={form.organization}
                          onChange={(e) => setForm({ ...form, organization: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 bg-slate-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-white text-sm"
                          placeholder="Optional"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">I am a...</label>
                        <select
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-500 bg-slate-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-white text-sm"
                        >
                          <option>Family Member</option>
                          <option>Professional Caregiver</option>
                          <option>Nurse or Doctor</option>
                          <option>Agency Administrator</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 bg-slate-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-white text-sm"
                        placeholder="How can our clinical coordinator team help you?"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl shadow-lg shadow-primary-500/10 flex items-center justify-center gap-2 text-sm cursor-pointer interactive-hover"
                    >
                      <Send className="h-4 w-4" />
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
