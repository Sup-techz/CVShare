import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("CVShare Runtime Exception Caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center text-white space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Oops! Something went wrong</h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto font-mono">
            {this.state.error?.toString() || "A unexpected render error occurred."}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.href = '/';
              }}
              className="glass-button px-5 py-2.5 rounded-full text-xs font-semibold text-white flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-cyan-300" /> Return to Homepage
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 rounded-full text-xs text-slate-300 hover:text-white border border-white/10 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
