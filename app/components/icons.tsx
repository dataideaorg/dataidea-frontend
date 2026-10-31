import React from 'react';

type IconProps = {
  className?: string;
  title?: string;
};

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

function IconShell({
  className = 'h-6 w-6',
  title,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg {...base} className={className} role={title ? 'img' : undefined} aria-label={title}>
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function IconBook({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <path d="M5 4.5h9.5A2.5 2.5 0 0117 7v12.5H7A2.5 2.5 0 014.5 17V7A2.5 2.5 0 017 4.5" />
      <path d="M17 7h1.5A1.5 1.5 0 0120 8.5V17a2.5 2.5 0 01-2.5 2.5H17" />
      <path d="M8 9h5.5M8 12.5h5.5" />
    </IconShell>
  );
}

export function IconMonitor({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
      <path d="M9 19.5h6M12 16.5v3" />
    </IconShell>
  );
}

export function IconUser({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <circle cx="12" cy="8" r="3.25" />
      <path d="M5.5 19.5c1.4-3 3.7-4.5 6.5-4.5s5.1 1.5 6.5 4.5" />
    </IconShell>
  );
}

export function IconUsers({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <circle cx="9" cy="8" r="2.75" />
      <path d="M3.5 19c1.2-2.6 3.1-3.9 5.5-3.9" />
      <circle cx="16" cy="8.5" r="2.5" />
      <path d="M12.5 19c1-2.3 2.6-3.4 4.5-3.4 1.9 0 3.5 1.1 4.5 3.4" />
    </IconShell>
  );
}

export function IconCalendar({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
      <path d="M8 3.5v4M16 3.5v4M3.5 10h17" />
    </IconShell>
  );
}

export function IconCertificate({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <circle cx="12" cy="10" r="5.5" />
      <path d="M9.5 14.5l-1.5 6 4-2 4 2-1.5-6" />
    </IconShell>
  );
}

export function IconCheck({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </IconShell>
  );
}

export function IconArrowRight({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </IconShell>
  );
}

export function IconMail({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4.5 7.5L12 13l7.5-5.5" />
    </IconShell>
  );
}

export function IconPhone({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <path d="M8.2 4.5h2.3l1.2 3.2-1.6 1.1a11 11 0 005.1 5.1l1.1-1.6 3.2 1.2v2.3c0 .9-.7 1.7-1.6 1.8A13.5 13.5 0 014.4 6.1c.1-.9.9-1.6 1.8-1.6z" />
    </IconShell>
  );
}

export function IconPlace({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <path d="M12 20.5s6.5-5.2 6.5-10.2A6.5 6.5 0 005.5 10.3C5.5 15.3 12 20.5 12 20.5z" />
      <circle cx="12" cy="10" r="2.25" />
    </IconShell>
  );
}

export function IconExternal({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <path d="M10 5.5H6.5A2 2 0 004.5 7.5v10A2 2 0 006.5 19.5h10a2 2 0 002-2V14" />
      <path d="M13.5 4.5H19.5V10.5M19.5 4.5L11 13" />
    </IconShell>
  );
}

export function IconLayers({ className, title }: IconProps) {
  return (
    <IconShell className={className} title={title}>
      <path d="M12 4.5l8 4-8 4-8-4 8-4z" />
      <path d="M4 12.5l8 4 8-4" />
      <path d="M4 16.5l8 4 8-4" />
    </IconShell>
  );
}
