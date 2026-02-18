'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  ArrowLeft,
  FileText,
  CheckCircle,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { useCRM } from '@/lib/CRMContext';
import type { Lead, LeadStatus, CallScript } from '@/lib/types';

type ActivityType = 'call' | 'sms' | 'task';

interface CallWorkspaceProps {
  leadId?: string | null;
}

const STATUS_COLORS = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-yellow-100 text-yellow-700',
  FollowUp: 'bg-purple-100 text-purple-700',
  OfferMade: 'bg-orange-100 text-orange-700',
  UnderContract: 'bg-green-100 text-green-700',
  Dead: 'bg-gray-100 text-gray-500',
} as Record<LeadStatus, string>;

const MOTIVATION_COLORS: Record<string, string> = {
  Low: 'bg-gray-100 text-gray-600',
  Medium: 'bg-yellow-100 text-yellow-700',
  High: 'bg-red-100 text-red-700',
};

const QUICK_TEMPLATES: Record<string, string> = {
  voicemail: 'Left voicemail - no answer',
  interested: 'Spoke with owner - interested',
  not_interested: 'Spoke with owner - not interested',
  appointment: 'Appointment set for follow-up',
  text: 'Sent text follow-up',
};

const SCRIPT_TIPS: Record<string, string[]> = {
  cold: [
    'Listen more than you talk',
    'Focus on the seller\'s situation, not the deal',
    'Never pressure - create curiosity',
    'Always get permission before pitching',
  ],
  warm: [
    'Reference specific details from last call',
    'Check if their situation has changed',
    'Lead with empathy before business',
    'Have your offer range ready',
  ],
  follow_up: [
    'Start with appreciation for their time',
    'Present offer as helping them solve a problem',
    'Know your walk-away number',
    'Silence after presenting price is okay',
  ],
};

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function ScriptBody({ body }: { body: string }) {
  const paragraphs = body.split('\n\n');
  return (
    <div className="space-y-4">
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
                    className="font-bold bg-gray-100 rounded px-2 py-1 mb-2 text-gray-800"
                  >
                    {text}
                  </div>
                );
              }
              return (
                <p key={lIdx} className="text-gray-700 leading-relaxed">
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

export default function CallWorkspace({ leadId }: CallWorkspaceProps) {
  const {
    currentUser,
    leads,
    selectedLead,
    setSelectedLead,
    updateLeadStatus,
    addActivity,
    getLeadActivities,
    callScripts,
  } = useCRM();

  const [activeLead, setActiveLead] = useState<Lead | null>(null);
  const [leadSearch, setLeadSearch] = useState('');
  const [selectedScriptId, setSelectedScriptId] = useState<string | null>(null);
  const [logType, setLogType] = useState<ActivityType>('call');
  const [logSummary, setLogSummary] = useState('');
  const [logDetails, setLogDetails] = useState('');
  const [logStatus, setLogStatus] = useState<LeadStatus | ''>('');
  const [nextStep, setNextStep] = useState('');
  const [template, setTemplate] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  useEffect(() => {
    if (leadId && leads.length > 0) {
      const found = leads.find((l) => l.id === leadId);
      if (found) {
        setActiveLead(found);
        setSelectedLead(found);
      }
    } else if (selectedLead && !activeLead) {
      setActiveLead(selectedLead);
    }
  }, [leadId, leads, selectedLead]);

  const selectedScript: CallScript | undefined = callScripts.find(
    (s) => s.id === selectedScriptId
  );

  const activities = activeLead ? getLeadActivities(activeLead.id) : [];
  const lastActivity = activities[0] ?? null;

  const filteredLeads = leads.filter((l) => {
    const q = leadSearch.toLowerCase();
    return (
      l.name.toLowerCase().includes(q) ||
      l.phone.toLowerCase().includes(q) ||
      l.property_address.toLowerCase().includes(q)
    );
  });

  function handleSelectLead(lead: Lead) {
    setActiveLead(lead);
    setSelectedLead(lead);
  }

  function handleTemplateChange(value: string) {
    setTemplate(value);
    if (value && QUICK_TEMPLATES[value]) {
      setLogSummary(QUICK_TEMPLATES[value]);
    }
  }

  function handleLogAndUpdate() {
    if (!activeLead || !currentUser) return;

    const summaryWithNext =
      logSummary + (nextStep ? ` | Next: ${nextStep}` : '');

    addActivity({
      lead_id: activeLead.id,
      type: logType,
      summary: summaryWithNext,
      details: logDetails,
      created_by: currentUser.id,
      created_by_name: currentUser.name,
    });

    if (logStatus) {
      updateLeadStatus(activeLead.id, logStatus as LeadStatus);
      setActiveLead({ ...activeLead, lead_status: logStatus as LeadStatus });
    }

    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 2000);

    setLogType('call');
    setLogSummary('');
    setLogDetails('');
    setLogStatus('');
    setNextStep('');
    setTemplate('');
  }

  const scriptsByContext = {
    cold: callScripts.filter((s) => s.context === 'cold'),
    warm: callScripts.filter((s) => s.context === 'warm'),
    follow_up: callScripts.filter((s) => s.context === 'follow_up'),
  };

  const CONTEXT_LABELS: Record<string, string> = {
    cold: 'Cold Call',
    warm: 'Warm Call',
    follow_up: 'Follow-up',
  };

  if (!activeLead) {
    return (
      <div className="flex h-full">
        <div className="flex-1 flex flex-col items-center justify-start pt-12 px-6">
          <div className="w-full max-w-md">
            <div className="text-center mb-6">
              <Phone className="w-12 h-12 text-indigo-400 mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-gray-800">Select a Lead</h2>
              <p className="text-gray-500 mt-1">Choose a lead to open the call workspace</p>
            </div>
            <input
              type="text"
              placeholder="Search leads by name, phone, or address..."
              value={leadSearch}
              onChange={(e) => setLeadSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="border border-gray-200 rounded-lg overflow-hidden max-h-[60vh] overflow-y-auto bg-white">
              {filteredLeads.length === 0 ? (
                <div className="text-center text-gray-400 py-8">No leads found</div>
              ) : (
                filteredLeads.map((lead) => (
                  <button
                    key={lead.id}
                    onClick={() => handleSelectLead(lead)}
                    className="w-full text-left px-4 py-3 border-b border-gray-100 hover:bg-indigo-50 transition-colors last:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-800">{lead.name}</div>
                        <div className="text-sm text-gray-500">{lead.phone}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{lead.property_address}</div>
                      </div>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          STATUS_COLORS[lead.lead_status]
                        }`}
                      >
                        {lead.lead_status}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* LEFT PANEL */}
      <div className="w-80 min-w-[320px] bg-gray-50 border-r border-gray-200 flex flex-col p-4 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <Phone className="w-5 h-5 text-indigo-600" />
          <h2 className="font-bold text-gray-800 text-lg">Call Workspace</h2>
          <button
            onClick={() => {
              setActiveLead(null);
              setSelectedLead(null);
            }}
            className="ml-auto text-xs text-gray-400 hover:text-gray-600"
          >
            Change
          </button>
        </div>

        {/* Lead Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 shadow-sm">
          <div className="font-bold text-lg text-gray-900 mb-1">{activeLead.name}</div>
          <a
            href={`tel:${activeLead.phone}`}
            className="text-2xl text-blue-600 font-mono hover:underline block mb-2"
          >
            {activeLead.phone}
          </a>
          <div className="flex items-start gap-1 text-sm text-gray-600 mb-3">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
            <span>{activeLead.property_address}</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                STATUS_COLORS[activeLead.lead_status]
              }`}
            >
              {activeLead.lead_status}
            </span>
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                MOTIVATION_COLORS[activeLead.motivation_level] ?? 'bg-gray-100 text-gray-600'
              }`}
            >
              {activeLead.motivation_level} Motivation
            </span>
          </div>
        </div>

        {/* Last Activity */}
        {lastActivity && (
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-4 text-sm">
            <div className="font-medium text-blue-800 mb-0.5">Last Activity</div>
            <div className="text-blue-700 truncate">{lastActivity.summary}</div>
            <div className="text-blue-400 text-xs mt-0.5">
              {formatRelativeTime(lastActivity.created_at ?? '')}
            </div>
          </div>
        )}

        <hr className="border-gray-200 mb-4" />

        {/* Log Outcome Form */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-800 text-sm">Log Outcome</h3>

          {/* Activity Type */}
          <div>
            <label className="text-xs text-gray-500 font-medium mb-1 block">Activity Type</label>
            <select
              value={logType}
              onChange={(e) => setLogType(e.target.value as ActivityType)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="call">Call</option>
              <option value="sms">SMS</option>
              <option value="task">Task</option>
            </select>
          </div>

          {/* Template */}
          <div>
            <label className="text-xs text-gray-500 font-medium mb-1 block">Quick Template</label>
            <select
              value={template}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="">-- Select template --</option>
              <option value="voicemail">Left voicemail</option>
              <option value="interested">Spoke - interested</option>
              <option value="not_interested">Spoke - not interested</option>
              <option value="appointment">Appointment set</option>
              <option value="text">Sent text follow-up</option>
            </select>
          </div>

          {/* Summary */}
          <div>
            <label className="text-xs text-gray-500 font-medium mb-1 block">Summary</label>
            <input
              type="text"
              value={logSummary}
              onChange={(e) => setLogSummary(e.target.value)}
              placeholder="Brief outcome summary..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Next Step */}
          <div>
            <label className="text-xs text-gray-500 font-medium mb-1 block">Next Step</label>
            <select
              value={nextStep}
              onChange={(e) => setNextStep(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="">-- None --</option>
              <option value="Call back in 1 day">Call back in 1 day</option>
              <option value="Call back in 3 days">Call back in 3 days</option>
              <option value="Call back in 1 week">Call back in 1 week</option>
              <option value="Send offer">Send offer</option>
              <option value="No follow-up needed">No follow-up needed</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs text-gray-500 font-medium mb-1 block">Notes</label>
            <textarea
              value={logDetails}
              onChange={(e) => setLogDetails(e.target.value)}
              placeholder="Additional details..."
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          {/* Update Status */}
          <div>
            <label className="text-xs text-gray-500 font-medium mb-1 block">Update Status</label>
            <select
              value={logStatus}
              onChange={(e) => setLogStatus(e.target.value as LeadStatus | '')}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="">-- No change --</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="FollowUp">FollowUp</option>
              <option value="OfferMade">OfferMade</option>
              <option value="UnderContract">UnderContract</option>
              <option value="Dead">Dead</option>
            </select>
          </div>

          {/* Log Button */}
          <button
            onClick={handleLogAndUpdate}
            disabled={!logSummary.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors"
          >
            Log &amp; Update
          </button>

          {/* Success Message */}
          {successMessage && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-lg px-3 py-2 text-sm">
              <CheckCircle className="w-4 h-4" />
              Logged successfully!
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="mt-6 space-y-2">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">Quick Links</h3>
          <a
            href="https://app.propstream.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            PropStream
          </a>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(activeLead.property_address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800"
          >
            <MapPin className="w-3.5 h-3.5" />
            Google Maps
          </a>
          <Link
            href="/leads"
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Leads
          </Link>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 p-6 overflow-y-auto bg-white">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-gray-600" />
          <h2 className="font-bold text-gray-800 text-lg">Call Script</h2>
        </div>

        {/* Script Selector */}
        <div className="mb-6">
          <label className="text-sm font-medium text-gray-700 mb-2 block">Select Script</label>
          <div className="relative">
            <select
              value={selectedScriptId ?? ''}
              onChange={(e) => setSelectedScriptId(e.target.value || null)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white appearance-none pr-8"
            >
              <option value="">-- Choose a script --</option>
              {scriptsByContext.cold.length > 0 && (
                <optgroup label="Cold Call">
                  {scriptsByContext.cold.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {scriptsByContext.warm.length > 0 && (
                <optgroup label="Warm Call">
                  {scriptsByContext.warm.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {scriptsByContext.follow_up.length > 0 && (
                <optgroup label="Follow-up">
                  {scriptsByContext.follow_up.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-2.5 pointer-events-none" />
          </div>
        </div>

        {selectedScript ? (
          <div>
            {/* Script Header */}
            <div className="flex items-center gap-3 mb-4">
              <h3 className="font-bold text-gray-900 text-xl">{selectedScript.name}</h3>
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  selectedScript.context === 'cold'
                    ? 'bg-blue-100 text-blue-700'
                    : selectedScript.context === 'warm'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                }`}
              >
                {CONTEXT_LABELS[selectedScript.context] ?? selectedScript.context}
              </span>
            </div>

            {/* Script Body */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-6">
              <ScriptBody body={selectedScript.script_body} />
            </div>

            {/* Tips Section */}
            {SCRIPT_TIPS[selectedScript.context] && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="font-semibold text-amber-800 mb-3 text-sm">Pro Tips</h4>
                <ul className="space-y-2">
                  {SCRIPT_TIPS[selectedScript.context].map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
                      <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-800 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <FileText className="w-12 h-12 text-gray-300 mb-3" />
            <p className="text-gray-400 font-medium">No script selected</p>
            <p className="text-gray-300 text-sm mt-1">
              Choose a script from the dropdown above to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
