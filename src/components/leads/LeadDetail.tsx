'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  X,
  Phone,
  MessageSquare,
  FileText,
  CheckSquare,
  ExternalLink,
  MapPin,
  ChevronDown,
  Send,
  User,
} from 'lucide-react'
import { useCRM } from '@/lib/CRMContext'
import type { LeadStatus, MotivationLevel, ActivityType } from '@/lib/types'

type TabType = 'Details' | 'Activity' | 'Notes'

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

const MOTIVATION_COLORS: Record<MotivationLevel, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low: 'bg-gray-100 text-gray-500',
}

const ACTIVITY_TEMPLATES = [
  'Left voicemail - no answer',
  'Spoke with owner - interested',
  'Spoke with owner - not interested',
  'No answer',
  'Sent text',
]

const ACTIVITY_BORDER_COLORS = {
  call: 'border-l-blue-400',
  sms: 'border-l-green-400',
  note: 'border-l-yellow-400',
  task: 'border-l-purple-400',
} as Record<ActivityType, string>

const ACTIVITY_ICON_COLORS = {
  call: 'text-blue-500',
  sms: 'text-green-500',
  note: 'text-yellow-500',
  task: 'text-purple-500',
} as Record<ActivityType, string>

function ActivityIcon({ type }: { type: ActivityType }) {
  const color = ACTIVITY_ICON_COLORS[type]
  const size = 16
  if (type === 'call') return <Phone size={size} className={color} />
  if (type === 'sms') return <MessageSquare size={size} className={color} />
  if (type === 'note') return <FileText size={size} className={color} />
  return <CheckSquare size={size} className={color} />
}

