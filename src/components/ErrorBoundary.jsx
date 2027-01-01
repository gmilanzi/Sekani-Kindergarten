import React from 'react';

// =========================================================================
// ERROR BOUNDARY — Catches runtime errors so the app never shows a blank page
// =========================================================================
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Sekani Portal Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8FF] flex items-center justify-center p-4 font-sans">
          <div className="bg-white border border-red-200 rounded-3xl p-6 max-w-md w-full space-y-3 shadow-lg">
            <h1 className="text-base font-extrabold text-[#C40911]">
              Something went wrong
            </h1>
            <p className="text-xs text-stone-600 leading-relaxed">
              The portal hit an unexpected error. Share the message below if you need help debugging it:
            </p>
            <p className="text-xs text-stone-800 font-mono bg-red-50 border border-red-100 p-3 rounded-xl break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full bg-[#5C00DF] hover:bg-[#4A00B5] text-white py-2.5 rounded-xl text-xs font-bold transition"
            >
              Reload Sekani Portal
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
