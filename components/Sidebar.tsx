"use client"
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { MessageSquare, FileText, Activity, LayoutDashboard, History, Settings, HelpCircle, LogOut, Microscope, Plus, MapPin, CalendarPlus } from 'lucide-react'
import { Suspense } from 'react'

function SidebarContent() {
  const searchParams = useSearchParams()
  const currentTab = searchParams.get('tab') || 'dashboard'

  const navItems = [
    { name: 'Dashboard', href: '?tab=dashboard', tab: 'dashboard', icon: LayoutDashboard },
    { name: 'AI Assistant', href: '?tab=chat', tab: 'chat', icon: MessageSquare },
    { name: 'Reports', href: '?tab=report', tab: 'report', icon: FileText },
    { name: 'Imaging', href: '?tab=image', tab: 'image', icon: Microscope },
    { name: 'History', href: '?tab=history', tab: 'history', icon: History },
    { name: 'Location', href: '?tab=location', tab: 'location', icon: MapPin },
    { name: 'Book Specialists', href: '?tab=booking', tab: 'booking', icon: CalendarPlus },
    { name: 'Settings', href: '?tab=settings', tab: 'settings', icon: Settings },
  ]

  return (
    <div className="w-64 bg-sidebar-bg flex flex-col h-full border-r border-slate-200">
      <div className="p-6 pt-8 pb-8">
        <h1 className="text-2xl font-black tracking-tight text-brand-purple">MediAssist <br/> AI</h1>
        <p className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">Precision Diagnostics</p>
      </div>
      
      {currentTab !== 'dashboard' && (
        <div className="px-4 mb-4">
          <button className="w-full bg-brand-purple hover:bg-brand-purple-dark text-white rounded-lg py-3 px-4 flex items-center justify-center gap-2 font-medium transition-colors shadow-sm">
            <Plus className="w-5 h-5" />
            <span>Start New Analysis</span>
          </button>
        </div>
      )}

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isTabActive = currentTab === item.tab
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-semibold ${
                isTabActive
                  ? 'bg-brand-purple text-white shadow-sm'
                  : 'text-slate-600 hover:bg-white hover:text-brand-purple'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Recent Consultations (only on AI Assistant) */}
      {currentTab === 'chat' && (
        <div className="px-4 py-4">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 px-4">Recent Consultations</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-xs text-slate-600 hover:text-brand-purple cursor-pointer px-4 py-1">
              <History className="w-4 h-4" />
              <span className="truncate">Patient #4920 Blood Anal...</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-600 hover:text-brand-purple cursor-pointer px-4 py-1">
              <History className="w-4 h-4" />
              <span className="truncate">Lumbar MRI Interpretation</span>
            </div>
          </div>
        </div>
      )}

      <div className="p-4 mt-auto border-t border-slate-200/60 space-y-1">
        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-white hover:text-brand-purple transition-colors font-semibold">
          <HelpCircle className="w-5 h-5" />
          <span className="text-sm">Help Center</span>
        </button>
        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-white hover:text-brand-purple transition-colors font-semibold">
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  )
}

export default function Sidebar() {
  return (
    <Suspense fallback={<div className="w-64 bg-sidebar-bg h-full" />}>
      <SidebarContent />
    </Suspense>
  )
}
