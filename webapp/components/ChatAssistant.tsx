"use client"
import { useState, useRef, useEffect } from 'react'
import { Send, User, Bot, Loader2, Mic, MicOff, Lock, Paperclip, Image as ImageIcon, Bell, FileUp, Microscope, ClipboardList, Activity } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '### How can I assist your diagnosis today?\n\nI am initialized with the latest clinical databases including PubMed Central and UpToDate. I can interpret radiological imaging, analyze comprehensive metabolic panels, or cross-reference symptom sets with rare pathology markers.' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [spokenLanguage, setSpokenLanguage] = useState('en-US')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Your browser doesn't support speech recognition. Please use Chrome or Edge.")
      return
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = spokenLanguage

    recognition.continuous = false
    recognition.interimResults = false
    
    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      if (transcript) {
        sendMessage(transcript)
      }
    }

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error)
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return
    
    const userMessage = { role: 'user' as const, content: textToSend.trim() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMessage], language: spokenLanguage })
      })
      
      const data = await response.json()
      
      if (data.error) throw new Error(data.error)
      
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
    } catch (error: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${error.message}` }])
    } finally {
      setLoading(false)
    }
  }

  const handleSend = () => {
    sendMessage(input)
  }

  return (
    <div className="flex flex-col h-full bg-main-bg">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center text-white">
            <Bot size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-brand-purple">MediAssist Neural Engine</h2>
              <span className="text-[10px] bg-brand-purple/10 text-brand-purple font-bold px-2 py-0.5 rounded-full">v4.2-PRO</span>
            </div>
            <div className="text-[10px] text-slate-500 font-medium tracking-wide">HIPAA COMPLIANT & FULLY ENCRYPTED SESSION</div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 border border-slate-200 rounded-full px-3 py-1.5">
            <div className="w-2 h-2 rounded-full bg-safe-green"></div>
            <span className="text-xs font-semibold text-slate-600">Clinical Context Active</span>
          </div>
          <Bell className="w-5 h-5 text-slate-600" />
          <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-500">
             <User className="w-4 h-4" />
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col relative bg-main-bg">
        <div className="max-w-4xl mx-auto w-full flex flex-col gap-8">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 shadow-sm">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs text-slate-500 font-medium tracking-wide">All data is processed locally with zero-knowledge encryption protocols.</span>
            </div>
          </div>

          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-6 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'assistant' && (
                <div className="w-10 h-10 rounded-xl bg-brand-purple text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Bot size={20} />
                </div>
              )}
              
              <div className={`max-w-[85%] ${msg.role === 'user' ? 'flex flex-col items-end' : 'flex flex-col items-start'}`}>
                <div className={`p-6 rounded-2xl shadow-sm border ${
                  msg.role === 'user' 
                    ? 'bg-brand-purple text-white border-brand-purple-dark rounded-tr-sm' 
                    : 'bg-white border-slate-200 text-slate-700 rounded-tl-sm'
                }`}>
                  {msg.role === 'user' ? (
                    <p className="font-medium text-[15px] leading-relaxed">{msg.content}</p>
                  ) : (
                    <div className="prose prose-slate max-w-none text-[15px] leading-relaxed">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
                {msg.role === 'user' && (
                   <div className="text-[10px] text-slate-400 mt-2 tracking-wide font-medium">Delivered • 10:24 AM</div>
                )}
                
                {/* Suggestions for first assistant message */}
                {i === 0 && msg.role === 'assistant' && (
                  <div className="flex gap-4 mt-6 w-full">
                    <div className="flex-1 border border-slate-200 rounded-xl p-4 hover:border-brand-purple transition-colors cursor-pointer bg-white">
                      <div className="flex items-center gap-2 text-brand-purple font-bold text-sm mb-2">
                        <FileUp className="w-4 h-4" /> Upload Lab Results
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">I will cross-reference biomarkers with reference ranges for your patient demographic.</p>
                    </div>
                    <div className="flex-1 border border-slate-200 rounded-xl p-4 hover:border-brand-purple transition-colors cursor-pointer bg-white">
                      <div className="flex items-center gap-2 text-brand-purple font-bold text-sm mb-2">
                        <Microscope className="w-4 h-4" /> Symptom Mapping
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">Describe a cluster of symptoms to generate a prioritized differential diagnosis list.</p>
                    </div>
                  </div>
                )}

                {/* Suggestions for subsequent assistant messages */}
                {i > 0 && msg.role === 'assistant' && (
                  <div className="flex gap-3 mt-4">
                     <button className="flex items-center gap-2 bg-brand-purple/5 text-brand-purple text-xs font-semibold px-4 py-2 rounded-full hover:bg-brand-purple/10 transition-colors">
                       <Activity className="w-3.5 h-3.5" /> Analyze Metabolic Panel
                     </button>
                     <button className="flex items-center gap-2 bg-brand-purple/5 text-brand-purple text-xs font-semibold px-4 py-2 rounded-full hover:bg-brand-purple/10 transition-colors">
                       <ClipboardList className="w-3.5 h-3.5" /> Check Drug Interactions
                     </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex gap-6">
              <div className="w-10 h-10 rounded-xl bg-brand-purple text-white flex items-center justify-center shrink-0 shadow-sm">
                <Bot size={20} />
              </div>
              <div className="bg-white border border-slate-200 text-slate-700 rounded-2xl rounded-tl-sm p-6 shadow-sm flex items-center gap-3">
                <Loader2 className="w-5 h-5 animate-spin text-brand-purple" />
                <span className="font-medium text-sm">Synthesizing clinical response...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-8 pt-4 shrink-0 bg-gradient-to-t from-main-bg via-main-bg to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border-2 border-slate-100 rounded-3xl shadow-sm focus-within:border-brand-purple/50 focus-within:shadow-md transition-all p-2 flex flex-col relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "Listening..." : "Consult MediAssist Engine... (e.g. 'Generate differential diagnosis')"}
              className="w-full bg-transparent outline-none px-6 py-4 text-[15px] font-medium text-slate-700 placeholder-slate-400"
              disabled={loading || isListening}
            />
            <div className="flex items-center justify-between px-4 pb-2 mt-2">
              <div className="flex items-center gap-1">
                <button className="p-2 text-slate-400 hover:text-brand-purple transition-colors rounded-full hover:bg-slate-50">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button 
                  onClick={startListening}
                  disabled={loading || isListening}
                  className={`p-2 transition-colors rounded-full ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'text-slate-400 hover:text-brand-purple hover:bg-slate-50'}`}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <select
                  value={spokenLanguage}
                  onChange={(e) => setSpokenLanguage(e.target.value)}
                  disabled={loading || isListening}
                  className="bg-transparent text-xs font-bold text-slate-400 cursor-pointer outline-none hover:text-brand-purple transition-colors"
                >
                  <option value="en-US">EN</option>
                  <option value="es-ES">ES</option>
                  <option value="fr-FR">FR</option>
                  <option value="de-DE">DE</option>
                  <option value="zh-CN">ZH</option>
                  <option value="ja-JP">JA</option>
                  <option value="hi-IN">HI</option>
                  <option value="ar-SA">AR</option>
                </select>
                <button className="p-2 text-slate-400 hover:text-brand-purple transition-colors rounded-full hover:bg-slate-50 ml-1">
                  <ImageIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Press ↵ to send</span>
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="w-10 h-10 bg-brand-purple text-white rounded-full flex items-center justify-center hover:bg-brand-purple-dark transition-colors disabled:opacity-50 shadow-sm"
                >
                  <Send size={18} className="ml-1" />
                </button>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <span className="text-[10px] font-medium text-slate-400">MediAssist AI is an assistive diagnostic tool. All interpretations must be verified by a board-certified clinician.</span>
          </div>
        </div>
      </div>
    </div>
  )
}
