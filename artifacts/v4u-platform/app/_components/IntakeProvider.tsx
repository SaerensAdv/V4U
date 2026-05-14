'use client';

import React, { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { X, CheckCircle, ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { FOCUS_OPTIONS, FORMAT_OPTIONS } from '../_lib/intake';

type IntakeContextValue = {
  open: () => void;
  close: () => void;
};

const IntakeContext = createContext<IntakeContextValue | null>(null);

export function useIntake(): IntakeContextValue {
  const ctx = useContext(IntakeContext);
  if (!ctx) throw new Error('useIntake must be used within IntakeProvider');
  return ctx;
}

type FormState = {
  naam: string;
  email: string;
  telefoon: string;
  focus: string[];
  situatie: string;
  doel: string;
  format: string;
  bericht: string;
  consent: boolean;
};

const initialState: FormState = {
  naam: '',
  email: '',
  telefoon: '',
  focus: [],
  situatie: '',
  doel: '',
  format: 'online',
  bericht: '',
  consent: false,
};

export function IntakeProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);
  const titleId = useId();

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => {
    setIsOpen(false);
    // reset after close-animation buffer
    setTimeout(() => {
      setForm(initialState);
      setSubmitting(false);
      setSubmitted(false);
      setErrors({});
      setServerError(null);
    }, 200);
  }, []);

  // ESC + body scroll lock + focus
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    setTimeout(() => firstFieldRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }

  function toggleFocus(value: string) {
    setForm((f) => ({
      ...f,
      focus: f.focus.includes(value) ? f.focus.filter((v) => v !== value) : [...f.focus, value],
    }));
    setErrors((e) => {
      if (!e.focus) return e;
      const next = { ...e };
      delete next.focus;
      return next;
    });
  }

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (form.naam.trim().length < 2) next.naam = 'Vul je naam in.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Geen geldig e-mailadres.';
    if (form.focus.length === 0) next.focus = 'Kies minstens één focusgebied.';
    if (form.situatie.trim().length < 10) next.situatie = 'Geef wat meer context (min. 10 tekens).';
    if (form.doel.trim().length < 10) next.doel = 'Geef wat meer context (min. 10 tekens).';
    if (!form.consent) next.consent = 'Bevestig dat we contact mogen opnemen.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/coaching-intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(json?.error || 'Er ging iets mis. Probeer opnieuw.');
        return;
      }
      setSubmitted(true);
    } catch {
      setServerError('Geen verbinding. Probeer later opnieuw.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <IntakeContext.Provider value={{ open, close }}>
      {children}
      {isOpen && (
        <div
          className="v4urau-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            ref={dialogRef}
            className="v4urau-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <button type="button" className="v4urau-modal-close" onClick={close} aria-label="Sluiten">
              <X size={18} weight="bold" />
            </button>

            {submitted ? (
              <div className="v4urau-modal-success">
                <CheckCircle size={48} color="#3F5E50" weight="duotone" />
                <h2 id={titleId} className="v4urau-h2-md" style={{ marginTop: 16 }}>
                  Bedankt — we nemen contact op.
                </h2>
                <p style={{ marginTop: 12, color: '#4A4640', lineHeight: 1.6 }}>
                  Je aanvraag is verstuurd naar <strong>info@vforunity.be</strong>. Je hoort binnen enkele werkdagen
                  van ons.
                </p>
                <button type="button" className="v4urau-btn v4urau-btn-primary" onClick={close} style={{ marginTop: 24 }}>
                  Sluiten
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <p className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: '#7C7569', margin: 0 }}>
                  COACHING · INTAKE
                </p>
                <h2 id={titleId} className="v4urau-h2-md" style={{ margin: '8px 0 8px' }}>
                  Plan een kennismaking
                </h2>
                <p style={{ marginTop: 0, marginBottom: 28, color: '#4A4640', lineHeight: 1.6 }}>
                  Vertel kort wat er speelt en waar je naartoe wil. We nemen binnen enkele werkdagen contact op voor een
                  vrijblijvend kennismakingsgesprek.
                </p>

                <div className="v4urau-field-row">
                  <Field label="Naam *" error={errors.naam} htmlFor="intake-naam">
                    <input
                      ref={firstFieldRef}
                      id="intake-naam"
                      type="text"
                      autoComplete="name"
                      value={form.naam}
                      onChange={(e) => setField('naam', e.target.value)}
                      className="v4urau-input"
                      required
                    />
                  </Field>
                  <Field label="E-mail *" error={errors.email} htmlFor="intake-email">
                    <input
                      id="intake-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setField('email', e.target.value)}
                      className="v4urau-input"
                      required
                    />
                  </Field>
                </div>

                <Field label="Telefoon (optioneel)" htmlFor="intake-tel">
                  <input
                    id="intake-tel"
                    type="tel"
                    autoComplete="tel"
                    value={form.telefoon}
                    onChange={(e) => setField('telefoon', e.target.value)}
                    className="v4urau-input"
                  />
                </Field>

                <Field
                  label="Waar wil je werken? (meerdere mogelijk) *"
                  error={errors.focus}
                  htmlFor="intake-focus"
                >
                  <div id="intake-focus" className="v4urau-checkgrid">
                    {FOCUS_OPTIONS.map((opt) => {
                      const checked = form.focus.includes(opt.value);
                      return (
                        <label
                          key={opt.value}
                          className={`v4urau-chip ${checked ? 'v4urau-chip-on' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleFocus(opt.value)}
                            className="v4urau-sr-only"
                          />
                          {opt.label}
                        </label>
                      );
                    })}
                  </div>
                </Field>

                <Field label="Huidige situatie *" error={errors.situatie} htmlFor="intake-sit">
                  <textarea
                    id="intake-sit"
                    value={form.situatie}
                    onChange={(e) => setField('situatie', e.target.value)}
                    className="v4urau-textarea"
                    rows={4}
                    placeholder="Wat speelt er nu? Wat probeer je al?"
                    required
                  />
                </Field>

                <Field label="Wat wil je bereiken? *" error={errors.doel} htmlFor="intake-doel">
                  <textarea
                    id="intake-doel"
                    value={form.doel}
                    onChange={(e) => setField('doel', e.target.value)}
                    className="v4urau-textarea"
                    rows={3}
                    placeholder="Welke verandering zou voor jou het verschil maken?"
                    required
                  />
                </Field>

                <Field label="Voorkeur" htmlFor="intake-format">
                  <select
                    id="intake-format"
                    value={form.format}
                    onChange={(e) => setField('format', e.target.value)}
                    className="v4urau-select"
                  >
                    {FORMAT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Extra bericht (optioneel)" htmlFor="intake-msg">
                  <textarea
                    id="intake-msg"
                    value={form.bericht}
                    onChange={(e) => setField('bericht', e.target.value)}
                    className="v4urau-textarea"
                    rows={2}
                  />
                </Field>

                <label className="v4urau-consent">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setField('consent', e.target.checked)}
                  />
                  <span>
                    Ik ga ermee akkoord dat V4U mijn gegevens gebruikt om contact op te nemen voor een
                    kennismakingsgesprek.
                  </span>
                </label>
                {errors.consent && <p className="v4urau-error">{errors.consent}</p>}

                {serverError && (
                  <p className="v4urau-error" role="alert" style={{ marginTop: 16 }}>
                    {serverError}
                  </p>
                )}

                <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    className="v4urau-btn v4urau-btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? 'Versturen…' : (
                      <>
                        Verstuur aanvraag <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                  <button type="button" className="v4urau-btn v4urau-btn-ghost" onClick={close} disabled={submitting}>
                    Annuleren
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </IntakeContext.Provider>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="v4urau-field">
      <label htmlFor={htmlFor} className="v4urau-label">
        {label}
      </label>
      {children}
      {error && <p className="v4urau-error">{error}</p>}
    </div>
  );
}
