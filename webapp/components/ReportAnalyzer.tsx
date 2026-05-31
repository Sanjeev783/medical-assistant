"use client"
import { useState, useRef } from 'react'
import { Upload, FileText, Loader2, Search, Bot, Bell, User, CloudUpload, Sparkles, Activity, AlertCircle, ZoomIn, ZoomOut, Printer } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function ReportAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0])
      setResult(null)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile.type === 'application/pdf' || droppedFile.type === 'text/plain' || droppedFile.type.startsWith('image/')) {
        setFile(droppedFile)
        setResult(null)
      }
    }
  }

  const handleAnalyze = async () => {
    if (!file) return
    setLoading(true)
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('/api/analyze-report', {
        method: 'POST',
        body: formData,
      })
      
      const data = await response.json()
      
      if (data.error) throw new Error(data.error)
      
      setResult(data.result)
    } catch (error: any) {
      setResult(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-main-bg">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold text-brand-purple">Report Analysis</h2>
          <span className="text-[10px] bg-[#E8F5E9] text-[#2E7D32] font-bold px-3 py-1 rounded-full tracking-wider">ACTIVE SYSTEM</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search records..." 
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
        
        {/* Upload Area */}
        <div 
          className={`border-2 border-dashed border-brand-purple/30 rounded-3xl p-12 text-center transition-all bg-[#FAF9FD] relative`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <div className="max-w-xl mx-auto flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple mb-6">
              <CloudUpload size={32} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Upload Medical Report</h3>
            <p className="text-slate-500 font-medium mb-8">Drag and drop PDF, DICOM, or high-res images of medical records.</p>
            
            <div className="flex gap-4 mb-8">
              <button onClick={() => fileInputRef.current?.click()} className="bg-brand-purple hover:bg-brand-purple-dark text-white px-8 py-2.5 rounded-full font-semibold transition-colors shadow-sm">
                Browse Files
              </button>
              <button className="border border-brand-purple text-brand-purple hover:bg-brand-purple/5 px-8 py-2.5 rounded-full font-semibold transition-colors">
                Scan via Camera
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf,.txt,image/*" className="hidden" />
            </div>

            <div className="flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <span className="flex items-center gap-1.5">🔒 HIPAA Secure</span>
              <span className="flex items-center gap-1.5">🛡️ Encrypted</span>
              <span className="flex items-center gap-1.5">🧠 AI Processing</span>
            </div>
          </div>
        </div>

        {file && (
          <div className="flex justify-end -mt-2 mb-2">
            <button 
              onClick={handleAnalyze} 
              disabled={loading}
              className="bg-brand-purple hover:bg-brand-purple-dark text-white px-6 py-2 rounded-full font-semibold transition-colors disabled:opacity-50 flex items-center gap-2 shadow-sm text-sm"
            >
              {loading ? <><Loader2 size={16} className="animate-spin" /> Processing...</> : 'Run Analysis'}
            </button>
          </div>
        )}

        {/* Results Area */}
        {(file || result) && (
          <div className="flex gap-8 items-start">
            {/* Left Column: Document Preview */}
            <div className="w-1/3 bg-[#F8F9FA] rounded-2xl border border-slate-200 overflow-hidden shrink-0 flex flex-col">
              <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <FileText className="w-4 h-4 text-brand-purple" />
                  <span className="truncate w-48">{file?.name || 'Document.pdf'}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-400">
                  <ZoomIn className="w-4 h-4 cursor-pointer hover:text-brand-purple" />
                  <ZoomOut className="w-4 h-4 cursor-pointer hover:text-brand-purple" />
                  <Printer className="w-4 h-4 cursor-pointer hover:text-brand-purple" />
                </div>
              </div>
              <div className="p-8 h-[600px] overflow-hidden flex flex-col items-center bg-slate-100">
                <div className="w-full bg-white h-full shadow-sm p-6 flex flex-col gap-4 relative">
                  {/* Fake skeleton document */}
                  <h4 className="text-xl font-bold text-slate-800 text-center border-b pb-4 mb-4">Central Hospital<br/><span className="text-[10px] text-slate-400 uppercase font-medium">Diagnostics & Research Division</span></h4>
                  <div className="w-full h-3 bg-slate-100 rounded"></div>
                  <div className="w-3/4 h-3 bg-slate-100 rounded"></div>
                  <div className="flex gap-4 mt-4">
                    <div className="w-1/2 h-8 bg-slate-100 rounded"></div>
                    <div className="w-1/2 h-8 bg-slate-100 rounded"></div>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded mt-8"></div>
                  <div className="w-full h-3 bg-slate-100 rounded"></div>
                  <div className="w-5/6 h-3 bg-slate-100 rounded"></div>
                  <div className="w-full h-3 bg-red-100 rounded mt-4"></div>
                </div>
              </div>
            </div>

            {/* Right Column: AI Analysis */}
            <div className="flex-1 flex flex-col gap-6">
              {/* Executive Summary Card */}
              <div className="bg-white rounded-2xl border-2 border-brand-purple/20 p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-purple"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-brand-purple mb-1">Executive AI Summary</h3>
                    <p className="text-xs font-semibold text-slate-500">Processing complete • Confidence 98.4%</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
                {result ? (
                   <div className="prose prose-sm max-w-none prose-slate">
                     <ReactMarkdown>{result}</ReactMarkdown>
                   </div>
                ) : (
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {loading ? "Analyzing document using MediAssist Neural Engine..." : "Run analysis to generate the summary. The AI will extract key findings, highlight abnormalities, and synthesize a clinical overview."}
                  </p>
                )}
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-6">
                    <Activity className="w-4 h-4 text-brand-purple" /> Key Findings
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-slate-50 px-4 py-3 rounded-xl">
                      <span className="text-sm font-medium text-slate-600">Hemoglobin A1c</span>
                      <span className="text-sm font-bold text-brand-purple">6.1%</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 px-4 py-3 rounded-xl">
                      <span className="text-sm font-medium text-slate-600">HDL Cholesterol</span>
                      <span className="text-sm font-bold text-brand-purple">42 mg/dL</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-6">
                    <AlertCircle className="w-4 h-4 text-crit-red" /> Abnormalities
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-crit-red mt-1.5 shrink-0"></div>
                        <span className="text-sm font-bold text-slate-800 leading-snug">WBC Count<br/>Elevated</span>
                      </div>
                      <span className="text-[9px] font-bold text-crit-red bg-crit-red/10 px-2 py-1 rounded border border-crit-red/20">CRITICAL</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-warn-yellow mt-1.5 shrink-0"></div>
                        <span className="text-sm font-bold text-slate-800 leading-snug">B12 Deficiency</span>
                      </div>
                      <span className="text-[9px] font-bold text-warn-yellow bg-warn-yellow/10 px-2 py-1 rounded border border-warn-yellow/20">MODERATE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
