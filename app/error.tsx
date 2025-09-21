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
        <div className="text-6xl mb-4">😔</div>
        <h2 className="text-2xl font-bold text-textPrimary mb-4">
          Oops! Something went wrong
        </h2>
        <p className="text-textSecondary mb-6">
          We encountered an error while processing your hair care advice. Don't worry, your hair is still fabulous!
        </p>
        <Button onClick={reset} variant="primary">
          Try Again
        </Button>
      </div>
    </div>
  );
}
