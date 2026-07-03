'use client';

import React, { useState, useEffect } from 'react';
import { useCareData } from '@/context/CareDataContext';
import { 
  Users, 
  Activity, 
  MapPin, 
  CreditCard, 
  ShieldCheck, 
  TrendingUp, 
  AlertCircle,
  Building,
  UserCheck,
  Search,
  Calendar,
  Layers,
  Globe,
  FileText,
  CheckCircle,
  AlertTriangle,
  Cpu,
  RefreshCw,
  Lock,
  Clock,
  Shield,
  FileSpreadsheet
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface PortalProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function AdminConsole({ activeTab, setActiveTab }: PortalProps) {
  const {
    users,
    organizations,
    payments,
    auditLogs
  } = useCareData();

  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const [matchingStaff, setMatchingStaff] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Metrics details
  const metrics = [
    { label: 'Active Families Joined', value: '1,420', change: '+12.4% MoM', icon: <Users className="h-5 w-5 text-indigo-500" /> },
    { label: 'Active Seniors Managed', value: '1,840', change: '+8.2% MoM', icon: <Activity className="h-5 w-5 text-emerald-500" /> },
    { label: 'Medication Compliance Rate', value: '99.4%', change: 'Stable', icon: <ShieldCheck className="h-5 w-5 text-violet-500" /> },
    { label: 'Monthly Recurring Revenue (ARR)', value: '$35,420', change: '+15.1% MoM', icon: <CreditCard className="h-5 w-5 text-rose-500" /> },
  ];

  // Locations registry (Multi-location SaaS)
  const agencyLocations = [
    { name: 'CareBridge - San Francisco (HQ)', address: '100 Innovation Way, San Francisco, CA', capacity: '120 Seniors', staff: '24 Staff' },
    { name: 'CareBridge - Oakland Campus', address: '450 Broadway St, Oakland, CA', capacity: '80 Seniors', staff: '15 Staff' },
    { name: 'CareBridge - San Jose Office', address: '90 Almaden Blvd, San Jose, CA', capacity: '60 Seniors', staff: '10 Staff' },
  ];

  // Filtering users
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { id: 'overview', name: 'SaaS Analytics', icon: <TrendingUp className="h-4.5 w-4.5" /> },
    { id: 'users', name: 'User Directory', icon: <Users className="h-4.5 w-4.5" /> },
    { id: 'locations', name: 'Agency Branches', icon: <Building className="h-4.5 w-4.5" /> },
    { id: 'forecast', name: 'Staff Forecast', icon: <Calendar className="h-4.5 w-4.5" /> },
    { id: 'revenue', name: 'Revenue Intel', icon: <CreditCard className="h-4.5 w-4.5" /> },
    { id: 'compliance', name: 'Compliance Center', icon: <ShieldCheck className="h-4.5 w-4.5" /> },
    { id: 'multiorg', name: 'Multi-Tenant SaaS', icon: <Layers className="h-4.5 w-4.5" /> },
    { id: 'integrations', name: 'Integration Hub', icon: <Globe className="h-4.5 w-4.5" /> },
    { id: 'audits', name: 'Security Audit Logs', icon: <FileText className="h-4.5 w-4.5" /> },
  ];

  // Recharts data for Revenue tab
  const revenueData = [
    { month: 'Jan', MRR: 24000, ARR: 288000, Clients: 120 },
    { month: 'Feb', MRR: 26500, ARR: 318000, Clients: 132 },
    { month: 'Mar', MRR: 29000, ARR: 348000, Clients: 145 },
    { month: 'Apr', MRR: 31200, ARR: 374400, Clients: 158 },
    { month: 'May', MRR: 33500, ARR: 402000, Clients: 168 },
    { month: 'Jun', MRR: 35420, ARR: 425040, Clients: 184 },
  ];

  const planMixData = [
    { name: 'SaaS Starter', value: 45, color: '#8b5cf6' },
    { name: 'Professional Tier', value: 95, color: '#3b82f6' },
    { name: 'Enterprise Network Pack', value: 44, color: '#10b981' },
  ];

  // Staffing Coverage Mock Data
  const forecastDays = [
    { day: 'Monday', date: 'Jul 6', shifts: 18, open: 0, status: 'fully-staffed', efficiency: 98, staff: ['David Miller', 'Clara Smith', 'Sarah Jones'] },
    { day: 'Tuesday', date: 'Jul 7', shifts: 20, open: 1, status: 'warning', efficiency: 92, staff: ['David Miller', 'Sarah Jones'] },
    { day: 'Wednesday', date: 'Jul 8', shifts: 19, open: 0, status: 'fully-staffed', efficiency: 100, staff: ['Clara Smith', 'Emma Watson'] },
    { day: 'Thursday', date: 'Jul 9', shifts: 22, open: 3, status: 'critical', efficiency: 84, staff: ['David Miller'] },
    { day: 'Friday', date: 'Jul 10', shifts: 25, open: 2, status: 'critical', efficiency: 88, staff: ['Clara Smith', 'Emma Watson'] },
    { day: 'Saturday', date: 'Jul 11', shifts: 14, open: 0, status: 'fully-staffed', efficiency: 96, staff: ['Sarah Jones'] },
    { day: 'Sunday', date: 'Jul 12', shifts: 12, open: 0, status: 'fully-staffed', efficiency: 99, staff: ['David Miller'] },
  ];

  // Integration Hub Mock Data
  const integrationsList = [
    { id: 'fhir', name: 'FHIR R4 API Gateways', category: 'EMR / EHR Sync', status: 'Connected', ping: '18ms', desc: 'Secure patient details matching with primary Epic systems.' },
    { id: 'hl7', name: 'HL7 ADT Feeds Protocol', category: 'Clinical Registry', status: 'Connected', ping: '24ms', desc: 'Realtime transfer logs of vital stats, admissions, and discharge info.' },
    { id: 'stripe', name: 'Stripe Payment Processor', category: 'SaaS Subscription Billing', status: 'Active', ping: '14ms', desc: 'Auto recurring credit card and invoice collections.' },
    { id: 'twilio', name: 'Twilio Text Gateway', category: 'SMS notifications', status: 'Active', ping: '8ms', desc: 'Alert notifications pushed to emergency contacts on missed doses.' },
    { id: 'apple-health', name: 'Apple Health Core sync API', category: 'Wearables Monitor', status: 'Standby', ping: '–', desc: 'Access client heartrate levels and steps patterns directly.' },
  ];

  // HIPAA Compliance Audit Checklist items
  const hipaaChecklist = [
    { id: 'hc-1', name: 'Audit trails configured for all data tables containing PHI records', checked: true },
    { id: 'hc-2', name: 'Strict database column level encryption in transit and at rest', checked: true },
    { id: 'hc-3', name: 'Automatic staff session logouts after 15 minutes of inactivity', checked: true },
    { id: 'hc-4', name: 'Multi Factor Authentication (MFA) enforce protocol for staff and admins', checked: false },
    { id: 'hc-5', name: 'Signed Business Associate Agreements (BAA) with integration providers', checked: true },
    { id: 'hc-6', name: 'Annual HIPAA security training certification logged for active caregivers', checked: true },
  ];

  const caregiverCredentials = [
    { name: 'David Miller', role: 'CNA', license: 'CNA-9381-CA', status: 'Active', renewal: 'Nov 2026' },
    { name: 'Clara Smith', role: 'Registered Nurse (RN)', license: 'RN-8490-CA', status: 'Active', renewal: 'Mar 2027' },
    { name: 'Sarah Jones', role: 'Physical Therapist', license: 'PT-4392-CA', status: 'Expired', renewal: 'Passed' },
  ];

  const handleRunAiCoverageMatch = () => {
    setMatchingStaff(true);
    setTimeout(() => {
      setMatchingStaff(false);
      alert('AI Staffing Copilot: Scanned candidate calendars. Suggested 5 shifts assignments for Thursday and Friday based on certifications and matching client locations.');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8 flex-grow">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <span className="text-3xl">👔</span>
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">Admin Enterprise Console</h1>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">
              CareBridge Global Operations Manager • HIPAA Compliance Auditing Enabled
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-800 dark:bg-emerald-955/20 dark:text-emerald-450 border border-emerald-250/20 text-xs font-bold rounded-xl shadow-sm">
          <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
          <span>HIPAA Compliance Active</span>
        </div>
      </div>

      {/* Tabs Menu */}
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
        
        {/* TAB 1: ANALYTICS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((card, idx) => (
                <div key={idx} className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-wider">{card.label}</span>
                    <div className="h-9 w-9 bg-slate-50 dark:bg-zinc-850 rounded-lg flex items-center justify-center">
                      {card.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">{card.value}</h3>
                    <span className={`text-[10px] font-bold ${
                      card.change.includes('+') ? 'text-emerald-600' : 'text-slate-400'
                    }`}>
                      {card.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quality Summary alert box */}
            <div className="p-4 bg-primary-50/50 dark:bg-primary-950/10 border border-primary-200/30 rounded-2xl flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-normal font-semibold">
                <h4 className="font-bold text-primary-900 dark:text-primary-350">Care Quality Analytics Insight</h4>
                <p className="text-slate-650 dark:text-zinc-400 mt-1">
                  Medication compliance levels hit 99.4% this week across all locations. Refill dispatch response times fell by 18 minutes due to automated stock logs and alert routines. No critical events logged.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: USER DIRECTORY */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">Active User Directories</h2>
                <p className="text-xs text-slate-500">Registry of seniors, relatives, caregivers, and nursing clinical staff</p>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, or role..."
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 text-xs focus:outline-none text-slate-900 dark:text-white"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 shrink-0" />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-zinc-950 border-b border-slate-100 dark:border-zinc-900 text-slate-400 font-extrabold uppercase tracking-wider">
                      <th className="p-4">Profile</th>
                      <th className="p-4">Email Address</th>
                      <th className="p-4">System Role</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-zinc-900 font-semibold text-slate-700 dark:text-zinc-300">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-950/20">
                        <td className="p-4 flex items-center gap-3">
                          <span className="text-xl select-none">{u.avatar}</span>
                          <span className="font-bold text-slate-900 dark:text-white">{u.name}</span>
                        </td>
                        <td className="p-4 font-mono">{u.email}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400">
                            {u.role}
                          </span>
                        </td>
                        <td className="p-4 text-emerald-600 font-bold">● Active</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORGANIZATIONS */}
        {activeTab === 'locations' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">Multi-Location Branch Registry</h2>
              <p className="text-xs text-slate-500 font-semibold">Operational capacities across CareBridge regional sub-locations</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {agencyLocations.map((loc, idx) => (
                <div key={idx} className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-zinc-900">
                    <div className="h-10 w-10 bg-indigo-50 dark:bg-zinc-850 text-indigo-650 flex items-center justify-center rounded-xl">
                      <Building className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 dark:text-white leading-normal">{loc.name}</h4>
                      <span className="text-[9px] text-slate-400 font-semibold">Active location</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-zinc-450 flex items-start gap-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span>{loc.address}</span>
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-[10px] font-extrabold text-slate-600 dark:text-zinc-400 border-t border-slate-100 dark:border-zinc-900 pt-3">
                    <span className="bg-slate-50 dark:bg-zinc-950 p-2 rounded-xl text-center">🏢 {loc.capacity}</span>
                    <span className="bg-slate-50 dark:bg-zinc-950 p-2 rounded-xl text-center">👤 {loc.staff}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: STAFF FORECAST (Feature #15) */}
        {activeTab === 'forecast' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">Staffing Coverage Forecast</h2>
                <p className="text-xs text-slate-500">7-Day operational coverage forecast matrix with automated mismatch resolution</p>
              </div>
              <button
                onClick={handleRunAiCoverageMatch}
                disabled={matchingStaff}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-xs shadow-md transition-all shrink-0 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${matchingStaff ? 'animate-spin' : ''}`} />
                {matchingStaff ? 'Analyzing Calendars...' : 'Run AI Shift Matcher'}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Coverage Forecast Table */}
              <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-zinc-950 border-b border-slate-100 dark:border-zinc-900 text-slate-400 font-extrabold uppercase tracking-wider">
                        <th className="p-4">Day</th>
                        <th className="p-4">Required Shifts</th>
                        <th className="p-4">Open Shifts</th>
                        <th className="p-4">Est. Coverage Rate</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-zinc-900 font-semibold text-slate-700 dark:text-zinc-300">
                      {forecastDays.map((fd, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-zinc-950/20">
                          <td className="p-4">
                            <span className="font-bold text-slate-900 dark:text-white block">{fd.day}</span>
                            <span className="text-[10px] text-slate-400">{fd.date}</span>
                          </td>
                          <td className="p-4 text-slate-800 dark:text-zinc-200">{fd.shifts} shifts scheduled</td>
                          <td className="p-4">
                            <span className={`font-black ${fd.open > 0 ? 'text-rose-500' : 'text-slate-450'}`}>
                              {fd.open > 0 ? `${fd.open} open shift(s)` : 'None'}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <span className="font-bold w-8">{fd.efficiency}%</span>
                              <div className="w-20 h-1.5 bg-slate-100 dark:bg-zinc-850 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    fd.efficiency >= 95 ? 'bg-emerald-500' : fd.efficiency >= 88 ? 'bg-amber-500' : 'bg-rose-500'
                                  }`} 
                                  style={{ width: `${fd.efficiency}%` }} 
                                />
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                              fd.status === 'fully-staffed'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : fd.status === 'warning'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            }`}>
                              {fd.status.replace('-', ' ')}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Forecast Sidebar Details */}
              <div className="lg:col-span-4 space-y-6">
                <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4">
                  <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-widest">AI Scheduling Copilot</h3>
                  <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-250/30 p-4 rounded-2xl space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-black text-amber-800 dark:text-amber-400">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>Shifts Gap Detected</span>
                    </div>
                    <p className="text-[11px] text-amber-700/90 dark:text-amber-450/90 leading-relaxed font-semibold">
                      Thursday July 9 has 3 open shifts (mainly in San Jose branch) due to caregiver scheduled leave. Click <strong>Run AI Shift Matcher</strong> above to assign certified replacement staff from the waitlist automatically.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-zinc-950 rounded-2xl space-y-3 text-xs">
                    <span className="font-extrabold uppercase text-[10px] tracking-wider text-slate-400">Average Weekly Utilization</span>
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-900 pb-2">
                      <span className="font-semibold text-slate-600">Caregiver Utilization</span>
                      <span className="font-black text-slate-900 dark:text-white">88%</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-zinc-900 pb-2">
                      <span className="font-semibold text-slate-600">Total Hours Scheduled</span>
                      <span className="font-black text-slate-900 dark:text-white">324 hrs</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-slate-600">Est. Overtime Risk</span>
                      <span className="font-black text-emerald-600">Low (1.2%)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: REVENUE INTELLIGENCE (Feature #19) */}
        {activeTab === 'revenue' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">Revenue Intelligence System</h2>
              <p className="text-xs text-slate-500">Track Contract MRR/ARR trajectories, average subscriber lifetime values, and package distributions</p>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Monthly Recurring Revenue (MRR)', val: '$35,420', change: '+15.1% MoM', trend: 'up' },
                { label: 'Annual Contract Value (ARR)', val: '$425,040', change: '+12.8% YoY', trend: 'up' },
                { label: 'Customer Acquisition Cost (CAC)', val: '$840', change: 'Est. LTV: $18,400', trend: 'neutral' },
              ].map((c, i) => (
                <div key={i} className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{c.label}</span>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white">{c.val}</h3>
                  <span className={`text-[10px] font-black ${
                    c.change.includes('+') ? 'text-emerald-600' : 'text-slate-450'
                  }`}>{c.change}</span>
                </div>
              ))}
            </div>

            {mounted && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Revenue Trend Chart */}
                <div className="lg:col-span-8 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4">
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">SaaS ARR Trajectory</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="month" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Area type="monotone" dataKey="ARR" stroke="#8b5cf6" fill="url(#mrrGrad)" strokeWidth={2.5} name="ARR ($)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Plan distributions pie */}
                <div className="lg:col-span-4 p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4 flex flex-col justify-between">
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Subscription Package Mix</h3>
                  <div className="h-44 flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={planMixData}
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {planMixData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xl font-black text-slate-900 dark:text-white">184</span>
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Total Clients</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    {planMixData.map(plan => (
                      <div key={plan.name} className="flex justify-between items-center">
                        <span className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400 font-semibold">
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: plan.color }} />
                          {plan.name}
                        </span>
                        <span className="font-black text-slate-800 dark:text-zinc-200">{plan.value} contracts</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: COMPLIANCE CENTER (Feature #11) */}
        {activeTab === 'compliance' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">HIPAA Compliance Center</h2>
              <p className="text-xs text-slate-500">Security safeguard checklist, certified logging registers, and staff credentials audit scores</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* HIPAA Safeguard Audit */}
              <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl p-6 space-y-6 shadow-sm">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-zinc-900">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-450">Security Safeguard Checklist</h3>
                  <span className="text-xs text-primary-600 font-extrabold">Audit score: 92/100</span>
                </div>
                <div className="space-y-3">
                  {hipaaChecklist.map(item => (
                    <div key={item.id} className="p-4 bg-slate-50 dark:bg-zinc-950 border border-slate-150 dark:border-zinc-900 rounded-2xl flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{item.checked ? '✅' : '❌'}</span>
                        <span className="text-slate-850 dark:text-zinc-200 leading-normal">{item.name}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                        item.checked
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-350'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-350'
                      }`}>
                        {item.checked ? 'Compliant' : 'Missing'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Caregiver credentials audit */}
              <div className="lg:col-span-4 space-y-6">
                <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl space-y-4">
                  <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-550 uppercase tracking-widest">License Certifications Registry</h3>
                  <div className="space-y-3">
                    {caregiverCredentials.map(cg => (
                      <div key={cg.name} className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-2xl text-xs space-y-1">
                        <div className="flex justify-between">
                          <span className="font-bold text-slate-900 dark:text-white">{cg.name}</span>
                          <span className={`text-[9px] font-extrabold uppercase ${
                            cg.status === 'Active' ? 'text-emerald-600' : 'text-rose-600'
                          }`}>{cg.status}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-semibold">{cg.role} • Lic: {cg.license}</p>
                        <p className="text-[9px] text-slate-400 font-medium pt-1">Renewal: {cg.renewal}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: MULTI-TENANT ORGANIZATIONS */}
        {activeTab === 'multiorg' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">Multi-Tenant SaaS Operations Manager</h2>
              <p className="text-xs text-slate-500">Virtual organization tree mapping tenant accounts and clients groups</p>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-6">
              {/* Org map tree visual */}
              <div className="max-w-2xl mx-auto space-y-4">
                {/* Level 1: Root org */}
                <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🏢</span>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 dark:text-white">CareBridge Global Networks Inc (Root Account)</h4>
                      <p className="text-[10px] text-indigo-650 dark:text-indigo-400 font-bold mt-0.5">3 Branches • 184 Clients Managed</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-indigo-100 text-indigo-800">SaaS Owner</span>
                </div>

                {/* Vertical connecting line */}
                <div className="h-6 w-0.5 bg-slate-200 dark:bg-zinc-800 ml-8" />

                {/* Level 2: Sub agencies */}
                <div className="pl-8 space-y-4 border-l-2 border-slate-100 dark:border-zinc-900">
                  {agencyLocations.map((loc, idx) => (
                    <div key={idx} className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">🏠</span>
                        <div>
                          <h5 className="text-xs font-black text-slate-900 dark:text-white">{loc.name}</h5>
                          <p className="text-[10px] text-slate-450 font-semibold mt-0.5">{loc.address}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black text-slate-650 dark:text-zinc-350">{loc.staff}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: INTEGRATION HUB */}
        {activeTab === 'integrations' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">Integration Hub (EHR & API Ecosystem)</h2>
              <p className="text-xs text-slate-500">Live operational status checks for connected FHIR databases, Twilio notifications, and Stripe APIs</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {integrationsList.map((int) => (
                <div key={int.id} className="p-6 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="p-2 bg-slate-50 dark:bg-zinc-850 rounded-xl">
                          <Cpu className="h-5 w-5 text-indigo-500" />
                        </span>
                        <h4 className="text-xs font-black text-slate-900 dark:text-white">{int.name}</h4>
                      </div>
                      <span className={`text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                        int.status === 'Connected' || int.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}>
                        {int.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed font-semibold">{int.desc}</p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-400 border-t border-slate-100 dark:border-zinc-900 pt-3">
                    <span>Category: <strong>{int.category}</strong></span>
                    {int.ping !== '–' && <span className="text-emerald-600 font-black">Ping: {int.ping}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: SECURITY AUDITS */}
        {activeTab === 'audits' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">Security Audit Investigator Logs</h2>
                <p className="text-xs text-slate-500">HIPAA compliant records auditing access, session switching, and modifications</p>
              </div>
            </div>

            {/* Logs Table */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-zinc-950 border-b border-slate-100 dark:border-zinc-900 text-slate-400 font-extrabold uppercase tracking-wider">
                      <th className="p-4">Timestamp</th>
                      <th className="p-4">Action Type</th>
                      <th className="p-4">Target Resource</th>
                      <th className="p-4">Performed By</th>
                      <th className="p-4">Parameters Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-zinc-900 font-semibold text-slate-700 dark:text-zinc-300 font-mono">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-950/20">
                        <td className="p-4 whitespace-nowrap text-slate-455">
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase ${
                            log.action === 'SESSION_SWITCH'
                              ? 'bg-slate-100 text-slate-700 dark:bg-zinc-850 dark:text-zinc-400'
                              : log.action.includes('MEDICATION')
                              ? 'bg-indigo-50 text-indigo-805 dark:bg-indigo-950 dark:text-indigo-400'
                              : log.action.includes('WELLNESS')
                              ? 'bg-emerald-50 text-emerald-805 dark:bg-emerald-950 dark:text-emerald-400'
                              : 'bg-amber-50 text-amber-805 dark:bg-amber-950 dark:text-amber-400'
                          }`}>
                            {log.action}
                          </span>
                        </td>
                        <td className="p-4 font-sans font-bold text-slate-900 dark:text-white">{log.target}</td>
                        <td className="p-4 font-sans font-semibold text-slate-600 dark:text-zinc-400">
                          {log.performedByName}
                        </td>
                        <td className="p-4 font-sans font-medium text-slate-500 dark:text-zinc-400 leading-relaxed min-w-[200px]">
                          {log.details || 'None logged'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
