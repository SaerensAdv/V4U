'use client';

import React from 'react';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { useIntake } from './IntakeProvider';

export function CoachingIntakeButton({
  children,
  variant = 'primary',
}: {
  children?: React.ReactNode;
  variant?: 'primary' | 'ghost';
}) {
  const { open } = useIntake();
  return (
    <button
      type="button"
      onClick={open}
      className={`v4urau-btn ${variant === 'primary' ? 'v4urau-btn-primary' : 'v4urau-btn-ghost'}`}
    >
      {children ?? (
        <>
          Vraag een persoonlijke intake aan <ArrowRight size={16} />
        </>
      )}
    </button>
  );
}
