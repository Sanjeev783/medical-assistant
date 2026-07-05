"use client"
import { Search, Bot, Bell, MessageSquare, FileUp, BrainCircuit, Activity, BarChart3, ChevronDown, CalendarPlus } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Dashboard() {
  return (
    <div className="flex-1 flex flex-col bg-sidebar-bg/30">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-slate-100 rounded-full px-3 py-1.5">
            <div className="w-2 h-2 rounded-full bg-safe-green"></div>
            <span className="text-xs font-semibold text-slate-700">AI Core Online</span>
          </div>
        </div>
        <div className="flex-1 max-w-xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search patient ID, scans, or clinical findings..." 
              className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-brand-purple outline-none"
            />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Bot className="w-5 h-5 text-slate-600" />
          <div className="relative">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-crit-red rounded-full border-2 border-white"></span>
          </div>
          <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
            <div className="text-right">
              <div className="text-sm font-bold text-slate-800">Dr. Elena Vance</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Neurosurgeon</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden">
               {/* User Avatar Mock */}
               <div className="w-full h-full bg-brand-purple/20 flex items-center justify-center text-brand-purple font-bold">EV</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto space-y-6">
        {/* Hero Banner */}
        <div className="bg-brand-purple rounded-3xl p-8 text-white flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-bold mb-2">Welcome Back, Dr. Vance</h2>
            <p className="text-brand-purple-light/80 mb-6 text-sm leading-relaxed">
              You have 12 pending diagnostic reviews today. Your AI-assisted imaging accuracy has increased by 4.2% this month.
            </p>
            <div className="flex gap-4">
              <button className="bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-md px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2">
                <span className="text-lg leading-none">+</span> Start New Analysis
              </button>
              <button className="border border-white/30 hover:bg-white/10 transition-colors px-5 py-2.5 rounded-xl text-sm font-semibold">
                View Patient Queue
              </button>
            </div>
          </div>
          <div className="relative z-10 flex gap-8 pr-4">
            <div>
              <div className="text-4xl font-bold tracking-tight mb-1">84%</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">Avg.<br/>Confidence</div>
            </div>
            <div className="w-px bg-white/20"></div>
            <div>
              <div className="text-4xl font-bold tracking-tight mb-1">142</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">Cases<br/>Solved</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-6">
          <Link href="?tab=chat" className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-2xl bg-brand-purple-light flex items-center justify-center text-brand-purple mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Start AI Chat</h3>
            <p className="text-sm text-slate-500">Consult the clinical LLM for differential diagnosis and medication interactions.</p>
          </Link>
          <Link href="?tab=report" className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-2xl bg-brand-purple-light flex items-center justify-center text-brand-purple mb-4 group-hover:scale-110 transition-transform">
              <FileUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Upload Report</h3>
            <p className="text-sm text-slate-500">Digitize and summarize handwritten medical records or lab results instantly.</p>
          </Link>
          <Link href="?tab=image" className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-2xl bg-[#FDF8E8] flex items-center justify-center text-warn-yellow mb-4 group-hover:scale-110 transition-transform">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Analyze Medical Scan</h3>
            <p className="text-sm text-slate-500">Run high-fidelity neural networks on MRI, CT, or X-Ray imagery.</p>
          </Link>
          <Link href="?tab=booking" className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F8F5] flex items-center justify-center text-safe-green mb-4 group-hover:scale-110 transition-transform">
              <CalendarPlus className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Book a Specialist</h3>
            <p className="text-sm text-slate-500">Find and schedule appointments with doctors at affiliated hospitals.</p>
          </Link>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">Diagnostic Performance</h3>
                <p className="text-sm text-slate-500">Real-time analysis of AI-human collaborative accuracy.</p>
              </div>
              <div className="bg-slate-100 px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-700 flex items-center gap-1 cursor-pointer">
                Last 30 Days <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            <div className="flex-1 flex items-end gap-3 px-4 h-48 mt-auto">
              {/* Mock Bar Chart */}
              {[40, 60, 45, 85, 30, 50, 90, 45, 70].map((h, i) => (
                <div key={i} className="flex-1 bg-sidebar-bg rounded-t-lg relative group">
                  <div className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-500 ${i === 3 || i === 6 ? 'bg-brand-purple-dark' : 'bg-[#E5E0F1]'}`} style={{ height: `${h}%` }}></div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center justify-center">
              <h3 className="text-sm font-bold text-slate-800 mb-4 self-start">Accuracy Index</h3>
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F1F5F9" strokeWidth="12" />
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#5C4B8E" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="4.5" className="drop-shadow-md" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-brand-purple-dark">98.2%</span>
                </div>
              </div>
              <div className="text-xs font-bold text-safe-green mt-4 flex items-center gap-1">
                <Activity className="w-3 h-3" /> +0.8% increase
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative overflow-hidden">
              <h3 className="text-sm font-bold text-slate-800 mb-2">Imaging Processed</h3>
              <div className="text-3xl font-black text-brand-purple-dark mb-1">2,481</div>
              <div className="text-xs text-slate-500 font-medium">Target: 3,000 / month</div>
              <BarChart3 className="absolute -bottom-4 -right-4 w-24 h-24 text-slate-100" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
