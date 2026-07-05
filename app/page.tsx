"use client"
import { useSearchParams } from 'next/navigation'
import ChatAssistant from '@/components/ChatAssistant'
import ReportAnalyzer from '@/components/ReportAnalyzer'
import ImageAnalyzer from '@/components/ImageAnalyzer'
import Dashboard from '@/components/Dashboard'
import HistoryTab from '@/components/HistoryTab'
import SettingsTab from '@/components/SettingsTab'
import LocationTab from '@/components/LocationTab'
import BookingTab from '@/components/BookingTab'
import { Suspense } from 'react'

function HomeContent() {
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab') || 'dashboard'

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {tab === 'dashboard' && <Dashboard />}
      {tab === 'chat' && <ChatAssistant />}
      {tab === 'report' && <ReportAnalyzer />}
      {tab === 'image' && <ImageAnalyzer />}
      {tab === 'history' && <HistoryTab />}
      {tab === 'settings' && <SettingsTab />}
      {tab === 'location' && <LocationTab />}
      {tab === 'booking' && <BookingTab />}
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  )
}