function getInitials(name: string): string {
  const parts = name.trim().split(' ')
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

function formatTimestamp(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-teal-500',
]

function getUserAvatarColor(userId: string): string {
  let hash = 0
  for (let i = 0; i < userId.length; i++) {
    hash = userId.charCodeAt(i) + ((hash << 5) - hash)
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

export default function LeadDetail() {
  const {
    selectedLead,
    setSelectedLead,
    updateLeadStatus,
    updateLead,
    getLeadActivities,
    addActivity,
    currentUser,
  } = useCRM()

  const [activeTab, setActiveTab] = useState<TabType>('Details')
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)
  const [localNotes, setLocalNotes] = useState('')

  // Activity log form
  const [activityType, setActivityType] = useState<ActivityType>('call')
  const [activityTemplate, setActivityTemplate] = useState('')
  const [activitySummary, setActivitySummary] = useState('')
  const [activityDetails, setActivityDetails] = useState('')

  // Notes form
  const [newNoteText, setNewNoteText] = useState('')

  const statusDropdownRef = useRef<HTMLDivElement>(null)

  // Sync local notes when selectedLead changes
  useEffect(() => {
    if (selectedLead) {
      setLocalNotes(selectedLead.notes || '')
    }
  }, [selectedLead?.id])

  // Close status dropdown on outside click
  useEffect(() => {
    if (!showStatusDropdown) return
    function handleOutside(e: MouseEvent) {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(e.target as Node)) {
        setShowStatusDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [showStatusDropdown])

  if (!selectedLead) return null

  const activities = getLeadActivities(selectedLead.id)
  const notes = activities.filter((a) => a.type === 'note')

  function handleClose() {
    setSelectedLead(null)
  }

  function handleStatusChange(newStatus: LeadStatus) {
    updateLeadStatus(selectedLead!.id, newStatus)
    setShowStatusDropdown(false)
  }

  function handleNotesBlur() {
    if (!selectedLead) return
    updateLead({ ...selectedLead, notes: localNotes })
  }

  function handleTemplateSelect(e: React.ChangeEvent<HTMLSelectElement>) {
    const val = e.target.value
    setActivityTemplate(val)
    setActivitySummary(val)
  }

  function handleLogActivity(e: React.FormEvent) {
    e.preventDefault()
    if (!activitySummary.trim()) return
    addActivity({
      lead_id: selectedLead!.id,
      type: activityType,
      summary: activitySummary.trim(),
      details: activityDetails.trim(),
      created_by: currentUser.id,
      created_by_name: currentUser.name,
    })
    setActivitySummary('')
    setActivityDetails('')
    setActivityTemplate('')
  }

  function handleSendNote(e: React.FormEvent) {
    e.preventDefault()
    if (!newNoteText.trim()) return
    addActivity({
      lead_id: selectedLead!.id,
      type: 'note',
      summary: newNoteText.trim(),
      details: '',
      created_by: currentUser.id,
      created_by_name: currentUser.name,
    })
    setNewNoteText('')
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedLead.property_address
  )}`

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <div className="fixed right-0 top-0 h-screen w-[540px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 border-b border-gray-200 px-6 py-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-gray-900 truncate">{selectedLead.name}</h2>
              <p className="text-sm text-gray-500 truncate mt-0.5">
                {selectedLead.property_address}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors mt-0.5"
            >
              <X size={20} />
            </button>
          </div>

          {/* Status Selector */}
          <div className="flex items-center gap-3 mt-3">
            <div className="relative" ref={statusDropdownRef}>
              <button
                onClick={() => setShowStatusDropdown((p) => !p)}
                className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full font-medium ${
                  STATUS_COLORS[selectedLead.lead_status]
                }`}
              >
                {STATUS_DISPLAY_NAMES[selectedLead.lead_status]}
                <ChevronDown size={13} />
              </button>

              {showStatusDropdown && (
                <div className="absolute left-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1.5 min-w-[160px]">
                  {STATUSES.map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(status)}
                      className={`w-full text-left px-3 py-1.5 text-sm hover:bg-gray-50 transition-colors flex items-center gap-2 ${
                        selectedLead.lead_status === status ? 'bg-gray-50' : ''
                      }`}
                    >
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[status]}`}>
                        {STATUS_DISPLAY_NAMES[status]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                MOTIVATION_COLORS[selectedLead.motivation_level]
              }`}
            >
              {selectedLead.motivation_level} Motivation
            </span>
          </div>

          {/* Tab Bar */}
          <div className="flex mt-4 border-b border-gray-200">
            {(['Details', 'Activity', 'Notes'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  activeTab === tab
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
                {tab === 'Activity' && activities.length > 0 && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {activities.length}
                  </span>
                )}
                {tab === 'Notes' && notes.length > 0 && (
                  <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {notes.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto">
          {/* ─── DETAILS TAB ─── */}
          {activeTab === 'Details' && (
            <div className="px-6 py-5 space-y-6">
              {/* Contact Card */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Contact Info
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <User size={15} className="text-gray-400 flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-900">{selectedLead.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={15} className="text-gray-400 flex-shrink-0" />
                    <a
                      href={`tel:${selectedLead.phone}`}
                      className="text-base font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      {selectedLead.phone}
                    </a>
                  </div>
                  {selectedLead.email && (
                    <div className="flex items-center gap-2">
                      <MessageSquare size={15} className="text-gray-400 flex-shrink-0" />
                      <a
                        href={`mailto:${selectedLead.email}`}
                        className="text-sm text-indigo-600 hover:text-indigo-800"
                      >
                        {selectedLead.email}
                      </a>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <MapPin size={15} className="text-gray-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{selectedLead.property_address}</span>
                  </div>
                </div>
              </div>

              {/* Info Grid */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Lead Info
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border border-gray-100 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Source</p>
                    <p className="text-sm font-medium text-gray-900">{selectedLead.source}</p>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Motivation</p>
                    <span
                      className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium ${
                        MOTIVATION_COLORS[selectedLead.motivation_level]
                      }`}
                    >
                      {selectedLead.motivation_level}
                    </span>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Owner</p>
                    <p className="text-sm font-medium text-gray-900">
                      {selectedLead.owner_name || selectedLead.owner_id}
                    </p>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Date Added</p>
                    <p className="text-sm font-medium text-gray-900">
                      {formatDate(selectedLead.created_at)}
                    </p>
                  </div>
                </div>
              </div>

              {/* External Tools */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  External Tools
                </h3>
                <div className="flex gap-2">
                  <a
                    href="https://app.propstream.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
                  >
                    <ExternalLink size={14} />
                    PropStream
                  </a>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <MapPin size={14} />
                    Google Maps
                  </a>
                </div>
              </div>

              {/* Notes */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Notes
                </h3>
                <textarea
                  value={localNotes}
                  onChange={(e) => setLocalNotes(e.target.value)}
                  onBlur={handleNotesBlur}
                  placeholder="Add notes about this lead..."
                  rows={5}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
                <p className="text-xs text-gray-400 mt-1">Changes save automatically when you click away.</p>
              </div>
            </div>
          )}

          {/* ─── ACTIVITY TAB ─── */}
          {activeTab === 'Activity' && (
            <div className="flex flex-col h-full">
              {/* Activity List */}
              <div className="flex-1 px-6 py-5 space-y-3 overflow-y-auto">
                {activities.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <FileText size={32} className="text-gray-300 mb-3" />
                    <p className="text-sm font-medium text-gray-400">No activity yet</p>
                    <p className="text-xs text-gray-300 mt-1">Log a call, SMS, or note below</p>
                  </div>
                ) : (
                  activities.map((activity) => (
                    <div
                      key={activity.id}
                      className={`bg-white border border-gray-100 border-l-4 ${
                        ACTIVITY_BORDER_COLORS[activity.type]
                      } rounded-lg p-3`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="flex-shrink-0 mt-0.5">
                          <ActivityIcon type={activity.type} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{activity.summary}</p>
                          {activity.details && (
                            <p className="text-sm text-gray-600 mt-1">{activity.details}</p>
                          )}
                          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                            <span className="text-xs text-gray-400">
                              {formatTimestamp(activity.created_at)}
                            </span>
                            {activity.created_by_name && (
                              <span className="text-xs text-gray-400">
                                · {activity.created_by_name}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Log Activity Form */}
              <div className="flex-shrink-0 border-t border-gray-200 px-6 py-4 bg-gray-50">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Log Activity
                </h4>
                <form onSubmit={handleLogActivity} className="space-y-3">
                  <div className="flex gap-2">
                    {/* Type */}
                    <select
                      value={activityType}
                      onChange={(e) => setActivityType(e.target.value as ActivityType)}
                      className="flex-shrink-0 text-sm border border-gray-200 rounded-lg px-2 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    >
                      <option value="call">Call</option>
                      <option value="sms">SMS</option>
                      <option value="note">Note</option>
                      <option value="task">Task</option>
                    </select>

                    {/* Template */}
                    <select
                      value={activityTemplate}
                      onChange={handleTemplateSelect}
                      className="flex-1 text-sm border border-gray-200 rounded-lg px-2 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-gray-500"
                    >
                      <option value="">Quick template...</option>
                      {ACTIVITY_TEMPLATES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    value={activitySummary}
                    onChange={(e) => setActivitySummary(e.target.value)}
                    placeholder="Summary *"
                    required
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                  <textarea
                    value={activityDetails}
                    onChange={(e) => setActivityDetails(e.target.value)}
                    placeholder="Additional details (optional)"
                    rows={2}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
                  >
                    <Send size={14} />
                    Log Activity
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ─── NOTES TAB ─── */}
          {activeTab === 'Notes' && (
            <div className="flex flex-col h-full">
              {/* Team note banner */}
              <div className="flex-shrink-0 mx-6 mt-4 mb-2 bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-2">
                <p className="text-xs text-indigo-600 font-medium">
                  Internal notes visible to all team members
                </p>
              </div>

              {/* Notes List */}
              <div className="flex-1 px-6 py-3 space-y-3 overflow-y-auto">
                {notes.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <MessageSquare size={32} className="text-gray-300 mb-3" />
                    <p className="text-sm font-medium text-gray-400">No notes yet</p>
                    <p className="text-xs text-gray-300 mt-1">Share internal team notes below</p>
                  </div>
                ) : (
                  notes.map((note) => {
                    const authorName = note.created_by_name || note.created_by
                    const avatarColor = getUserAvatarColor(note.created_by)
                    return (
                      <div key={note.id} className="flex items-start gap-3">
                        {/* Avatar */}
                        <div
                          className={`flex-shrink-0 w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center text-white text-xs font-semibold`}
                        >
                          {getInitials(authorName)}
                        </div>

                        {/* Bubble */}
                        <div className="flex-1 min-w-0">
                          <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-2.5">
                            <p className="text-sm text-gray-800 whitespace-pre-wrap">
                              {note.summary}
                            </p>
                            {note.details && (
                              <p className="text-xs text-gray-500 mt-1">{note.details}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-1 px-1">
                            <span className="text-xs text-gray-400 font-medium">{authorName}</span>
                            <span className="text-xs text-gray-300">·</span>
                            <span className="text-xs text-gray-400">
                              {formatTimestamp(note.created_at)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>

              {/* New Note Form */}
              <div className="flex-shrink-0 border-t border-gray-200 px-6 py-4 bg-white">
                <form onSubmit={handleSendNote} className="flex items-end gap-2">
                  <div className="flex-1">
                    <textarea
                      value={newNoteText}
                      onChange={(e) => setNewNoteText(e.target.value)}
                      placeholder="Write an internal note..."
                      rows={2}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          if (newNoteText.trim()) {
                            handleSendNote(e as unknown as React.FormEvent)
                          }
                        }
                      }}
                      className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                    <p className="text-xs text-gray-400 mt-1">Press Enter to send, Shift+Enter for new line</p>
                  </div>
                  <button
                    type="submit"
                    disabled={!newNoteText.trim()}
                    className="flex-shrink-0 flex items-center justify-center w-10 h-10 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 text-white rounded-xl transition-colors mb-5"
                  >
                    <Send size={16} />
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-gray-200 px-6 py-4 bg-white">
          <Link
            href={`/workspace?leadId=${selectedLead.id}`}
            className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
          >
            <Phone size={16} />
            Open Call Workspace
          </Link>
        </div>
      </div>
    </>
  )
}
