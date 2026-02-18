'use client';

import { useState, useMemo } from 'react';
import { Star, TrendingUp, MessageSquare, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useCRM } from '@/lib/CRMContext';
import type { FeedbackArea, FeedbackStatus } from '@/lib/types';

const ALL_AREAS: FeedbackArea[] = ['Leads', 'Call Script', 'Tools', 'Messaging', 'Other'];
const ALL_STATUSES: FeedbackStatus[] = ['Open', 'In Progress', 'Done'];

const AREA_BADGE_COLORS: Record<FeedbackArea, string> = {
  Leads: 'bg-blue-100 text-blue-700',
  'Call Script': 'bg-purple-100 text-purple-700',
  Tools: 'bg-green-100 text-green-700',
  Messaging: 'bg-yellow-100 text-yellow-700',
  Other: 'bg-gray-100 text-gray-600',
};

const STATUS_BADGE_COLORS: Record<FeedbackStatus, string> = {
  Open: 'bg-yellow-100 text-yellow-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  Done: 'bg-green-100 text-green-700',
};

function StarDisplay({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'xs' }) {
  const cls = size === 'xs' ? 'w-3 h-3' : 'w-4 h-4';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${cls} ${
            n <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

function SummaryCard({
  label,
  value,
  icon,
  colorClass,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  colorClass: string;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${colorClass}`}>{icon}</div>
      <div>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export default function FeedbackDashboard() {
  const { feedback, updateFeedback } = useCRM();

  const [areaFilter, setAreaFilter] = useState<FeedbackArea | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<FeedbackStatus | 'all'>('all');
  const [dateFilter, setDateFilter] = useState<'week' | 'month' | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  const now = Date.now();
  const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000;

  const filteredFeedback = useMemo(() => {
    return feedback.filter((f) => {
      if (areaFilter !== 'all' && f.area !== areaFilter) return false;
      if (statusFilter !== 'all' && f.status !== statusFilter) return false;
      if (dateFilter !== 'all') {
        const createdAt = new Date(f.created_at ?? '').getTime();
        const cutoff = dateFilter === 'week' ? now - ONE_WEEK_MS : now - ONE_MONTH_MS;
        if (createdAt < cutoff) return false;
      }
      return true;
    });
  }, [feedback, areaFilter, statusFilter, dateFilter]);

  const avgRating = useMemo(() => {
    if (feedback.length === 0) return 0;
    const sum = feedback.reduce((acc, f) => acc + f.rating, 0);
    return sum / feedback.length;
  }, [feedback]);

  const openCount = useMemo(
    () => feedback.filter((f) => f.status === 'Open').length,
    [feedback]
  );

  const thisWeekCount = useMemo(
    () =>
      feedback.filter((f) => {
        const createdAt = new Date(f.created_at ?? '').getTime();
        return createdAt >= now - ONE_WEEK_MS;
      }).length,
    [feedback]
  );

  const ratingsByArea = useMemo((): { area: FeedbackArea; avg: number; count: number }[] => {
    return ALL_AREAS.map((area) => {
      const areaItems = feedback.filter((f) => f.area === area);
      const count = areaItems.length;
      const avg = count === 0 ? 0 : areaItems.reduce((s, f) => s + f.rating, 0) / count;
      return { area, avg, count };
    });
  }, [feedback]);

  function handleSaveNote(id: string) {
    updateFeedback(id, { internal_note: noteText });
    setEditingNoteId(null);
    setNoteText('');
  }

  function handleExpandRow(id: string, currentNote?: string) {
    if (expandedId === id) {
      setExpandedId(null);
      setEditingNoteId(null);
      setNoteText('');
    } else {
      setExpandedId(id);
      setEditingNoteId(id);
      setNoteText(currentNote ?? '');
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Feedback Dashboard</h1>
        <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2.5 py-1 rounded-full">
          Manager Only
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <SummaryCard
          label="Total Feedback"
          value={feedback.length}
          icon={<MessageSquare className="w-5 h-5 text-purple-600" />}
          colorClass="bg-purple-50"
        />
        <SummaryCard
          label="Avg Rating"
          value={`${avgRating.toFixed(1)} / 5`}
          icon={<Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />}
          colorClass="bg-yellow-50"
        />
        <SummaryCard
          label="Open Items"
          value={openCount}
          icon={<Clock className="w-5 h-5 text-red-500" />}
          colorClass="bg-red-50"
        />
        <SummaryCard
          label="This Week"
          value={thisWeekCount}
          icon={<TrendingUp className="w-5 h-5 text-blue-500" />}
          colorClass="bg-blue-50"
        />
      </div>

      {/* Bar Chart */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="font-semibold text-gray-800 mb-4">Average Rating by Area</h2>
        <div className="space-y-3">
          {ratingsByArea.map(({ area, avg, count }) => (
            <div key={area} className="flex items-center gap-3">
              <div className="w-28 text-sm text-gray-600 font-medium flex-shrink-0">{area}</div>
              <div className="flex-1 bg-gray-200 rounded-full h-4 relative overflow-hidden">
                {count > 0 ? (
                  <div
                    className="bg-indigo-500 h-4 rounded-full transition-all duration-500"
                    style={{ width: `${(avg / 5) * 100}%` }}
                  />
                ) : (
                  <div className="bg-gray-300 h-4 rounded-full w-full opacity-50" />
                )}
              </div>
              {count > 0 ? (
                <div className="flex items-center gap-1.5 flex-shrink-0 w-32">
                  <span className="text-sm font-semibold text-gray-800">{avg.toFixed(1)}</span>
                  <span className="text-xs text-gray-400">({count} responses)</span>
                </div>
              ) : (
                <span className="text-xs text-gray-400 w-32">No data</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <select
          value={areaFilter}
          onChange={(e) => setAreaFilter(e.target.value as FeedbackArea | 'all')}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          <option value="all">All Areas</option>
          {ALL_AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as FeedbackStatus | 'all')}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          <option value="all">All Statuses</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value as 'week' | 'month' | 'all')}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          <option value="all">All Time</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
        <span className="text-sm text-gray-400 ml-auto">
          {filteredFeedback.length} result{filteredFeedback.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Feedback Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                  Date
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                  User
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                  Area
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                  Rating
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                  Comment
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedback.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-gray-400 py-12">
                    <MessageSquare className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                    No feedback matches your filters
                  </td>
                </tr>
              ) : (
                filteredFeedback.map((item) => {
                  const isExpanded = expandedId === item.id;
                  const truncated =
                    item.comment.length > 60
                      ? item.comment.slice(0, 60) + '...'
                      : item.comment;

                  return (
                    <>
                      <tr
                        key={item.id}
                        className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                          isExpanded ? 'bg-indigo-50' : ''
                        }`}
                      >
                        {/* Date */}
                        <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                          {formatDate(item.created_at ?? '')}
                        </td>
                        {/* User */}
                        <td className="px-4 py-3 text-sm font-medium text-gray-800 whitespace-nowrap">
                          {item.user_name ?? item.user_id}
                        </td>
                        {/* Area */}
                        <td className="px-4 py-3">
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${
                              AREA_BADGE_COLORS[item.area] ?? 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {item.area}
                          </span>
                        </td>
                        {/* Rating */}
                        <td className="px-4 py-3">
                          <StarDisplay rating={item.rating} size="xs" />
                        </td>
                        {/* Comment */}
                        <td className="px-4 py-3 text-sm text-gray-600 max-w-[200px]">
                          {isExpanded ? item.comment : truncated}
                        </td>
                        {/* Status */}
                        <td className="px-4 py-3">
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${
                              STATUS_BADGE_COLORS[item.status] ?? 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        {/* Actions */}
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                updateFeedback(item.id, {
                                  status: e.target.value as FeedbackStatus,
                                })
                              }
                              className="border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                            >
                              {ALL_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                            <button
                              onClick={() => handleExpandRow(item.id, item.internal_note)}
                              className="p-1 rounded hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
                              title={isExpanded ? 'Collapse' : 'Expand'}
                            >
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr key={`${item.id}-expanded`} className="bg-indigo-50 border-b border-gray-200">
                          <td colSpan={7} className="px-4 py-4">
                            <div className="max-w-2xl space-y-3">
                              {/* Full Comment */}
                              <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                  Full Comment
                                </div>
                                <p className="text-sm text-gray-700 bg-white border border-gray-200 rounded-lg p-3">
                                  {item.comment}
                                </p>
                              </div>
                              {/* Internal Note */}
                              <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                  Internal Note
                                </div>
                                {editingNoteId === item.id ? (
                                  <div className="space-y-2">
                                    <textarea
                                      value={noteText}
                                      onChange={(e) => setNoteText(e.target.value)}
                                      placeholder="Add an internal note visible only to managers..."
                                      rows={3}
                                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                                    />
                                    <div className="flex items-center gap-2">
                                      <button
                                        onClick={() => handleSaveNote(item.id)}
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors"
                                      >
                                        Save Note
                                      </button>
                                      <button
                                        onClick={() => {
                                          setEditingNoteId(null);
                                          setNoteText('');
                                        }}
                                        className="text-sm text-gray-500 hover:text-gray-700 px-4 py-1.5"
                                      >
                                        Cancel
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <div
                                    onClick={() => {
                                      setEditingNoteId(item.id);
                                      setNoteText(item.internal_note ?? '');
                                    }}
                                    className="text-sm text-gray-600 bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-indigo-400 transition-colors min-h-[2.5rem]"
                                  >
                                    {item.internal_note ? (
                                      item.internal_note
                                    ) : (
                                      <span className="text-gray-400 italic">
                                        Click to add an internal note...
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-gray-400">Export to CSV &mdash; coming soon</p>
        </div>
      </div>
    </div>
  );
}
