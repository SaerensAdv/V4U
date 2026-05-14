'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, List, X } from '@phosphor-icons/react/dist/ssr';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { navItems, type NavItem } from '../_lib/data';

const MENU_ID = 'v4urau-menu-toggle';

const navLeft = navItems.slice(0, 3);
const navRight = navItems.slice(3);

const renderNavLink = (it: NavItem) =>
  it.live ? (
    <a key={it.label} href={it.href ?? '/'} className="v4urau-ed-link">
      {it.label}
    </a>
  ) : (
    <a
      key={it.label}
      href="#"
      className="v4urau-ed-link"
      data-soon="true"
      data-tip={it.tip}
      onClick={(e) => e.preventDefault()}
    >
      {it.label}
    </a>
  );

export function Nav() {
  // Source of truth = the checkbox itself. We mirror its state into React
  // only for icon-swap + side effects (scroll-lock, ESC, focus-trap).
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const checkboxRef = useRef<HTMLInputElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  // Toggle a `data-scrolled` flag once the user has scrolled past the top —
  // CSS uses it to fade in the navbar background. Pure-scroll, no observer.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync React state from native checkbox change events (covers label clicks,
  // backdrop clicks, drawer-close clicks, and programmatic toggles).
  useEffect(() => {
    const cb = checkboxRef.current;
    if (!cb) return;
    const onChange = () => setOpen(cb.checked);
    cb.addEventListener('change', onChange);
    return () => cb.removeEventListener('change', onChange);
  }, []);

  // Side effects when open changes.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!open) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const closeMenu = () => {
      if (checkboxRef.current) {
        checkboxRef.current.checked = false;
        setOpen(false);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), label[for], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      {/* CSS-only toggle: the checkbox state drives drawer + backdrop visibility
          via :checked ~ sibling selectors. Works without JS. */}
      <input
        ref={checkboxRef}
        type="checkbox"
        id={MENU_ID}
        className="v4urau-menu-toggle"
        aria-hidden="true"
        tabIndex={-1}
      />

      <div className="v4urau-ed-row" data-scrolled={scrolled ? 'true' : undefined}>
        <div className="v4urau-ed-grid">
          <div className="v4urau-ed-side v4urau-ed-side-left">{navLeft.map(renderNavLink)}</div>
          <a href="/" className="v4urau-ed-mast" aria-label="V4U — V for Unity">
            <img src="/v4u-logo.png" alt="V4U" width={140} height={36} />
            <span className="v4urau-ed-mast-tag">longevity lifestyle</span>
          </a>
          <div className="v4urau-ed-side v4urau-ed-side-right">{navRight.map(renderNavLink)}</div>
          <label
            htmlFor={MENU_ID}
            className="v4urau-ed-burger"
            role="button"
            tabIndex={0}
            aria-label={open ? 'Sluit menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="v4urau-mobile-drawer"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (checkboxRef.current) {
                  checkboxRef.current.checked = !checkboxRef.current.checked;
                  setOpen(checkboxRef.current.checked);
                }
              }
            }}
          >
            {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </label>
        </div>
        <a
          href={BEVESTIGING_URL}
          className="v4urau-btn v4urau-btn-primary v4urau-ed-cta-anchor"
          style={{ padding: '9px 18px', fontSize: 13 }}
        >
          Word lid <ArrowRight size={14} />
        </a>
      </div>

      {/* Backdrop must be a SIBLING of the checkbox for `:checked ~` to match. */}
      <label htmlFor={MENU_ID} className="v4urau-drawer-backdrop" aria-hidden="true" />

      <aside
        ref={drawerRef}
        id="v4urau-mobile-drawer"
        className="v4urau-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Hoofdmenu"
      >
        <div className="v4urau-drawer-head">
          <span
            className="v4urau-mono"
            style={{ fontSize: 10, letterSpacing: '0.22em', color: c.blue, textTransform: 'uppercase' }}
          >
            Menu
          </span>
          <label
            htmlFor={MENU_ID}
            className="v4urau-drawer-close"
            role="button"
            tabIndex={0}
            aria-label="Sluit menu"
          >
            <X size={20} weight="bold" />
          </label>
        </div>
        {navItems.map((it) =>
          it.live ? (
            <label
              key={it.label}
              htmlFor={MENU_ID}
              className="v4urau-drawer-link"
              style={{ cursor: 'pointer' }}
            >
              <a
                href={it.href ?? '/'}
                style={{ color: 'inherit', textDecoration: 'none', flex: 1 }}
              >
                {it.label}
              </a>
              <span className="v4urau-drawer-tag">LIVE</span>
            </label>
          ) : (
            <div key={it.label} className="v4urau-drawer-link" data-soon="true" aria-disabled="true">
              <span>{it.label}</span>
              <span className="v4urau-drawer-tag">{(it.tip ?? 'Binnenkort').toUpperCase()}</span>
            </div>
          )
        )}
        <a
          href={BEVESTIGING_URL}
          className="v4urau-btn v4urau-btn-primary v4urau-drawer-cta"
          style={{ justifyContent: 'center' }}
        >
          Word lid <ArrowRight size={16} />
        </a>
      </aside>
    </nav>
  );
}
