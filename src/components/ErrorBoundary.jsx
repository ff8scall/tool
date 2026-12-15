import React from 'react';

// Keeps the header, navigation and footer alive when a single tool crashes.
class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('Tool crashed:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const isEn = this.props.lang === 'en';
    return (
      <div className="min-h-[40vh] flex flex-col items-center justify-center text-center gap-4" role="alert">
        <p className="text-lg font-bold">
          {isEn ? 'This tool ran into a problem.' : '이 도구를 불러오는 중 문제가 생겼습니다.'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold"
        >
          {isEn ? 'Reload' : '새로고침'}
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
