import type { ReactNode } from 'react';

interface PageShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-brand">
          <span className="app-logo" aria-hidden="true">
            <img src="/eventually-logo.svg" alt="" className="app-logo-mark" />
          </span>
          <div className="app-brand-text">
            <h1 className="app-title">Eventually</h1>
            <p className="app-tagline">Close the decisions you keep postponing.</p>
          </div>
        </div>
      </header>
      <main className="app-main">
        <section className="card">
          <header className="card-header">
            <h2 className="card-title">{title}</h2>
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </header>
          <div className="card-body">{children}</div>
        </section>
      </main>
      <footer className="app-footer">
        <span className="app-footnote">MVP prototype — no data is persisted.</span>
      </footer>
    </div>
  );
}


