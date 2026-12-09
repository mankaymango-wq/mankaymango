import React from 'react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message || 'An unexpected error occurred.' };
  }

  render() {
    if (this.state.hasError) {
      let friendlyMsg = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed.error) {
          friendlyMsg = `${parsed.error} (${parsed.operationType || 'operation'})`;
        }
      } catch {
        // Not JSON
      }

      return (
        <div className="min-h-screen bg-[#FFF9E9] text-[#28543A] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#28543A]/15 rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
            <p className="text-sm text-[#28543A]/80 mb-6 break-words">{friendlyMsg}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-[#28543A] text-white text-sm font-semibold hover:bg-[#1f422d] transition-colors"
            >
              Reload MANKAY🥭MANGO
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
