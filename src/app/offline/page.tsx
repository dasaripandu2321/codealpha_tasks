'use client';

import { WifiOff, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 px-4">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="mx-auto mb-6 w-24 h-24 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
          <WifiOff className="w-12 h-12 text-violet-500" />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold font-headline bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent mb-3">
          You're Offline
        </h1>

        <p className="text-muted-foreground mb-2 text-lg">
          No internet connection detected.
        </p>
        <p className="text-muted-foreground text-sm mb-8">
          Some pages you've visited before are still available. Connect to the internet to access all features.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="border-violet-200 dark:border-violet-800 hover:bg-violet-50 dark:hover:bg-violet-950/40"
          >
            Go Back
          </Button>
        </div>

        {/* Tip */}
        <p className="mt-8 text-xs text-muted-foreground">
          Tip: Previously visited pages are cached and available offline.
        </p>
      </div>
    </div>
  );
}
