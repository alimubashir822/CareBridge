'use client';

import React, { useState } from 'react';
import { Users, CheckCircle, Plus, Trash2, UserCheck, Calendar } from 'lucide-react';

interface Task {
  id: string;
  assignee: string;
  avatar: string;
  task: string;
  due: string;
  done: boolean;
  priority: 'high' | 'medium' | 'low';
}

const SEED_TASKS: Task[] = [
  { id: 'ct-1', assignee: 'John Davis', avatar: '👨', task: 'Transport to Dr. Katherine Aris (Cardiologist) — July 4', due: 'Tomorrow', done: false, priority: 'high' },
  { id: 'ct-2', assignee: 'Sarah Davis', avatar: '👩', task: 'Weekly grocery run — low-sodium, high-fiber items', due: 'This week', done: false, priority: 'medium' },
  { id: 'ct-3', assignee: 'Mike Davis', avatar: '🧑', task: 'Medication refill — Senior Multivitamin (urgent, 4 left)', due: 'By Sunday', done: false, priority: 'high' },
  { id: 'ct-4', assignee: 'Sarah Davis', avatar: '👩', task: 'Saturday family video call — 2:00 PM', due: 'Saturday', done: true, priority: 'low' },
  { id: 'ct-5', assignee: 'John Davis', avatar: '👨', task: 'Review new care plan documents from Dr. Elena Vance', due: 'Next week', done: false, priority: 'medium' },
];

const FAMILY = [
  { name: 'Sarah Davis', avatar: '👩', role: 'Primary Contact (Daughter)', lastSeen: '2 hours ago', online: true },
  { name: 'John Davis', avatar: '👨', role: 'Son-in-Law', lastSeen: '5 hours ago', online: false },
  { name: 'Mike Davis', avatar: '🧑', role: 'Son', lastSeen: 'Yesterday', online: false },
];

