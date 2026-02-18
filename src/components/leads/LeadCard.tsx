'use client'

import { useState, useEffect, useRef } from 'react'
import { Phone, FileText, ChevronDown } from 'lucide-react'
import { useCRM } from '@/lib/CRMContext'
import type { Lead, LeadStatus, MotivationLevel } from '@/lib/types'

interface LeadCardProps {
  lead: Lead
  onClick: () => void
}

const STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'FollowUp',
  'OfferMade',
  'UnderContract',
  'Dead',
]

const STATUS_DISPLAY_NAMES = {
  New: 'New',
  Contacted: 'Contacted',
  FollowUp: 'Follow Up',
  OfferMade: 'Offer Made',
  UnderContract: 'Under Contract',
  Dead: 'Dead',
} as Record<LeadStatus, string>

const STATUS_COLORS = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-yellow-100 text-yellow-700',
  FollowUp: 'bg-purple-100 text-purple-700',
  OfferMade: 'bg-orange-100 text-orange-700',
  UnderContract: 'bg-green-100 text-green-700',
  Dead: 'bg-gray-100 text-gray-500',
} as Record<LeadStatus, string>

const STATUS_BORDER_COLORS: Record<LeadStatus, string> = {
  New: 'border-l-blue-400',
  Contacted: 'border-l-yellow-400',
  FollowUp: 'border-l-purple-400',
  Qualified: 'border-l-indigo-400',
  OfferMade: 'border-l-orange-400',
  UnderContract: 'border-l-green-400',
  InDisposition: 'border-l-teal-400',
  BuyerFound: 'border-l-emerald-400',
  ClosingScheduled: 'border-l-cyan-400',
  Closed: 'border-l-green-600',
  Dead: 'border-l-gray-300',
}

const MOTIVATION_COLORS: Record<MotivationLevel, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low: 'bg-gray-100 text-gray-500',
}

export default function LeadCard({ lead, onClick }: LeadCardProps) {
  const { updateLeadStatus, addActivity, currentUser, setSelectedLead } = useCRM()
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!showStatusDropdown) return

    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowStatusDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [showStatusDropdown])

  function handleStatusChange(e: React.MouseEvent, newStatus: LeadStatus) {
    e.stopPropagation()
    updateLeadStatus(lead.id, newStatus)
    setShowStatusDropdown(false)
  }

  function handleCallClick(e: React.MouseEvent) {
    e.stopPropagation()
    setSelectedLead(lead)
  }

  function handleNoteClick(e: React.MouseEvent) {
    e.stopPropagation()
    addActivity({
      lead_id: lead.id,
      type: 'note',
      summary: 'Quick note',
      details: '',
      created_by: currentUser.id,
      created_by_name: currentUser.name,
    })
    setSelectedLead(lead)
  }

  function handlePhoneClick(e: React.MouseEvent) {
    e.stopPropagation()
  }

  return (
    <div
      onClick={onClick}
      className={`bg-white border border-gray-100 border-l-4 ${STATUS_BORDER_COLORS[lead.lead_status]} rounded-xl p-4 cursor-pointer shadow-sm hover:shadow-md transition-shadow`}
    >
      {/* Lead Name */}
      <p className="font-semibold text-gray-900 text-sm mb-1 truncate">{lead.name}</p>

      {/* Phone */}
      <a
        href={`tel:${lead.phone}`}
        onClick={handlePhoneClick}
        className="text-sm text-indigo-600 hover:text-indigo-800 block mb-1"
      >
        {lead.phone}
      </a>

      {/* Address */}
      <p className="text-xs text-gray-500 truncate mb-3">{lead.property_address}</p>

      {/* Badges */}
      <div className="flex items-center gap-1.5 flex-wrap mb-3">
        <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-medium">
          {lead.source}
        </span>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            MOTIVATION_COLORS[lead.motivation_level]
          }`}
        >
          {lead.motivation_level}
        </span>
      </div>

      {/* Action Bar */}
      <div
        className="flex items-center justify-between gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Call + Note buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCallClick}
            className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors font-medium"
          >
            <Phone size={12} />
            Call
          </button>
          <button
            onClick={handleNoteClick}
            className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors font-medium"
          >
            <FileText size={12} />
            Note
          </button>
        </div>

        {/* Right: Status Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowStatusDropdown((prev) => !prev)
            }}
            className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${
              STATUS_COLORS[lead.lead_status]
            }`}
          >
            {STATUS_DISPLAY_NAMES[lead.lead_status]}
            <ChevronDown size={11} />
          </button>

          {showStatusDropdown && (
            <div className="absolute right-0 bottom-full mb-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1 min-w-[140px]">
              {STATUSES.map((status) => (
                <button
                  key={status}
                  onClick={(e) => handleStatusChange(e, status)}
                  className={`w-full text-left px-3 py-1.5 text-xs font-medium hover:bg-gray-50 transition-colors ${
                    lead.lead_status === status ? 'bg-gray-50' : ''
                  }`}
                >
                  <span className={`px-2 py-0.5 rounded-full ${STATUS_COLORS[status]}`}>
                    {STATUS_DISPLAY_NAMES[status]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
