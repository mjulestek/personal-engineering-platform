"use client";
import { ReactNode } from "react";
import { AlertCircle, RotateCw } from "lucide-react";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ message = "Something went wrong loading this content.", onRetry }: ErrorStateProps) {
  return (
    <div className="eng-error-box" role="alert">
      <AlertCircle size={16} />
      <span>{message}</span>
      {onRetry && (
        <button className="eng-error-retry" onClick={onRetry}>
          <RotateCw size={13} /> Retry
        </button>
      )}
    </div>
  );
}

interface AsyncBoundaryProps {
  loading: boolean;
  error: Error | null | boolean;
  onRetry?: () => void;
  skeleton: ReactNode;
  errorMessage?: string;
  children: ReactNode;
}

export function AsyncBoundary({ loading, error, onRetry, skeleton, errorMessage, children }: AsyncBoundaryProps) {
  if (loading) return <>{skeleton}</>;
  if (error) return <ErrorState message={errorMessage} onRetry={onRetry} />;
  return <>{children}</>;
}
