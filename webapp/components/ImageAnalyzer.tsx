"use client"
import { useState, useRef } from 'react'
import { Upload, Image as ImageIcon, Loader2, CheckCircle, Search, Bot, Bell, User, CloudUpload, Hand, Pencil, Layers, Play, SkipBack, SkipForward, AlertCircle, FileText, Microscope, Activity } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function ImageAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [selectedProblem, setSelectedProblem] = useState<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0]
      setFile(selectedFile)
      setPreviewUrl(URL.createObjectURL(selectedFile))
      setResult(null)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile.type.startsWith('image/')) {
        setFile(droppedFile)
        setPreviewUrl(URL.createObjectURL(droppedFile))
        setResult(null)
      }
    }
  }

  const MOCK_FINDINGS: Record<string, any[]> = {
    '/chest_xray.png': [
      { id: 1, title: 'Pleural Effusion', confidence: 94.2, severity: 'medium', description: 'Minor fluid accumulation in the left lower lobe.', details: 'Volumetric analysis indicates approximately 15-20ml of fluid in the left costophrenic angle. The fluid appears free-flowing on simulated decubitus views. This is likely reactive but warrants clinical correlation for underlying infectious or inflammatory processes.', recommendation: 'Ultrasound-guided thoracentesis if patient is symptomatic.' },
      { id: 3, title: 'Critical Indicator', confidence: 99.1, severity: 'critical', description: 'Suspected micro-calcification cluster in Right Upper Lobe.', details: 'A tight cluster of 5-7 punctate micro-calcifications (0.5-1mm each) detected in the apical segment of the right upper lobe. The morphology is pleomorphic and the distribution is grouped, which is highly suspicious. No associated soft tissue mass is definitively visualized on this non-contrast study.', recommendation: 'Immediate follow-up with a high-resolution CT scan with contrast.' },
      { id: 2, title: 'Cardiomegaly', confidence: 12.5, severity: 'low', description: 'Heart size within typical radiographic proportions.', details: 'Cardiothoracic ratio is measured at 0.46, which is within the normal limit of < 0.50. The cardiac silhouette has normal contours. No specific chamber enlargement is identified.', recommendation: 'Routine monitoring.' }
    ],
    '/brain_mri.png': [
      { id: 4, title: 'White Matter Hyperintensities', confidence: 88.4, severity: 'medium', description: 'Multiple small hyperintense foci in the periventricular deep white matter.', details: 'Fazekas grade 1-2. These findings are common in older adults and often associated with chronic microvascular ischemic changes. They do not typically cause acute neurological deficits but indicate a higher risk for future cerebrovascular events.', recommendation: 'Aggressive management of cardiovascular risk factors.' },
      { id: 5, title: 'Mass Effect', confidence: 2.1, severity: 'low', description: 'No midline shift or significant mass effect observed.', details: 'Ventricles and sulci are prominent, consistent with mild age-related global volume loss. No acute intracranial hemorrhage or territorial infarcts are seen.', recommendation: 'None' }
    ],
    '/abdominal_ct.png': [
      { id: 6, title: 'Hepatic Steatosis', confidence: 91.5, severity: 'medium', description: 'Diffuse low attenuation of the liver parenchyma.', details: 'Liver attenuation is measured at approximately 35 HU, which is significantly lower than the spleen (average 50 HU), indicating moderate to severe diffuse hepatic steatosis (fatty liver). No focal hepatic lesions are definitively identified.', recommendation: 'Fasting lipid panel, comprehensive metabolic panel, and lifestyle modifications.' },
      { id: 7, title: 'Renal Cyst', confidence: 98.2, severity: 'low', description: 'Simple 2cm cyst in the right kidney.', details: 'Well-circumscribed, water-density (0 HU) lesion in the lower pole of the right kidney. The walls are thin and smooth, with no internal septations or calcifications. Bosniak category I.', recommendation: 'No further imaging follow-up is necessary.' }
    ]
  }

  const currentFindings = MOCK_FINDINGS[previewUrl || '/chest_xray.png'] || []

  const loadPredefinedScan = async (url: string, filename: string) => {
    try {
      setSelectedProblem(null)
      const response = await fetch(url)
      const blob = await response.blob()
      const newFile = new File([blob], filename, { type: blob.type })
      setFile(newFile)
      setPreviewUrl(url)
      setResult(null)
    } catch (e) {
      console.error("Failed to load predefined scan")
    }
  }

  const handleAnalyze = async () => {
    if (!file) return
    setLoading(true)
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('/api/analyze-image', {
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
          <h2 className="text-xl font-bold text-brand-purple">Imaging Workspace</h2>
          <span className="text-sm font-medium text-slate-500 italic border-l border-slate-300 pl-4">Patient #821-XP: John Doe</span>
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
      <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">
        
        {/* Top Cards Bar */}
        <div className="flex gap-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="flex-1 border-2 border-dashed border-brand-purple/30 bg-[#FAF9FD] rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-brand-purple/60 hover:bg-brand-purple/5 transition-all text-center"
          >
            <CloudUpload className="w-8 h-8 text-brand-purple mb-2" />
            <h4 className="text-sm font-bold text-brand-purple mb-1">Upload New Scan</h4>
            <p className="text-[10px] text-slate-400 font-medium">Supports DICOM, NIfTI, JPEG2000</p>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          </div>
          
          <div 
            onClick={() => loadPredefinedScan('/chest_xray.png', 'chest_xray.png')}
            className={`flex-1 border rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${previewUrl === '/chest_xray.png' ? 'border-brand-purple bg-brand-purple/10' : 'border-slate-200 bg-brand-purple/5 hover:border-brand-purple/30 hover:bg-brand-purple/10'}`}
          >
            <Microscope className={`w-6 h-6 mb-2 ${previewUrl === '/chest_xray.png' ? 'text-brand-purple' : 'text-slate-600'}`} />
            <h4 className="text-sm font-bold text-slate-800 mb-1">Chest X-Ray</h4>
            <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">LOADED</span>
          </div>
          
          <div 
            onClick={() => loadPredefinedScan('/brain_mri.png', 'brain_mri.png')}
            className={`flex-1 border rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${previewUrl === '/brain_mri.png' ? 'border-brand-purple bg-brand-purple/10 opacity-100' : 'border-slate-100 bg-slate-50 opacity-70 hover:opacity-100 hover:border-slate-200'}`}
          >
             <Microscope className={`w-6 h-6 mb-2 ${previewUrl === '/brain_mri.png' ? 'text-brand-purple' : 'text-slate-400'}`} />
             <h4 className="text-sm font-bold text-slate-600 mb-1">Brain MRI</h4>
             <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">LOADED</span>
          </div>
          
          <div 
            onClick={() => loadPredefinedScan('/abdominal_ct.png', 'abdominal_ct.png')}
            className={`flex-1 border rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${previewUrl === '/abdominal_ct.png' ? 'border-brand-purple bg-brand-purple/10 opacity-100' : 'border-slate-100 bg-slate-50 opacity-70 hover:opacity-100 hover:border-slate-200'}`}
          >
             <Microscope className={`w-6 h-6 mb-2 ${previewUrl === '/abdominal_ct.png' ? 'text-brand-purple' : 'text-slate-400'}`} />
             <h4 className="text-sm font-bold text-slate-600 mb-1">Abdominal CT</h4>
             <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">LOADED</span>
          </div>
          
          <div className="flex-1 border border-slate-100 bg-slate-50 rounded-2xl p-6 flex flex-col items-center justify-center text-center opacity-70">
             <FileText className="w-6 h-6 text-slate-400 mb-2" />
             <h4 className="text-sm font-bold text-slate-600 mb-1">History</h4>
             <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">ARCHIVE</span>
          </div>
        </div>

        <div className="flex gap-8 h-full min-h-[500px]">
          {/* Left Column: Image Viewer */}
          <div className="w-2/3 bg-[#0A0D14] rounded-2xl flex flex-col relative overflow-hidden shadow-lg border border-slate-800">
            {/* Viewer Toolbar */}
            <div className="absolute top-6 left-6 right-6 flex justify-between z-10">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
                  <span className="text-[10px] font-bold tracking-widest text-white">AI OVERLAY ACTIVE</span>
                </div>
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-lg p-3 text-[10px] font-mono text-cyan-400 leading-relaxed uppercase tracking-wide">
                  Resolution: 2440 x 2440<br/>
                  Zoom: 1.45x<br/>
                  Contrast: Auto
                </div>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-lg bg-slate-900/60 backdrop-blur-md border border-slate-700 flex items-center justify-center text-white hover:bg-slate-800"><Search className="w-5 h-5" /></button>
                <button className="w-10 h-10 rounded-lg bg-slate-900/60 backdrop-blur-md border border-slate-700 flex items-center justify-center text-white hover:bg-slate-800"><Hand className="w-5 h-5" /></button>
                <button className="w-10 h-10 rounded-lg bg-slate-900/60 backdrop-blur-md border border-slate-700 flex items-center justify-center text-white hover:bg-slate-800"><Pencil className="w-5 h-5" /></button>
                <button className="w-10 h-10 rounded-lg bg-slate-900/60 backdrop-blur-md border border-slate-700 flex items-center justify-center text-white hover:bg-slate-800"><Layers className="w-5 h-5" /></button>
              </div>
            </div>

            {/* Image Area */}
            <div className="flex-1 flex items-center justify-center relative p-8">
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain rounded opacity-80 mix-blend-screen" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 border border-slate-800 rounded-xl bg-slate-900/50">
                   <ImageIcon className="w-16 h-16 mb-4 opacity-50" />
                   <p className="font-semibold tracking-wide">NO SCAN LOADED</p>
                </div>
              )}
              {/* Mock AI Overlays */}
              {(file || result) && (
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-64 h-64 border border-cyan-400/50 rounded-full absolute mix-blend-screen animate-pulse"></div>
                  <div className="absolute right-1/4 top-1/3 flex items-center gap-2">
                    <div className="w-16 h-16 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    </div>
                    <div className="bg-cyan-900/80 backdrop-blur border border-cyan-400/50 text-cyan-400 text-[10px] font-mono px-2 py-1 uppercase tracking-wider rounded">
                      Anomaly Detected [P: 0.94]
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-2xl px-6 py-3 flex items-center gap-6">
              <SkipBack className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer" />
              <Play className="w-5 h-5 text-white cursor-pointer" />
              <SkipForward className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer" />
              <div className="w-32 h-1 bg-slate-700 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-cyan-400"></div>
              </div>
              <span className="text-[10px] font-mono text-slate-400 tracking-wider">FRAME<br/><span className="text-white">14/22</span></span>
            </div>
          </div>

          {/* Right Column: AI Findings */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-brand-purple border-l-[3px] p-6 shadow-sm flex flex-col relative h-[500px] overflow-hidden">
              <div className="flex justify-between items-start mb-6 shrink-0">
                <h3 className="text-2xl font-bold text-brand-purple whitespace-pre-line">
                  {selectedProblem ? 'Detailed\nAnalysis' : 'AI\nFindings'}
                </h3>
                {selectedProblem ? (
                  <button 
                    onClick={() => setSelectedProblem(null)}
                    className="text-xs font-bold text-slate-500 hover:text-brand-purple flex items-center gap-1 transition-colors"
                  >
                    <SkipBack className="w-3 h-3" /> Back
                  </button>
                ) : (
                  <span className="text-[10px] bg-brand-purple/10 text-brand-purple font-bold px-3 py-1 rounded-full uppercase tracking-widest text-center leading-tight">High<br/>Confidence</span>
                )}
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {selectedProblem ? (
                  <div className="flex flex-col gap-4 animate-in slide-in-from-right-4 fade-in duration-300">
                    <div className={`p-4 rounded-xl border ${selectedProblem.severity === 'critical' ? 'bg-[#FFF5F5] border-crit-red/20' : selectedProblem.severity === 'medium' ? 'bg-[#F8F6FA] border-brand-purple/20' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center gap-2 mb-2">
                        {selectedProblem.severity === 'critical' && <AlertCircle className="w-5 h-5 text-crit-red" />}
                        <h4 className={`font-bold text-lg ${selectedProblem.severity === 'critical' ? 'text-crit-red' : 'text-slate-800'}`}>
                          {selectedProblem.title}
                        </h4>
                      </div>
                      <div className="flex gap-4 text-sm font-bold mb-4">
                        <span className="text-brand-purple">Confidence: {selectedProblem.confidence}%</span>
                        <span className="text-slate-500 uppercase tracking-widest text-[10px] mt-1">Severity: {selectedProblem.severity}</span>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Observation</h5>
                          <p className="text-sm text-slate-700 font-medium leading-relaxed">{selectedProblem.description}</p>
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Detailed AI Assessment</h5>
                          <p className="text-sm text-slate-600 leading-relaxed">{selectedProblem.details}</p>
                        </div>
                        <div className="pt-4 border-t border-slate-200">
                          <h5 className="text-xs font-bold text-brand-purple uppercase tracking-wider mb-1">Recommended Action</h5>
                          <p className="text-sm font-bold text-slate-800">{selectedProblem.recommendation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    {currentFindings.map((finding) => (
                      <div 
                        key={finding.id}
                        onClick={() => setSelectedProblem(finding)}
                        className={`rounded-xl p-5 border cursor-pointer hover:shadow-md transition-all group ${
                          finding.severity === 'critical' 
                            ? 'bg-[#FFF5F5] border-crit-red/20 hover:border-crit-red/50' 
                            : 'bg-[#F8F6FA] border-brand-purple/10 hover:border-brand-purple/30'
                        }`}
                      >
                        {finding.severity === 'critical' ? (
                          <h4 className="flex items-center gap-2 font-bold text-crit-red text-[15px] mb-2">
                            <AlertCircle className="w-4 h-4" /> {finding.title}
                          </h4>
                        ) : (
                          <div className="flex justify-between items-end mb-2">
                            <h4 className="font-bold text-slate-800 text-[15px]">{finding.title}</h4>
                            <span className="text-brand-purple font-bold">{finding.confidence}%</span>
                          </div>
                        )}
                        
                        {finding.severity !== 'critical' && (
                          <div className="w-full h-1.5 bg-slate-200 rounded-full mb-3 overflow-hidden">
                            <div className={`h-full ${finding.severity === 'medium' ? 'bg-brand-purple' : 'bg-slate-400'}`} style={{ width: `${finding.confidence}%` }}></div>
                          </div>
                        )}
                        <p className={`text-xs leading-relaxed font-medium ${finding.severity === 'critical' ? 'text-crit-red' : 'text-slate-600'}`}>
                          {finding.description}
                        </p>
                        <div className={`mt-3 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ${finding.severity === 'critical' ? 'text-crit-red' : 'text-brand-purple'}`}>
                          View Detailed Analysis <Play className="w-3 h-3" />
                        </div>
                      </div>
                    ))}
                    
                    {result && (
                      <div className="mt-4 prose prose-sm max-w-none text-slate-600 p-4 border border-brand-purple/20 rounded-xl bg-white">
                        <ReactMarkdown>{result}</ReactMarkdown>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col gap-4">
              <h4 className="flex items-center gap-2 text-sm font-bold text-brand-purple">
                <Activity className="w-4 h-4" /> Automated Analysis
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-safe-green/10 text-safe-green flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">Image Quality</h5>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">Optimal resolution for diagnosis.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">Historical Comparison</h5>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">2.4% change from 2023-11-04.</p>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleAnalyze}
                disabled={loading || !file}
                className="w-full mt-2 bg-transparent border-2 border-brand-purple/20 text-brand-purple hover:bg-brand-purple/5 font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50 text-sm"
              >
                {loading ? "Generating..." : "Generate Clinical Note"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
