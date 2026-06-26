import type { ReactNode } from 'react';

interface AppShellProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function AppShell({ title, subtitle, actions, children, footer }: AppShellProps) {
  return (
    <div className="app-stage">
      <div className="phone-frame">
        <header className="top-bar">
          <div className="top-bar__brand">
            <div className="top-bar__badge">P</div>
            <div>
              <div className="top-bar__title">{title}</div>
              {subtitle ? <div className="top-bar__subtitle">{subtitle}</div> : null}
            </div>
          </div>
          <div className="top-bar__actions">{actions}</div>
        </header>
        <main className="screen-shell">{children}</main>
        {footer ? <div className="screen-footer">{footer}</div> : null}
      </div>
    </div>
  );
}
