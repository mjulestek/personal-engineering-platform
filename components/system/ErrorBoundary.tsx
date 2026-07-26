"use client";
import React from "react";
import { AlertCircle } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("PersonalEngineeringPlatform render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="eng-404">
          <AlertCircle size={40} color="var(--bad)" style={{ marginBottom: 16 }} />
          <h1 style={{ fontSize: "1.4rem", marginBottom: 10 }}>Something went wrong</h1>
          <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>This section hit an unexpected error.</p>
          <button className="eng-btn eng-btn-primary" onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
