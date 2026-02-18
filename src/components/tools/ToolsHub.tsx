'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ExternalLink,
  MapPin,
  FileText,
  Database,
  Truck,
  Home,
  DollarSign,
  X,
  BookOpen,
} from 'lucide-react';
import { useCRM } from '@/lib/CRMContext';
import type { Lead, CallScript } from '@/lib/types';

const COUNTIES = [
  { label: 'Harris County TX', url: 'https://hcad.org' },
  { label: 'Maricopa County AZ', url: 'https://mcassessor.maricopa.gov' },
  { label: 'Cook County IL', url: 'https://www.cookcountyassessor.com' },
  { label: 'Los Angeles CA', url: 'https://assessor.lacounty.gov' },
  { label: 'Dallas County TX', url: 'https://www.dallascad.org' },
];

function ScriptBodyDisplay({ body }: { body: string }) {
  const paragraphs = body.split('\n\n');
  return (
    <div className="space-y-3">
      {paragraphs.map((para, pIdx) => {
        const lines = para.split('\n');
        return (
          <div key={pIdx}>
            {lines.map((line, lIdx) => {
              if (line.startsWith('===')) {
                const text = line.replace(/^===\s*/, '').replace(/\s*===$/, '');
                return (
                  <div
                    key={lIdx}
                    className="font-bold bg-gray-100 rounded px-2 py-1 mb-2 text-gray-800 text-sm"
                  >
                    {text}
                  </div>
                );
              }
              return (
                <p key={lIdx} className="text-gray-700 text-sm leading-relaxed">
                  {line}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function ToolCard({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{description}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function ExternalButton({
  href,
  label,
  className = '',
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${className}`}
    >
      <ExternalLink className="w-3.5 h-3.5" />
      {label}
    </a>
  );
}

export default function ToolsHub() {
  const { leads, selectedLead, setSelectedLead, callScripts } = useCRM();

  const [searchQuery, setSearchQuery] = useState('');
  const [showScriptModal, setShowScriptModal] = useState(false);
  const [selectedCountyIdx, setSelectedCountyIdx] = useState(0);
  const [leadSearch, setLeadSearch] = useState('');
  const [showLeadSearch, setShowLeadSearch] = useState(false);
  const [expandedScriptId, setExpandedScriptId] = useState<string | null>(null);

  const activeAddress = selectedLead?.property_address;

  const filteredLeads = leads.filter((l: Lead) => {
    const q = leadSearch.toLowerCase();
    return (
      l.name.toLowerCase().includes(q) ||
      l.property_address.toLowerCase().includes(q) ||
      l.phone.toLowerCase().includes(q)
    );
  });

  const selectedCounty = COUNTIES[selectedCountyIdx];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Tools Hub</h1>
        <p className="text-gray-500 mt-1">Quick access to all your real estate tools</p>
      </div>

      {/* Active Lead Banner */}
      {selectedLead && (
        <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3 mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
            <span className="text-sm font-medium text-indigo-800">
              Active Lead: {selectedLead.name} &mdash; {selectedLead.property_address}
            </span>
          </div>
          <button
            onClick={() => setSelectedLead(null)}
            className="text-xs text-indigo-500 hover:text-indigo-700 font-medium flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      )}

      {/* Lead Selector */}
      {(!selectedLead || showLeadSearch) && (
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-800 text-sm">Set Active Lead</h2>
            {showLeadSearch && (
              <button
                onClick={() => setShowLeadSearch(false)}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                Close
              </button>
            )}
          </div>
          <input
            type="text"
            placeholder="Search leads by name, address, or phone..."
            value={leadSearch}
            onChange={(e) => setLeadSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-2"
          />
          {leadSearch && (
            <div className="border border-gray-200 rounded-lg overflow-hidden max-h-48 overflow-y-auto">
              {filteredLeads.length === 0 ? (
                <div className="text-center text-gray-400 py-4 text-sm">No leads found</div>
              ) : (
                filteredLeads.slice(0, 10).map((lead: Lead) => (
                  <button
                    key={lead.id}
                    onClick={() => {
                      setSelectedLead(lead);
                      setLeadSearch('');
                      setShowLeadSearch(false);
                    }}
                    className="w-full text-left px-3 py-2.5 hover:bg-indigo-50 border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <div className="font-medium text-sm text-gray-800">{lead.name}</div>
                    <div className="text-xs text-gray-500">{lead.property_address}</div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {selectedLead && !showLeadSearch && (
        <button
          onClick={() => setShowLeadSearch(true)}
          className="text-sm text-indigo-600 hover:text-indigo-800 mb-4 flex items-center gap-1"
        >
          <Search className="w-3.5 h-3.5" />
          Change active lead
        </button>
      )}

      {/* Tool Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {/* PropStream */}
        <ToolCard
          icon={<Database className="w-5 h-5 text-blue-600" />}
          title="PropStream"
          description="Property data, motivated seller search, skip tracing"
        >
          <ExternalButton
            href="https://app.propstream.com"
            label="Open PropStream"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          />
          {activeAddress && (
            <div className="relative group">
              <ExternalButton
                href="https://app.propstream.com"
                label="Search This Address"
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200"
              />
              <div className="absolute bottom-full left-0 right-0 mb-1 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none truncate">
                {activeAddress}
              </div>
            </div>
          )}
        </ToolCard>

        {/* Google Maps */}
        <ToolCard
          icon={<MapPin className="w-5 h-5 text-red-500" />}
          title="Google Maps"
          description="Street view, satellite imagery, neighborhood analysis"
        >
          <ExternalButton
            href={
              activeAddress
                ? `https://maps.google.com/?q=${encodeURIComponent(activeAddress)}`
                : 'https://maps.google.com'
            }
            label={activeAddress ? 'View Property on Maps' : 'Open Maps'}
            className="bg-red-600 hover:bg-red-700 text-white"
          />
        </ToolCard>

        {/* County Assessor */}
        <ToolCard
          icon={<Home className="w-5 h-5 text-green-600" />}
          title="County Assessor"
          description="Property tax records, ownership history, assessed value"
        >
          <select
            value={selectedCountyIdx}
            onChange={(e) => setSelectedCountyIdx(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
          >
            {COUNTIES.map((c, i) => (
              <option key={c.label} value={i}>
                {c.label}
              </option>
            ))}
          </select>
          <ExternalButton
            href={selectedCounty.url}
            label="Open Selected"
            className="bg-green-600 hover:bg-green-700 text-white"
          />
        </ToolCard>

        {/* Batch Skip Tracing */}
        <ToolCard
          icon={<Search className="w-5 h-5 text-purple-600" />}
          title="Batch Skip Tracing"
          description="Find owner contact info, phone numbers, emails"
        >
          <ExternalButton
            href="https://batchskiptracing.com"
            label="Open BatchSkipTracing"
            className="bg-purple-600 hover:bg-purple-700 text-white"
          />
        </ToolCard>

        {/* DealMachine */}
        <ToolCard
          icon={<Truck className="w-5 h-5 text-yellow-600" />}
          title="DealMachine"
          description="Driving for dollars, direct mail campaigns, list building"
        >
          <ExternalButton
            href="https://dealmachine.com"
            label="Open DealMachine"
            className="bg-yellow-500 hover:bg-yellow-600 text-white"
          />
        </ToolCard>

        {/* Zillow */}
        <ToolCard
          icon={<Home className="w-5 h-5 text-blue-500" />}
          title="Zillow"
          description="Property estimates, market data, comparable sales"
        >
          <ExternalButton
            href={
              activeAddress
                ? `https://www.zillow.com/homes/${encodeURIComponent(activeAddress)}`
                : 'https://zillow.com'
            }
            label={activeAddress ? 'View on Zillow' : 'Open Zillow'}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          />
        </ToolCard>

        {/* Redfin */}
        <ToolCard
          icon={<DollarSign className="w-5 h-5 text-red-600" />}
          title="Redfin"
          description="Comparable sales, market trends, price analysis"
        >
          <ExternalButton
            href="https://redfin.com"
            label="Open Redfin"
            className="bg-red-600 hover:bg-red-700 text-white"
          />
        </ToolCard>

        {/* Call Scripts */}
        <ToolCard
          icon={<BookOpen className="w-5 h-5 text-indigo-600" />}
          title="Call Script Library"
          description="View, search, and manage all call scripts"
        >
          <button
            onClick={() => setShowScriptModal(true)}
            className="flex items-center justify-center gap-2 text-sm font-medium px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            View Scripts
          </button>
        </ToolCard>
      </div>

      {/* Scripts Modal */}
      {showScriptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 sticky top-0 bg-white z-10">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <h2 className="font-bold text-gray-900 text-lg">Call Script Library</h2>
                <span className="text-sm text-gray-400">({callScripts.length} scripts)</span>
              </div>
              <button
                onClick={() => setShowScriptModal(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Script List */}
            <div className="p-6 space-y-4">
              {callScripts.length === 0 ? (
                <div className="text-center text-gray-400 py-12">
                  <FileText className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                  <p>No scripts available</p>
                </div>
              ) : (
                callScripts.map((script: CallScript) => {
                  const isExpanded = expandedScriptId === script.id;
                  const contextColors: Record<string, string> = {
                    cold: 'bg-blue-100 text-blue-700',
                    warm: 'bg-yellow-100 text-yellow-700',
                    follow_up: 'bg-green-100 text-green-700',
                  };
                  const contextLabels: Record<string, string> = {
                    cold: 'Cold',
                    warm: 'Warm',
                    follow_up: 'Follow-up',
                  };
                  return (
                    <div
                      key={script.id}
                      className="border border-gray-200 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() =>
                          setExpandedScriptId(isExpanded ? null : script.id)
                        }
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-gray-800">{script.name}</span>
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              contextColors[script.context] ?? 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {contextLabels[script.context] ?? script.context}
                          </span>
                        </div>
                        <span className="text-sm text-gray-400">
                          {isExpanded ? 'Collapse' : 'Expand'}
                        </span>
                      </button>
                      {isExpanded && (
                        <div className="px-4 pb-4 border-t border-gray-100 bg-gray-50">
                          <div className="pt-3">
                            <ScriptBodyDisplay body={script.script_body} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
