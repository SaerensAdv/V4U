'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { navItems, type NavItem } from '../_lib/data';

const navLeft = navItems.slice(0, 3);
const navRight = navItems.slice(3);

const renderNavLink = (it: NavItem) =>
  it.live ? (
    <a key={it.label} href={`#${it.label.toLowerCase()}`} className="v4urau-ed-link">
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      burgerRef.current?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  // Drawer markup — rendered via portal to document.body so it escapes any
  // stacking context / overflow set on parent containers.
  const drawer = (
    <>
      <div
        className="v4urau-drawer-backdrop"
        data-open={menuOpen ? 'true' : 'false'}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <aside
        ref={drawerRef}
        id="v4urau-mobile-drawer"
        className="v4urau-drawer"
        data-open={menuOpen ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-label="Hoofdmenu"
        aria-hidden={menuOpen ? undefined : 'true'}
        // Only apply `inert` when closed — the attribute's mere presence makes
        // an element inert in some browsers regardless of value.
        {...(menuOpen ? {} : { inert: true })}
      >
        <div className="v4urau-drawer-head">
          <span
            className="v4urau-mono"
            style={{ fontSize: 10, letterSpacing: '0.22em', color: c.blue, textTransform: 'uppercase' }}
          >
            Menu
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="v4urau-drawer-close"
            aria-label="Sluit menu"
            onClick={closeMenu}
          >
            <X size={18} strokeWidth={1.8} />
          </button>
        </div>
        {navItems.map((it) =>
          it.live ? (
            <a
              key={it.label}
              href={`#${it.label.toLowerCase()}`}
              className="v4urau-drawer-link"
              onClick={closeMenu}
            >
              <span>{it.label}</span>
              <span className="v4urau-drawer-tag">LIVE</span>
            </a>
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
          onClick={closeMenu}
          style={{ justifyContent: 'center' }}
        >
          Word lid <ArrowRight size={16} />
        </a>
      </aside>
    </>
  );

  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="v4urau-ed-row">
          <div className="v4urau-ed-grid">
            <div className="v4urau-ed-side v4urau-ed-side-left">{navLeft.map(renderNavLink)}</div>
            <a href="/" className="v4urau-ed-mast" aria-label="V4U — V for Unity">
              <img src="/v4u-logo.png" alt="V4U" width={140} height={36} />
              <span className="v4urau-ed-mast-tag">V · 4 · Unity</span>
            </a>
            <div className="v4urau-ed-side v4urau-ed-side-right">{navRight.map(renderNavLink)}</div>
            <button
              ref={burgerRef}
              type="button"
              className="v4urau-ed-burger"
              aria-label={menuOpen ? 'Sluit menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="v4urau-mobile-drawer"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
            </button>
          </div>
          <a
            href={BEVESTIGING_URL}
            className="v4urau-btn v4urau-btn-primary v4urau-ed-cta-anchor"
            style={{ padding: '9px 18px', fontSize: 13 }}
          >
            Word lid <ArrowRight size={14} />
          </a>
        </div>
      </nav>

      {mounted && typeof document !== 'undefined' ? createPortal(drawer, document.body) : null}
    </>
  );
}
