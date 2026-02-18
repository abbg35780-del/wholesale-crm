'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import CallWorkspace from '@/components/workspace/CallWorkspace';

function WorkspaceInner() {
  const searchParams = useSearchParams();
  const leadId = searchParams.get('leadId');
  return <CallWorkspace leadId={leadId} />;
}

export default function WorkspacePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-full text-gray-500">Loading workspace...</div>}>
      <WorkspaceInner />
    </Suspense>
  );
}
