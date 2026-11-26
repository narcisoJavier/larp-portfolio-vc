'use client';

import React, { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled runtime error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#E6EAE6] text-[#151E1C] flex flex-col items-center justify-center p-6 text-center">
      <div className="ceramic-glazed p-8 max-w-md w-full space-y-4 rounded-[2px]">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#B83B28] font-semibold">
          Something went wrong
        </p>
        <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#151E1C]">
          Unable to load this view
        </h1>
        <p className="text-sm text-[#36423E] leading-relaxed">
          {error.message || 'An unexpected error occurred while rendering this page.'}
        </p>
        <button
          type="button"
          onClick={reset}
          className="editorial-btn-primary w-full min-h-[44px] text-xs font-semibold uppercase tracking-wider rounded-[2px] cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