export default function FamilyCollaborationTab() {
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ assignee: 'Sarah Davis', task: '', due: '', priority: 'medium' as Task['priority'] });

  const toggle = (id: string) => setTasks(p => p.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id: string) => setTasks(p => p.filter(t => t.id !== id));

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.task.trim() || !form.due.trim()) return;
    const member = FAMILY.find(m => m.name === form.assignee);
    setTasks(p => [...p, { id: `ct-${Date.now()}`, assignee: form.assignee, avatar: member?.avatar || '👤', task: form.task, due: form.due, done: false, priority: form.priority }]);
    setForm({ assignee: 'Sarah Davis', task: '', due: '', priority: 'medium' });
    setShowForm(false);
  };

  const pending = tasks.filter(t => !t.done).length;
  const done = tasks.filter(t => t.done).length;
  const memberTasks = (name: string) => tasks.filter(t => t.assignee === name && !t.done).length;

  const priorityStyle = {
    high: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    medium: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    low: 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400',
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-base font-black text-slate-900 dark:text-white">Family Collaboration Hub</h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Coordinate care responsibilities across all family members</p>
        </div>
        <button
          onClick={() => setShowForm(v => !v)}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer transition-colors"
        >
          <Plus className="h-3.5 w-3.5" /> Assign Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Tasks', value: tasks.length, cls: 'bg-white dark:bg-zinc-900 border-slate-200/60 dark:border-zinc-800', txt: 'text-slate-900 dark:text-white' },
          { label: 'Pending', value: pending, cls: 'bg-amber-50/60 dark:bg-amber-950/15 border-amber-200/60 dark:border-amber-800/40', txt: 'text-amber-700 dark:text-amber-400' },
          { label: 'Completed', value: done, cls: 'bg-emerald-50/60 dark:bg-emerald-950/15 border-emerald-200/60 dark:border-emerald-800/40', txt: 'text-emerald-700 dark:text-emerald-400' },
        ].map(s => (
          <div key={s.label} className={`p-4 rounded-2xl border ${s.cls} text-center`}>
            <p className={`text-3xl font-black ${s.txt}`}>{s.value}</p>
            <p className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-zinc-500 tracking-wider mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Task Board */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Care Task Board</h3>

          {/* Add Task Form */}
          {showForm && (
            <div className="p-5 bg-white dark:bg-zinc-900 border border-primary-200/60 dark:border-primary-900/40 rounded-2xl shadow-sm space-y-4 animate-in fade-in slide-in-from-top-2">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">New Care Task Assignment</h4>
              <form onSubmit={handleAdd} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Assign To</label>
                    <select value={form.assignee} onChange={e => setForm({ ...form, assignee: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white focus:outline-none focus:border-primary-400">
                      {FAMILY.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Priority</label>
                    <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value as Task['priority'] })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white focus:outline-none focus:border-primary-400">
                      <option value="high">🔴 High</option>
                      <option value="medium">🟡 Medium</option>
                      <option value="low">🟢 Low</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Task Description</label>
                  <input type="text" required value={form.task} onChange={e => setForm({ ...form, task: e.target.value })}
                    placeholder="e.g. Pick up medications from pharmacy…"
                    className="w-full px-3 py-2 text-xs border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white focus:outline-none focus:border-primary-400" />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">When / Due</label>
                  <input type="text" required value={form.due} onChange={e => setForm({ ...form, due: e.target.value })}
                    placeholder="e.g. Tomorrow, By Friday, This weekend…"
                    className="w-full px-3 py-2 text-xs border border-slate-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-950 dark:text-white focus:outline-none focus:border-primary-400" />
                </div>
                <div className="flex gap-2 pt-1">
                  <button type="submit" className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors">Assign Task</button>
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 font-bold rounded-xl text-xs cursor-pointer">Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-3">
            {tasks.map(task => (
              <div key={task.id} className={`p-4 rounded-2xl border flex items-center gap-4 transition-all ${
                task.done
                  ? 'bg-slate-50/40 dark:bg-zinc-900/20 border-slate-100 dark:border-zinc-900 opacity-55'
                  : task.priority === 'high'
                  ? 'bg-white dark:bg-zinc-900 border-rose-200/60 dark:border-rose-900/30 shadow-sm hover:shadow-md'
                  : 'bg-white dark:bg-zinc-900 border-slate-200/60 dark:border-zinc-800 shadow-sm hover:shadow-md'
              }`}>
                {/* Toggle */}
                <button onClick={() => toggle(task.id)}
                  className={`shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${
                    task.done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-zinc-600 hover:border-primary-500'
                  }`}>
                  {task.done && <CheckCircle className="h-4 w-4 text-white" />}
                </button>

                {/* Avatar */}
                <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-lg shrink-0">{task.avatar}</div>

                {/* Content */}
                <div className="flex-grow min-w-0">
                  <p className={`text-xs font-bold leading-snug ${task.done ? 'line-through text-slate-400 dark:text-zinc-600' : 'text-slate-900 dark:text-white'}`}>{task.task}</p>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium mt-0.5">{task.assignee} · Due: {task.due}</p>
                </div>

                {/* Priority + Delete */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${priorityStyle[task.priority]}`}>{task.priority}</span>
                  <button onClick={() => remove(task.id)} className="p-1.5 text-slate-300 hover:text-red-400 dark:text-zinc-700 dark:hover:text-red-400 rounded-lg cursor-pointer transition-colors">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Family Members Panel */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-widest">Family Members</h3>
          <div className="space-y-3">
            {FAMILY.map(member => (
              <div key={member.name} className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl flex items-center gap-3 shadow-sm">
                <div className="relative shrink-0">
                  <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-xl">{member.avatar}</div>
                  {member.online && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />}
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-xs font-black text-slate-900 dark:text-white">{member.name}</p>
                  <p className="text-[10px] text-slate-400 dark:text-zinc-500 font-medium">{member.role}</p>
                  <p className="text-[9px] text-primary-600 dark:text-primary-400 font-extrabold mt-0.5">{memberTasks(member.name)} active tasks</p>
                </div>
                <span className={`text-[8px] font-semibold shrink-0 ${member.online ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-zinc-600'}`}>
                  {member.online ? 'Online' : member.lastSeen}
                </span>
              </div>
            ))}
          </div>

          {/* This week's responsibilities */}
          <div className="p-4 bg-gradient-to-br from-primary-50/80 to-indigo-50/60 dark:from-primary-950/20 dark:to-indigo-950/15 border border-primary-200/40 dark:border-primary-900/30 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary-600 dark:text-primary-400" />
              <h4 className="text-[10px] font-extrabold uppercase text-primary-700 dark:text-primary-400 tracking-wider">This Week&apos;s Responsibilities</h4>
            </div>
            <div className="space-y-2">
              {[
                { person: 'John', icon: '🏥', task: 'Doctor appointment' },
                { person: 'Sarah', icon: '🛒', task: 'Grocery support' },
                { person: 'Mike', icon: '💊', task: 'Medication refill' },
              ].map(item => (
                <div key={item.person} className="flex items-center gap-2 text-xs">
                  <span className="text-base">{item.icon}</span>
                  <span className="font-black text-slate-900 dark:text-white">{item.person}</span>
                  <span className="text-slate-400 dark:text-zinc-500">→</span>
                  <span className="text-slate-600 dark:text-zinc-400 font-medium">{item.task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Care coverage */}
          <div className="p-4 bg-white dark:bg-zinc-900 border border-slate-200/60 dark:border-zinc-800 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-emerald-500" />
              <h4 className="text-[10px] font-extrabold uppercase text-slate-400 dark:text-zinc-500 tracking-wider">Care Coverage</h4>
            </div>
            {[
              { day: 'Mon – Fri', who: 'David Miller (Caregiver)', color: 'text-emerald-600 dark:text-emerald-400' },
              { day: 'Sat Morning', who: 'Sarah Davis', color: 'text-indigo-600 dark:text-indigo-400' },
              { day: 'Sunday', who: 'John + Family call', color: 'text-purple-600 dark:text-purple-400' },
            ].map(c => (
              <div key={c.day} className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-slate-500 dark:text-zinc-500">{c.day}</span>
                <span className={`font-extrabold ${c.color}`}>{c.who}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
