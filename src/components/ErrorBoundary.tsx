/* ==========================================================================
   ONDA OS // 2003 — Vista Aero Recovery / Error Boundary
   Prevents any unexpected WebGL/runtime crash from rendering a blank screen.
   ========================================================================== */

import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unknown runtime error' };
  }

  componentDidCatch(error: Error) {
    console.error('ONDA OS runtime error:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div style={{
        position: 'fixed', inset: 0, background: '#041222', color: '#eef7ff',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: 28, fontFamily: 'var(--font-mono)', textAlign: 'center', gap: 14
      }}>
        <img src="./assets/gfx/skull_red.png" alt="ONDA ANDAR" style={{ width: 64, height: 64 }} />
        <div style={{ fontSize: 18, color: '#ff384b', fontWeight: 700 }}>
          ONDA OS // 2003 — STOP 0x00002016
        </div>
        <div style={{ maxWidth: 520, fontSize: 12.5, color: '#a5c4d8', lineHeight: 1.6 }}>
          Произошёл сбой графической подсистемы: <code>{this.state.message}</code>
        </div>
        <button
          className="wa-btn primary"
          onClick={() => window.location.reload()}
        >
          ↻ ПЕРЕЗАГРУЗИТЬ ONDA OS
        </button>
      </div>
    );
  }
}
