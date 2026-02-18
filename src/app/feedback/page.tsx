'use client';

import { useState } from 'react';
import { useCRM } from '@/lib/CRMContext';
import FeedbackForm from '@/components/feedback/FeedbackForm';
import FeedbackDashboard from '@/components/feedback/FeedbackDashboard';

type ActiveTab = 'submit' | 'dashboard';

export default function FeedbackPage() {
  const { currentUser } = useCRM();
  const [activeTab, setActiveTab] = useState<ActiveTab>('submit');

  const isManager = currentUser?.role === 'manager';

  const effectiveTab: ActiveTab =
    activeTab === 'dashboard' && !isManager ? 'submit' : activeTab;

  return (
    <div className="min-h-full bg-gray-50">
      <div className="border-b border-gray-200 bg-white px-6">
        <div className="flex gap-0 max-w-6xl mx-auto">
          <button
            onClick={() => setActiveTab('submit')}
            className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
              effectiveTab === 'submit'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Submit Feedback
          </button>
          {isManager && (
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                effectiveTab === 'dashboard'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Feedback Dashboard
            </button>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {effectiveTab === 'submit' ? <FeedbackForm /> : <FeedbackDashboard />}
      </div>
    </div>
  );
}
