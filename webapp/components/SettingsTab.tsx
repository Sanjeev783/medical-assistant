"use client"
import { Settings, User, Bell, Box, Shield, FileText, ToggleRight, ToggleLeft } from 'lucide-react'

export default function SettingsTab() {
  return (
    <div className="flex flex-col h-full bg-main-bg">
      {/* Header mock to match history tab layout */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 shrink-0">
        <h2 className="text-xl font-bold text-brand-purple">Settings & Preferences</h2>
        <div className="flex items-center gap-6">
          <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
             <User className="w-4 h-4" />
          </div>
        </div>
      </header>

      {/* Main Area */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple shrink-0">
             <Settings className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-1">System Preferences</h3>
            <p className="text-sm text-slate-500 font-medium">Configure AI models, privacy, and connectivity</p>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Settings Sidebar */}
          <div className="w-64 space-y-1">
             <button className="w-full flex items-center gap-3 px-4 py-3 bg-brand-purple/10 text-brand-purple rounded-xl font-semibold text-sm transition-colors">
                <Box className="w-4 h-4" /> AI Model Configuration
             </button>
             <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-slate-600 rounded-xl font-semibold text-sm transition-colors">
                <Settings className="w-4 h-4" /> API & Integrations
             </button>
             <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-slate-600 rounded-xl font-semibold text-sm transition-colors">
                <Bell className="w-4 h-4" /> Notifications
             </button>
             <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-slate-600 rounded-xl font-semibold text-sm transition-colors">
                <Shield className="w-4 h-4" /> Privacy & HIPAA
             </button>
             <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-slate-600 rounded-xl font-semibold text-sm transition-colors">
                <FileText className="w-4 h-4" /> Audit Logs
             </button>
          </div>

          {/* Settings Content */}
          <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm p-8 flex flex-col gap-8 max-w-3xl">
             
             <div>
                <h4 className="text-sm font-bold text-slate-800 mb-4">Core AI Engine</h4>
                <div className="flex bg-slate-100 rounded-xl p-1 mb-3">
                   <button className="flex-1 bg-white text-brand-purple py-2 rounded-lg font-bold text-sm shadow-sm">MediLLM 4.0 (Pro)</button>
                   <button className="flex-1 text-slate-500 hover:text-slate-700 py-2 rounded-lg font-semibold text-sm transition-colors">MediLLM 3.5 (Legacy)</button>
                   <button className="flex-1 text-slate-500 hover:text-slate-700 py-2 rounded-lg font-semibold text-sm transition-colors">Open Source Bio</button>
                </div>
                <p className="text-[10px] text-slate-500 font-medium">MediLLM 4.0 provides the highest diagnostic precision and multi-modal support.</p>
             </div>

             <div className="space-y-4">
                <div className="flex items-center justify-between bg-[#FAF9FD] border border-brand-purple/10 rounded-xl p-4">
                   <div>
                     <h5 className="text-sm font-bold text-slate-800 mb-1">Enhanced Pattern Recognition</h5>
                     <p className="text-[10px] text-slate-500 font-medium">Enables secondary neural scan for outlier medical conditions.</p>
                   </div>
                   <ToggleRight className="w-10 h-10 text-brand-purple cursor-pointer" strokeWidth={1} />
                </div>
                <div className="flex items-center justify-between bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                   <div>
                     <h5 className="text-sm font-bold text-slate-800 mb-1">Automatic Report Summarization</h5>
                     <p className="text-[10px] text-slate-500 font-medium">Generates patient-friendly summaries for every diagnostic report.</p>
                   </div>
                   <ToggleLeft className="w-10 h-10 text-slate-300 cursor-pointer" strokeWidth={1} />
                </div>
             </div>

             <div>
                <h4 className="text-sm font-bold text-slate-800 mb-2">PACS Server Endpoint (DICOM Integration)</h4>
                <div className="flex gap-4">
                   <input 
                     type="text" 
                     value="https://pacs.mediassist.internal/api/v1" 
                     readOnly
                     className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 focus:outline-none"
                   />
                   <button className="border border-brand-purple text-brand-purple hover:bg-brand-purple/5 px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors">
                     Test Connection
                   </button>
                </div>
             </div>

             <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-100">
                <button className="text-slate-500 hover:text-slate-800 font-semibold text-sm transition-colors px-4">
                  Discard Changes
                </button>
                <button className="bg-brand-purple hover:bg-brand-purple-dark text-white px-8 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm">
                  Save Configuration
                </button>
             </div>

          </div>
        </div>
      </div>
    </div>
  )
}
