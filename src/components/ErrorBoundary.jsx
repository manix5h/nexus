import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center p-8">
            <h1 className="text-4xl font-bold text-red-600 mb-4">⚠️ App Crashed</h1>
            <p className="text-gray-600 mb-6">Router configuration error detected.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;