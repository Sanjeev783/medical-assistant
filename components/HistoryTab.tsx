"use client"
import { Search, Bot, Bell, User, Filter, Download, FileText, Activity, MoreVertical, Eye } from 'lucide-react'

export default function HistoryTab() {
  return (
    <div className="flex flex-col h-full bg-main-bg">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 shrink-0">
        <h2 className="text-xl font-bold text-brand-purple">History & Insights</h2>
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search medical history..." 
              className="bg-slate-50 border border-slate-200 rounded-full py-1.5 pl-4 pr-10 text-sm focus:ring-1 focus:ring-brand-purple outline-none w-64 text-slate-700"
            />
          </div>
          <Bot className="w-5 h-5 text-slate-600" />
          <div className="relative">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-crit-red rounded-full border-2 border-white"></span>
          </div>
          <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
             <User className="w-4 h-4" />
          </div>
        </div>
      </header>

      {/* Main Area */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-1">Timeline</h3>
            <p className="text-sm text-slate-500 font-medium">Comprehensive record of diagnostic activities</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
              <Download className="w-4 h-4" /> Export All
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Main Card */}
          <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex">
            <div className="w-1/3 bg-[#0A0D14] relative">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                 <div className="w-full h-full border border-slate-800 rounded bg-slate-900/50 flex items-center justify-center relative overflow-hidden">
                    <div className="w-32 h-32 rounded-[40%] bg-cyan-900/40 mix-blend-screen animate-pulse"></div>
                    <div className="absolute bottom-4 left-4 text-[10px] text-cyan-400 font-mono tracking-widest uppercase">SCAN // 24-0B</div>
                 </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-brand-purple text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                Most Recent
              </div>
            </div>
            <div className="flex-1 p-6 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Report #99283-X</span>
                <span className="text-xs font-bold text-slate-500">Oct 24,<br/>2024</span>
              </div>
              <h4 className="text-2xl font-bold text-slate-800 mb-3 leading-tight">Cranial<br/>Morphology<br/>Analysis</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium mb-6">Automated screening identified no significant vascular abnormalities. AI confidence interv...</p>
              
              <div className="flex gap-2 mb-8">
                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">MRI</span>
                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Neurology</span>
                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Verified</span>
              </div>

              <div className="flex gap-4 mt-auto">
                <button className="bg-brand-purple hover:bg-brand-purple-dark text-white px-6 py-2 rounded-xl font-semibold text-sm transition-colors shadow-sm">
                  View Full Report
                </button>
                <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 px-6 py-2 rounded-xl font-semibold text-sm transition-colors">
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* AI Consult History */}
          <div className="w-80 bg-white rounded-2xl border border-brand-purple border-l-4 shadow-sm p-6 flex flex-col relative overflow-hidden">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">AI Consult History</h4>
                  <p className="text-[10px] text-slate-500 font-medium">Last activity: 2 hours ago</p>
                </div>
             </div>
             
             <div className="space-y-4 flex-1">
               <div className="bg-[#FAF9FD] rounded-xl p-4 border border-brand-purple/10">
                 <h5 className="text-xs font-bold text-brand-purple mb-2">Q: Interpret CBC results for Patient ID 441</h5>
                 <p className="text-[10px] text-slate-500 font-medium leading-relaxed">"Based on the provided hematology data, all values fall..."</p>
               </div>
               <div className="bg-[#FAF9FD] rounded-xl p-4 border border-brand-purple/10">
                 <h5 className="text-xs font-bold text-brand-purple mb-2">Q: Drug interaction: Lisinopril & NSAIDs</h5>
                 <p className="text-[10px] text-slate-500 font-medium leading-relaxed">"Concurrent use of NSAIDs may reduce the antihypertensive effe..."</p>
               </div>
             </div>

             <div className="mt-4 pt-4 border-t border-brand-purple/10 flex justify-center">
               <button className="text-xs font-bold text-brand-purple hover:text-brand-purple-dark transition-colors flex items-center gap-1">
                 Resume Chat &rarr;
               </button>
             </div>
          </div>
        </div>

        {/* List items */}
        <div className="flex flex-col gap-3 mt-4">
          <div className="bg-white border border-slate-100 rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-200">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-800">Radiology Lab Report</h5>
                  <p className="text-[10px] text-slate-500 font-medium">Diagnostic Lab B-12</p>
                </div>
             </div>
             <div className="flex items-center gap-2 flex-1 max-w-xs ml-12">
               <span className="bg-slate-100 text-slate-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">X-RAY</span>
               <span className="bg-slate-100 text-slate-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">CHEST</span>
             </div>
             <div className="text-xs font-bold text-slate-600">
               Oct 22, 2024 • 14:30
             </div>
             <div className="flex items-center gap-4 ml-8 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
               <Eye className="w-4 h-4 hover:text-brand-purple cursor-pointer" />
               <MoreVertical className="w-4 h-4 hover:text-brand-purple cursor-pointer" />
             </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-200">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-800">Genomic Sequence V.2</h5>
                  <p className="text-[10px] text-slate-500 font-medium">Hereditary Screening</p>
                </div>
             </div>
             <div className="flex items-center gap-2 flex-1 max-w-xs ml-12">
               <span className="bg-slate-100 text-slate-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">DNA</span>
               <span className="bg-slate-100 text-slate-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">ONCOLOGY</span>
             </div>
             <div className="text-xs font-bold text-slate-600">
               Oct 21, 2024 • 09:12
             </div>
             <div className="flex items-center gap-4 ml-8 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
               <Eye className="w-4 h-4 hover:text-brand-purple cursor-pointer" />
               <MoreVertical className="w-4 h-4 hover:text-brand-purple cursor-pointer" />
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
