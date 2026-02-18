'use client'

import { useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import { useCRM } from '@/lib/CRMContext'
import LeadCard from '@/components/leads/LeadCard'
import LeadDetail from '@/components/leads/LeadDetail'
import type { Lead, LeadStatus, LeadSource, MotivationLevel } from '@/lib/types'

const STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'FollowUp',
  'OfferMade',
  'UnderContract',
  'Dead',
]

const LEAD_SOURCES: LeadSource[] = [
  'PropStream',
  'Driving for Dollars',
  'Referral',
  'Direct Mail',
  'Cold Call',
  'Other',
]

const MOTIVATION_LEVELS: MotivationLevel[] = ['Low', 'Medium', 'High']

const STATUS_COLUMN_STYLES: Record<LeadStatus, { header: string; bg: string; badge: string }> = {
  New: {
    header: 'text-blue-700',
    bg: 'bg-blue-50',
    badge: 'bg-blue-100 text-blue-700',
  },
  Contacted: {
    header: 'text-yellow-700',
    bg: 'bg-yellow-50',
    badge: 'bg-yellow-100 text-yellow-700',
  },
  FollowUp: {
    header: 'text-purple-700',
    bg: 'bg-purple-50',
    badge: 'bg-purple-100 text-purple-700',
  },
  OfferMade: {
    header: 'text-orange-700',
    bg: 'bg-orange-50',
    badge: 'bg-orange-100 text-orange-700',
  },
  UnderContract: {
    header: 'text-green-700',
    bg: 'bg-green-50',
    badge: 'bg-green-100 text-green-700',
  },
  Dead: {
    header: 'text-gray-500',
    bg: 'bg-gray-50',
    badge: 'bg-gray-100 text-gray-500',
  },
}

const STATUS_DISPLAY_NAMES: Record<LeadStatus, string> = {
  New: 'New',
  Contacted: 'Contacted',
  FollowUp: 'Follow Up',
  OfferMade: 'Offer Made',
  UnderContract: 'Under Contract',
  Dead: 'Dead',
}

interface AddLeadForm {
  name: string
  phone: string
  email: string
  property_address: string
  source: LeadSource
  motivation_level: MotivationLevel
}

const DEFAULT_ADD_FORM: AddLeadForm = {
  name: '',
  phone: '',
  email: '',
  property_address: '',
  source: 'Other',
  motivation_level: 'Medium',
}

export default function LeadsPipeline() {
  const { leads, selectedLead, setSelectedLead, addLead, currentUser } = useCRM()

  const [searchTerm, setSearchTerm] = useState('')
  const [sourceFilter, setSourceFilter] = useState<LeadSource | 'all'>('all')
  const [motivationFilter, setMotivationFilter] = useState<MotivationLevel | 'all'>('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [addForm, setAddForm] = useState<AddLeadForm>(DEFAULT_ADD_FORM)

  const hasActiveFilters =
    searchTerm !== '' || sourceFilter !== 'all' || motivationFilter !== 'all'

  function clearFilters() {
    setSearchTerm('')
    setSourceFilter('all')
    setMotivationFilter('all')
  }

  const filteredLeads = leads.filter((lead) => {
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      const matchesSearch =
        lead.name.toLowerCase().includes(term) ||
        lead.phone.includes(term) ||
        lead.property_address.toLowerCase().includes(term) ||
        lead.email.toLowerCase().includes(term)
      if (!matchesSearch) return false
    }
    if (sourceFilter !== 'all' && lead.source !== sourceFilter) return false
    if (motivationFilter !== 'all' && lead.motivation_level !== motivationFilter) return false
    return true
  })

  function getLeadsByStatus(status: LeadStatus): Lead[] {
    return filteredLeads.filter((lead) => lead.lead_status === status)
  }

  function handleAddFormChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setAddForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleAddSubmit(e: React.FormEvent) {
    e.preventDefault()
    addLead({
      source: addForm.source,
      owner_id: currentUser.id,
      owner_name: currentUser.name,
      name: addForm.name,
      phone: addForm.phone,
      email: addForm.email,
      property_address: addForm.property_address,
      lead_status: 'New',
      motivation_level: addForm.motivation_level,
      notes: '',
    })
    setAddForm(DEFAULT_ADD_FORM)
    setShowAddModal(false)
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="flex-shrink-0 bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Leads Pipeline</h1>
            <span className="bg-gray-100 text-gray-600 text-sm font-medium px-2.5 py-0.5 rounded-full">
              {filteredLeads.length} lead{filteredLeads.length !== 1 ? 's' : ''}
            </span>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} />
            Add Lead
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-56"
            />
          </div>

          {/* Source Filter */}
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as LeadSource | 'all')}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
          >
            <option value="all">All Sources</option>
            {LEAD_SOURCES.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>

          {/* Motivation Filter */}
          <select
            value={motivationFilter}
            onChange={(e) => setMotivationFilter(e.target.value as MotivationLevel | 'all')}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
          >
            <option value="all">All Motivation</option>
            {MOTIVATION_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X size={14} />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-4 h-full px-6 py-4" style={{ minWidth: 'max-content' }}>
          {STATUSES.map((status) => {
            const columnLeads = getLeadsByStatus(status)
            const styles = STATUS_COLUMN_STYLES[status]

            return (
              <div
                key={status}
                className={`flex flex-col rounded-xl border border-gray-200 ${styles.bg} flex-shrink-0`}
                style={{ minWidth: '260px', width: '260px' }}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 flex-shrink-0">
                  <span className={`text-sm font-semibold ${styles.header}`}>
                    {STATUS_DISPLAY_NAMES[status]}
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${styles.badge}`}
                  >
                    {columnLeads.length}
                  </span>
                </div>

                {/* Lead Cards */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {columnLeads.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <p className="text-xs text-gray-400 font-medium">No leads</p>
                    </div>
                  ) : (
                    columnLeads.map((lead) => (
                      <LeadCard
                        key={lead.id}
                        lead={lead}
                        onClick={() => setSelectedLead(lead)}
                      />
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Lead Detail Slide-Over */}
      {selectedLead !== null && <LeadDetail />}

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Add New Lead</h2>
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setAddForm(DEFAULT_ADD_FORM)
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="px-6 py-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={addForm.name}
                    onChange={handleAddFormChange}
                    required
                    placeholder="John Smith"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={addForm.phone}
                    onChange={handleAddFormChange}
                    placeholder="(555) 555-5555"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={addForm.email}
                    onChange={handleAddFormChange}
                    placeholder="john@example.com"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Property Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="property_address"
                    value={addForm.property_address}
                    onChange={handleAddFormChange}
                    required
                    placeholder="123 Main St, City, State 00000"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                  <select
                    name="source"
                    value={addForm.source}
                    onChange={handleAddFormChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    {LEAD_SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Motivation Level
                  </label>
                  <select
                    name="motivation_level"
                    value={addForm.motivation_level}
                    onChange={handleAddFormChange}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    {MOTIVATION_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false)
                    setAddForm(DEFAULT_ADD_FORM)
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Add Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
