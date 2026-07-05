"use client"
import { useState } from 'react'
import { Search, MapPin, Building2, Star, Phone, Calendar, Stethoscope, ChevronRight, X } from 'lucide-react'

// Mock Data
const hospitals = [
  { id: 1, name: 'Mount Elizabeth Hospital', location: 'Orchard, Singapore' },
  { id: 2, name: 'Gleneagles Hospital', location: 'Napier Road, Singapore' },
  { id: 3, name: 'Raffles Hospital', location: 'North Bridge Road, Singapore' },
]

const specialties = ['Cardiology', 'Neurology', 'Oncology', 'Orthopedics', 'Pediatrics', 'General Surgery']

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Jenkins',
    specialty: 'Cardiology',
    hospital: 'Mount Elizabeth Hospital',
    rating: 4.9,
    reviews: 128,
    image: 'SJ',
    available: 'Tomorrow, 10:00 AM',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Neurology',
    hospital: 'Gleneagles Hospital',
    rating: 4.8,
    reviews: 94,
    image: 'MC',
    available: 'Today, 3:30 PM',
    color: 'bg-brand-purple-light text-brand-purple'
  },
  {
    id: 3,
    name: 'Dr. Emily Wong',
    specialty: 'Oncology',
    hospital: 'Raffles Hospital',
    rating: 5.0,
    reviews: 215,
    image: 'EW',
    available: 'Next Monday, 9:00 AM',
    color: 'bg-rose-100 text-rose-700'
  },
  {
    id: 4,
    name: 'Dr. James Anderson',
    specialty: 'Orthopedics',
    hospital: 'Mount Elizabeth Hospital',
    rating: 4.7,
    reviews: 86,
    image: 'JA',
    available: 'Tomorrow, 1:00 PM',
    color: 'bg-emerald-100 text-emerald-700'
  },
  {
    id: 5,
    name: 'Dr. Olivia Lee',
    specialty: 'Pediatrics',
    hospital: 'Raffles Hospital',
    rating: 4.9,
    reviews: 154,
    image: 'OL',
    available: 'Wednesday, 2:00 PM',
    color: 'bg-amber-100 text-amber-700'
  },
  {
    id: 6,
    name: 'Dr. William Tan',
    specialty: 'General Surgery',
    hospital: 'Gleneagles Hospital',
    rating: 4.6,
    reviews: 72,
    image: 'WT',
    available: 'Tomorrow, 9:30 AM',
    color: 'bg-cyan-100 text-cyan-700'
  }
]

export default function BookingTab() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')
  const [selectedHospital, setSelectedHospital] = useState('All')
  const [bookingModal, setBookingModal] = useState<{ isOpen: boolean, doctorId: number | null }>({ isOpen: false, doctorId: null })

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) || doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) || doctor.hospital.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty
    const matchesHospital = selectedHospital === 'All' || doctor.hospital === selectedHospital
    return matchesSearch && matchesSpecialty && matchesHospital
  })

  const selectedDoctorInfo = doctors.find(d => d.id === bookingModal.doctorId)

  return (
    <div className="flex-1 flex flex-col bg-sidebar-bg/30 relative h-full">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 shrink-0">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-brand-purple" />
          Book a Specialist
        </h2>
        <div className="flex-1 max-w-xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by doctor name, specialty, or hospital..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-brand-purple outline-none"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Filters */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex gap-6">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Specialty</label>
              <select 
                value={selectedSpecialty} 
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 outline-none focus:border-brand-purple"
              >
                <option value="All">All Specialties</option>
                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Hospital</label>
              <select 
                value={selectedHospital} 
                onChange={(e) => setSelectedHospital(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 outline-none focus:border-brand-purple"
              >
                <option value="All">All Hospitals</option>
                {hospitals.map(h => <option key={h.id} value={h.name}>{h.name}</option>)}
              </select>
            </div>
          </div>

          {/* Doctor List */}
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-4">Available Doctors</h3>
            <div className="grid grid-cols-2 gap-6">
              {filteredDoctors.map(doctor => (
                <div key={doctor.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group flex flex-col">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl shrink-0 ${doctor.color}`}>
                      {doctor.image}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-slate-800 group-hover:text-brand-purple transition-colors">{doctor.name}</h4>
                      <p className="text-sm font-medium text-brand-purple">{doctor.specialty}</p>
                      <div className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                        <Building2 className="w-4 h-4" />
                        {doctor.hospital}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-[#FDF8E8] text-warn-yellow px-2 py-1 rounded-md text-sm font-bold shrink-0">
                      <Star className="w-4 h-4 fill-current" />
                      {doctor.rating}
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-medium text-safe-green">
                      <Calendar className="w-4 h-4" />
                      Next available: {doctor.available}
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-100 transition-colors tooltip" title="Call Clinic">
                        <Phone className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setBookingModal({ isOpen: true, doctorId: doctor.id })}
                        className="bg-brand-purple hover:bg-brand-purple-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 shadow-sm shadow-brand-purple/20"
                      >
                        Book Now
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredDoctors.length === 0 && (
                <div className="col-span-2 bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-100">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Stethoscope className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-800 mb-2">No doctors found</h4>
                  <p className="text-slate-500">Try adjusting your search criteria or filters.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Booking Modal Overlay */}
      {bookingModal.isOpen && selectedDoctorInfo && (
        <div className="absolute inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setBookingModal({ isOpen: false, doctorId: null })}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Confirm Appointment</h3>
            <p className="text-slate-500 mb-6 text-sm">You are about to book an appointment with {selectedDoctorInfo.name}.</p>
            
            <div className="bg-slate-50 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${selectedDoctorInfo.color}`}>
                  {selectedDoctorInfo.image}
                </div>
                <div>
                  <div className="font-bold text-slate-800">{selectedDoctorInfo.name}</div>
                  <div className="text-xs text-brand-purple font-medium">{selectedDoctorInfo.specialty}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 pt-2 border-t border-slate-200">
                <Building2 className="w-4 h-4 text-slate-400" />
                {selectedDoctorInfo.hospital}
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-safe-green pt-2 border-t border-slate-200">
                <Calendar className="w-4 h-4" />
                {selectedDoctorInfo.available}
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Reason for visit</label>
                <textarea 
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm outline-none focus:border-brand-purple resize-none h-24"
                  placeholder="Briefly describe your symptoms or reason for consultation..."
                ></textarea>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setBookingModal({ isOpen: false, doctorId: null })}
                className="flex-1 border border-slate-200 text-slate-600 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  alert(`Appointment request sent to ${selectedDoctorInfo.name}!`)
                  setBookingModal({ isOpen: false, doctorId: null })
                }}
                className="flex-1 bg-brand-purple text-white font-semibold py-3 rounded-xl hover:bg-brand-purple-dark transition-colors shadow-md shadow-brand-purple/20"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
