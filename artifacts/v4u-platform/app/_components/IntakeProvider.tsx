'use client';

import React, { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { X, CheckCircle, ArrowRight, ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import { FOCUS_OPTIONS } from '../_lib/intake';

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
  format: 'in-persoon',
  bericht: '',
  consent: false,
};

type Step = 1 | 2 | 3;
const TOTAL_STEPS = 3;
const STEP_LABELS: Record<Step, string> = {
  1: 'Contact',
  2: 'Focus & situatie',
  3: 'Doel & akkoord',
};

export function IntakeProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initialState);
  const [step, setStep] = useState<Step>(1);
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
      setStep(1);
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

  // Auto-focus the first field of each step (after the user navigates between steps).
  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => {
      const root = dialogRef.current;
      if (!root) return;
      const firstField = root.querySelector<HTMLElement>(
        'input:not([type="checkbox"]):not([type="hidden"]), textarea, select'
      );
      firstField?.focus();
    }, 30);
    return () => clearTimeout(t);
  }, [step, isOpen]);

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

  function validateStep(s: Step): boolean {
    const next: Record<string, string> = {};
    if (s === 1) {
      if (form.naam.trim().length < 2) next.naam = 'Vul je naam in.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Geen geldig e-mailadres.';
      if (form.telefoon.trim().length < 6) next.telefoon = 'Vul je telefoonnummer in.';
    } else if (s === 2) {
      if (form.focus.length === 0) next.focus = 'Kies minstens één focusgebied.';
      if (form.situatie.trim().length < 10) next.situatie = 'Geef wat meer context (min. 10 tekens).';
    } else if (s === 3) {
      if (form.doel.trim().length < 10) next.doel = 'Geef wat meer context (min. 10 tekens).';
      if (!form.consent) next.consent = 'Bevestig dat we contact mogen opnemen.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    setServerError(null);
    if (!validateStep(step)) return;
    if (step < TOTAL_STEPS) setStep((s) => (s + 1) as Step);
  }

  function goPrev() {
    setServerError(null);
    setErrors({});
    if (step > 1) setStep((s) => (s - 1) as Step);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    if (!validateStep(3)) return;
    setSubmitting(true);
    try {
      const res = await fetch('/coaching-intake', {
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
                <div className="v4urau-success-mark" aria-hidden="true">
                  <svg viewBox="0 0 64 64" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 33 L28 45 L48 22" />
                  </svg>
                </div>
                <p className="v4urau-mono v4urau-success-eyebrow">VERZONDEN · WE NEMEN CONTACT OP</p>
                <h2 id={titleId} className="v4urau-success-title">
                  Bedankt voor je <em>vertrouwen</em>.
                </h2>
                <div className="v4urau-success-rule" aria-hidden="true" />
                <p className="v4urau-success-body">
                  Je aanvraag is goed aangekomen bij Geert. Je hoort binnen enkele werkdagen van ons —
                  persoonlijk, geen automatische opvolging.
                </p>
                <div className="v4urau-success-meta">
                  <span className="v4urau-mono v4urau-success-meta-label">VRAGEN?</span>
                  <a href="mailto:info@vforunity.be" className="v4urau-success-meta-link">info@vforunity.be</a>
                </div>
                <button type="button" className="v4urau-btn v4urau-btn-primary v4urau-success-cta" onClick={close}>
                  Sluiten
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="v4urau-modal-form">
                <header className="v4urau-modal-head">
                  <p className="v4urau-mono v4urau-modal-eyebrow">
                    COACHING · INTAKE — STAP {step} / {TOTAL_STEPS}
                  </p>
                  <h2 id={titleId} className="v4urau-modal-title">
                    Vraag een persoonlijke intake aan
                  </h2>
                  <div className="v4urau-modal-steps" role="list" aria-label="Voortgang">
                    {([1, 2, 3] as Step[]).map((s) => (
                      <div
                        key={s}
                        role="listitem"
                        className={
                          'v4urau-modal-step' +
                          (s === step ? ' is-active' : '') +
                          (s < step ? ' is-done' : '')
                        }
                        aria-current={s === step ? 'step' : undefined}
                      >
                        <span className="v4urau-modal-step-num">{s}</span>
                        <span className="v4urau-modal-step-label">{STEP_LABELS[s]}</span>
                      </div>
                    ))}
                  </div>
                </header>

                <div className="v4urau-modal-body">
                  {step === 1 && (
                    <>
                      <p className="v4urau-modal-intro">
                        Hoe kunnen we je bereiken? De intake is een persoonlijk en betaald gesprek in Vlaanderen.
                        We bevestigen tarief, locatie en mogelijke data in onze reactie — geen verrassingen.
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
                      <Field label="Telefoon *" error={errors.telefoon} htmlFor="intake-tel">
                        <input
                          id="intake-tel"
                          type="tel"
                          autoComplete="tel"
                          value={form.telefoon}
                          onChange={(e) => setField('telefoon', e.target.value)}
                          className="v4urau-input"
                        />
                      </Field>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <Field
                        label="Waar wil je aan werken? (meerdere mogelijk) *"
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
                    </>
                  )}

                  {step === 3 && (
                    <>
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
                          Ik ga ermee akkoord dat V4U mijn gegevens gebruikt om contact op te nemen voor de
                          persoonlijke intake.
                        </span>
                      </label>
                      {errors.consent && <p className="v4urau-error">{errors.consent}</p>}

                      {serverError && (
                        <p className="v4urau-error" role="alert" style={{ marginTop: 12 }}>
                          {serverError}
                        </p>
                      )}
                    </>
                  )}
                </div>

                <footer className="v4urau-modal-footer">
                  <p className="v4urau-mono v4urau-modal-foot-note">
                    Persoonlijke betaalde intake · in Vlaanderen · tarief en locatie in onze reactie.
                  </p>
                  <div className="v4urau-modal-actions">
                    {step > 1 ? (
                      <button
                        type="button"
                        className="v4urau-btn v4urau-btn-ghost"
                        onClick={goPrev}
                        disabled={submitting}
                      >
                        <ArrowLeft size={16} /> Vorige
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="v4urau-btn v4urau-btn-ghost"
                        onClick={close}
                        disabled={submitting}
                      >
                        Annuleren
                      </button>
                    )}
                    {step < TOTAL_STEPS ? (
                      <button type="button" className="v4urau-btn v4urau-btn-primary" onClick={goNext}>
                        Volgende <ArrowRight size={16} />
                      </button>
                    ) : (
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
                    )}
                  </div>
                </footer>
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
