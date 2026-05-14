import React, { type ReactNode } from 'react';

type Size = 'xl' | 'lg' | 'md';

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /**
   * - 'left'   : eyebrow + h2 stacked, intro full-width below (default)
   * - 'split'  : eyebrow + h2 left, intro on the right (editorial)
   * - 'center' : centered for Tiers / FAQ / FinalCta
   */
  layout?: 'left' | 'split' | 'center';
  size?: Size;
  /** Use blue-tint accent colour on light eyebrow when section is dark. */
  dark?: boolean;
  /** Tighter bottom margin when section content follows immediately. */
  tight?: boolean;
};

const sizeClass: Record<Size, string> = {
  xl: 'v4urau-h2-xl',
  lg: 'v4urau-h2-lg',
  md: 'v4urau-h2-md',
};

export function SectionHeader({
  eyebrow,
  title,
  intro,
  layout = 'left',
  size = 'lg',
  dark = false,
  tight = false,
}: Props) {
  const eyebrowClass = dark ? 'v4urau-eyebrow v4urau-eyebrow-light' : 'v4urau-eyebrow';
  const headerWrapClass = `v4urau-section-head ${tight ? 'v4urau-section-head-tight' : ''}`.trim();

  const introClass = `v4urau-section-intro${dark ? ' v4urau-section-intro-dark' : ''}`;

  if (layout === 'center') {
    return (
      <div className={headerWrapClass} style={{ textAlign: 'center', maxWidth: 760, marginLeft: 'auto', marginRight: 'auto' }}>
        <div className={eyebrowClass}>{eyebrow}</div>
        <h2 className={`v4urau-display ${sizeClass[size]}`}>{title}</h2>
        {intro ? <p className={introClass} style={{ marginLeft: 'auto', marginRight: 'auto' }}>{intro}</p> : null}
      </div>
    );
  }

  if (layout === 'split') {
    return (
      <div className={`${headerWrapClass} v4urau-section-head-split`}>
        <div>
          <div className={eyebrowClass}>{eyebrow}</div>
          <h2 className={`v4urau-display ${sizeClass[size]}`} style={{ maxWidth: 800 }}>
            {title}
          </h2>
        </div>
        {intro ? <p className={`${introClass} v4urau-section-intro-aside`}>{intro}</p> : null}
      </div>
    );
  }

  return (
    <div className={headerWrapClass}>
      <div className={eyebrowClass}>{eyebrow}</div>
      <h2 className={`v4urau-display ${sizeClass[size]}`} style={{ maxWidth: 880 }}>
        {title}
      </h2>
      {intro ? <p className={introClass}>{intro}</p> : null}
    </div>
  );
}

/** Italic blue accent — use for the keyword in any section title. */
export function Accent({ children }: { children: ReactNode }) {
  return (
    <span className="v4urau-italic" style={{ color: 'var(--v4urau-accent, #2E5BE6)' }}>
      {children}
    </span>
  );
}

/** Italic blue-tint accent — for dark backgrounds. */
export function AccentLight({ children }: { children: ReactNode }) {
  return (
    <span className="v4urau-italic" style={{ color: '#A8C0FF' }}>
      {children}
    </span>
  );
}
