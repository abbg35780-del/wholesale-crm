'use client';

import { useState } from 'react';
import {
  Star,
  LayoutGrid,
  Phone,
  Wrench,
  MessageSquare,
  HelpCircle,
  CheckCircle,
} from 'lucide-react';
import { useCRM } from '@/lib/CRMContext';
import type { FeedbackArea } from '@/lib/types';

interface AreaOption {
  value: FeedbackArea;
  label: string;
  icon: React.ReactNode;
  placeholder: string;
}

const AREA_OPTIONS: AreaOption[] = [
  {
    value: 'Leads',
    label: 'Leads',
    icon: <LayoutGrid className="w-5 h-5" />,
    placeholder: 'e.g., Pipeline is hard to navigate, need better filtering',
  },
  {
    value: 'Call Script',
    label: 'Call Script',
    icon: <Phone className="w-5 h-5" />,
    placeholder: 'e.g., The cold call script needs better objection handlers',
  },
  {
    value: 'Tools',
    label: 'Tools',
    icon: <Wrench className="w-5 h-5" />,
    placeholder: 'e.g., The PropStream link should pre-fill the address',
  },
  {
    value: 'Messaging',
    label: 'Messaging',
    icon: <MessageSquare className="w-5 h-5" />,
    placeholder: 'e.g., Team notes are hard to find for a specific lead',
  },
  {
    value: 'Other',
    label: 'Other',
    icon: <HelpCircle className="w-5 h-5" />,
    placeholder: 'e.g., Suggest a new feature or general improvement',
  },
];

function StarRating({
  rating,
  onRate,
}: {
  rating: number;
  onRate: (n: number) => void;
}) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onRate(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          className="focus:outline-none transition-transform hover:scale-110"
        >
          <Star
            className={`w-7 h-7 ${
              n <= (hovered || rating)
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300'
            }`}
          />
        </button>
      ))}
      {rating > 0 && (
        <span className="text-sm text-gray-500 ml-2 font-medium">{rating}/5</span>
      )}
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

export default function FeedbackForm() {
  const { currentUser, addFeedback, feedback } = useCRM();

  const [area, setArea] = useState<FeedbackArea | ''>('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedAreaOption = AREA_OPTIONS.find((a) => a.value === area);
  const placeholder = selectedAreaOption?.placeholder ?? 'Share your thoughts...';

  const canSubmit = area !== '' && rating > 0 && comment.trim().length > 0;

  function handleSubmit() {
    if (!canSubmit || !currentUser) return;

    addFeedback({
      area: area as FeedbackArea,
      rating,
      comment,
      user_id: currentUser.id,
      status: 'Open',
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setArea('');
      setRating(0);
      setComment('');
    }, 2000);
  }

  const recentSubmissions = feedback
    .filter((f) => f.user_id === currentUser?.id)
    .slice(0, 3);

  const AREA_BADGE_COLORS: Record<FeedbackArea, string> = {
    Leads: 'bg-blue-100 text-blue-700',
    'Call Script': 'bg-purple-100 text-purple-700',
    Tools: 'bg-green-100 text-green-700',
    Messaging: 'bg-yellow-100 text-yellow-700',
    Other: 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Share Your Feedback</h1>
        <p className="text-gray-500 mt-1">
          Help us improve the CRM by sharing your experience and suggestions.
        </p>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 mb-6">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span className="font-medium">Feedback submitted! Thank you.</span>
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6">
        {/* Area Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">
            What area does your feedback relate to?
          </label>
          <div className="grid grid-cols-2 gap-3">
            {AREA_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setArea(option.value)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all ${
                  area === option.value
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span
                  className={
                    area === option.value ? 'text-indigo-600' : 'text-gray-400'
                  }
                >
                  {option.icon}
                </span>
                <span className="font-medium text-sm">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Star Rating */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">
            How would you rate your experience?
          </label>
          <StarRating rating={rating} onRate={setRating} />
        </div>

        {/* Comment */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Tell us more
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={placeholder}
            rows={4}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
          <p className="text-xs text-gray-400 mt-1">{comment.length} characters</p>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          Submit Feedback
        </button>
      </div>

      {/* Recent Submissions */}
      {recentSubmissions.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Your Recent Submissions</h2>
          <div className="space-y-3">
            {recentSubmissions.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        AREA_BADGE_COLORS[item.area] ?? 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {item.area}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3.5 h-3.5 ${
                            n <= item.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">
                    {formatDate(item.created_at ?? '')}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{item.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
