'use client';

import { Button } from '../components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-textPrimary mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-textSecondary">
            We encountered an error while loading your hair care plan.
          </p>
        </div>
        <Button onClick={reset} variant="primary">
          Try Again
        </Button>
      </div>
    </div>
  );
}
