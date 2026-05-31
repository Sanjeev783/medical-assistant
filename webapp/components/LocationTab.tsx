"use client"

import { useState } from 'react'
import { MapPin, Navigation, Map, Loader2, Hospital } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia", "India", 
  "Germany", "France", "Japan", "South Korea", "Brazil", "Mexico", 
  "South Africa", "Nigeria", "Singapore", "Malaysia", "China", "Italy", "Spain"
]

export default function LocationTab() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<string>('')
  const [status, setStatus] = useState<string>('')
  const [recommendations, setRecommendations] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const getLocation = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not supported by your browser')
      return
    }
    setStatus('Locating...')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setStatus('')
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })
      },
      (error) => {
        console.error('Geolocation error:', error)
        setStatus('Unable to retrieve your location. Please ensure location services are enabled.')
      }
    )
  }

  const findHospitals = async () => {
    if (!location && !selectedCountry) return

    setLoading(true)
    setRecommendations('')
    setStatus('')
    try {
      const response = await fetch('/api/find-hospitals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...location, country: selectedCountry })
      })
      const data = await response.json()
      if (data.recommendations) {
        setRecommendations(data.recommendations)
      } else {
        setStatus(data.error || 'Failed to get recommendations')
      }
    } catch (err) {
      console.error(err)
      setStatus('Error connecting to the server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
          <div className="p-3 bg-brand-purple/10 rounded-xl text-brand-purple">
            <Hospital className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Nearby Medical Facilities</h2>
            <p className="text-slate-500 mt-1">Find top-rated hospitals near you and get transit directions.</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={getLocation}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium whitespace-nowrap"
              >
                <MapPin className="w-5 h-5" />
                {location ? 'Update Coordinates' : 'Get GPS Coordinates'}
              </button>
              
              <div className="text-slate-400 font-bold text-sm px-2">OR / AND</div>
              
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full sm:w-64 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg border-none focus:ring-2 focus:ring-brand-purple outline-none font-medium appearance-none cursor-pointer"
              >
                <option value="">Select your Country...</option>
                {COUNTRIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            
            {status && <p className="text-sm text-amber-600 font-medium">{status}</p>}

            {(location || selectedCountry) && (
              <div className="p-4 bg-brand-purple/5 border border-brand-purple/20 rounded-xl space-y-4">
                <p className="text-sm text-slate-600">
                  {location && (
                    <span>
                      <strong>Latitude:</strong> {location.lat.toFixed(4)}, <strong>Longitude:</strong> {location.lng.toFixed(4)}
                    </span>
                  )}
                  {location && selectedCountry && <span className="mx-3 text-slate-300">|</span>}
                  {selectedCountry && (
                    <span>
                      <strong>Country:</strong> {selectedCountry}
                    </span>
                  )}
                </p>

                <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden border border-slate-200 shadow-inner">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight={0} 
                    marginWidth={0} 
                    src={`https://maps.google.com/maps?q=${location ? `${location.lat},${location.lng}` : encodeURIComponent(selectedCountry)}&z=${location ? 15 : 5}&output=embed`}
                  ></iframe>
                </div>

                <button
                  onClick={findHospitals}
                  disabled={loading}
                  className="w-full sm:w-auto px-6 py-3 bg-brand-purple text-white rounded-xl hover:bg-brand-purple-dark transition-colors font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Navigation className="w-5 h-5" />
                      Find Nearby Hospitals
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {recommendations && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 prose prose-slate max-w-none prose-h2:text-xl prose-h2:text-brand-purple prose-a:text-brand-purple">
            <ReactMarkdown>{recommendations}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  )
}
