/**
 * styles.js — Istana Keramik
 * Converted from styles.css → React-compatible CSS string.
 *
 * Usage:
 *   import { css } from './styles';
 *   // in your component:
 *   <style>{css}</style>
 *
 * Or inject once at app root:
 *   useEffect(() => {
 *     const el = document.createElement('style');
 *     el.textContent = css;
 *     document.head.appendChild(el);
 *     return () => document.head.removeChild(el);
 *   }, []);
 */

export const css = `
@import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css');

/* ── RESET & ROOT ── */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --brand:   #B91C1C;
  --brand2:  #7F1D1D;
  --accent:  #F59E0B;
  --light:   #FEF2F2;
  --font-sans: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --color-background-primary:   #FFFFFF;
  --color-background-secondary: #FFF5F5;
  --color-text-primary:   #1F2937;
  --color-text-secondary: #6B7280;
  --color-text-tertiary:  #9CA3AF;
  --color-border-primary:   #D1D5DB;
  --color-border-secondary: #E2E8F0;
  --color-border-tertiary:  #FCE7E7;
  --border-radius-md: 8px;
  --border-radius-lg: 14px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

body {
  font-family: var(--font-sans);
  background: #FDF4F4;
  color: var(--color-text-primary);
}

/* ── TOPBAR ── */
.topbar {
  background: var(--brand2);
  color: #fff;
  padding: 6px 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
}
.topbar a {
  color: #FCA5A5;
  text-decoration: none;
  margin-left: 12px;
}

/* ── NAV ── */
.nav {
  background: var(--color-background-primary);
  border-bottom: 0.5px solid var(--color-border-tertiary);
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
}
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  text-decoration: none;
}
.logo-mark {
  width: 40px;
  height: 40px;
  background: var(--brand);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 20px;
}
.logo-text .name {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
}
.logo-text .tagline {
  font-size: 11px;
  color: var(--color-text-secondary);
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 1.5rem;
}
.nav-links a {
  padding: 6px 12px;
  font-size: 13px;
  color: var(--color-text-secondary);
  text-decoration: none;
  border-radius: var(--border-radius-md);
  transition: background 0.15s, color 0.15s;
}
.nav-links a:hover,
.nav-links a.active {
  background: var(--light);
  color: var(--brand);
  font-weight: 500;
}
.pill {
  display: inline-block;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 20px;
  font-weight: 500;
  margin-left: 4px;
  vertical-align: middle;
}
.pill-blue  { background: #FEE2E2; color: #991B1B; }
.pill-amber { background: #FEF3C7; color: #92400E; }

.search-area {
  flex: 1;
  max-width: 320px;
  margin: 0 auto;
  position: relative;
}
.search-area input {
  width: 100%;
  border: 0.5px solid var(--color-border-secondary);
  border-radius: 20px;
  padding: 8px 36px 8px 14px;
  font-size: 13px;
  background: var(--light);
  outline: none;
}
.search-area input:focus {
  border-color: var(--brand);
}
.search-area i {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-secondary);
  font-size: 16px;
}
.nav-right {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
.icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 0.5px solid var(--color-border-tertiary);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color-text-secondary);
  position: relative;
  text-decoration: none;
  transition: background 0.15s, color 0.15s;
}
.icon-btn:hover {
  background: var(--light);
  color: var(--brand);
}
.badge-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 7px;
  height: 7px;
  background: #e74c3c;
  border-radius: 50%;
  border: 1.5px solid #fff;
}
/* numeric badge (cart / wishlist count) */
.badge-count {
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 3px;
  background: #e74c3c;
  border-radius: 8px;
  border: 1.5px solid #fff;
  font-size: 9px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  line-height: 1;
}
.btn-login {
  border: 0.5px solid var(--brand);
  color: var(--brand);
  background: transparent;
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 13px;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}
.btn-reg {
  background: var(--brand);
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 13px;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}
#btn-logout {
  font-size: 12px;
  color: var(--brand);
  background: none;
  border: 0.5px solid var(--brand);
  border-radius: 20px;
  padding: 4px 10px;
  cursor: pointer;
}

/* ── HERO ── */
.hero {
  background: var(--brand2);
  padding: 2.5rem 1.5rem;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2rem;
  align-items: center;
  position: relative;
  overflow: hidden;
}
.hero-accent {
  position: absolute;
  top: -40px;
  right: 200px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.08);
  pointer-events: none;
}
.hero-accent2 {
  position: absolute;
  bottom: -60px;
  left: 40%;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: rgba(185, 28, 28, 0.35);
  pointer-events: none;
}
.hero-label {
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #FCA5A5;
  text-transform: uppercase;
  margin-bottom: 10px;
}
.hero-h1 {
  font-size: 26px;
  font-weight: 500;
  color: #fff;
  line-height: 1.3;
  margin-bottom: 10px;
}
.hero-h1 em {
  color: var(--accent);
  font-style: normal;
}
.hero-desc {
  font-size: 13px;
  color: #FCA5A5;
  margin-bottom: 1.5rem;
  max-width: 300px;
  line-height: 1.6;
}
.hero-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.btn-hero-p {
  background: var(--accent);
  color: #450A0A;
  border: none;
  border-radius: var(--border-radius-md);
  padding: 10px 22px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}
.btn-hero-s {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: var(--border-radius-md);
  padding: 10px 22px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
}
.hero-mosaic {
  display: grid;
  grid-template-columns: repeat(3, 64px);
  grid-template-rows: repeat(2, 64px);
  gap: 6px;
  z-index: 2;
}
.mosaic-tile {
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mosaic-tile:nth-child(1) { background: #DC2626; }
.mosaic-tile:nth-child(2) { background: #B91C1C; grid-row: span 2; height: 134px; align-items: flex-start; padding-top: 12px; }
.mosaic-tile:nth-child(3) { background: #EF4444; }
.mosaic-tile:nth-child(4) { background: #991B1B; }
.mosaic-tile:nth-child(5) { background: #C71F1F; }

/* ── TRUST STRIP ── */
.trust-strip {
  display: flex;
  gap: 0;
  border-bottom: 0.5px solid var(--color-border-tertiary);
  background: var(--color-background-primary);
}
.trust-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 1rem;
  border-right: 0.5px solid var(--color-border-tertiary);
}
.trust-item:last-child { border-right: none; }
.trust-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--light);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--brand);
  font-size: 16px;
}
.trust-label { font-size: 12px; font-weight: 500; color: var(--color-text-primary); }
.trust-sub   { font-size: 11px; color: var(--color-text-secondary); }

/* ── LAYOUT / SIDEBAR / CONTENT ── */
.layout {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 0;
}
.sidebar {
  background: var(--color-background-primary);
  border-right: 0.5px solid var(--color-border-tertiary);
  padding: 1rem 0;
  min-height: 600px;
}
.sidebar-title {
  font-size: 11px;
  font-weight: 500;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0 1rem 8px;
}
.sidebar-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 1rem;
  font-size: 13px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  border-left: 2px solid transparent;
  text-decoration: none;
  background: none;
  border-top: none;
  border-right: none;
  border-bottom: none;
  width: 100%;
  text-align: left;
  font-family: inherit;
}
.sidebar-item:hover {
  background: var(--light);
  color: var(--brand);
}
.sidebar-item.active {
  background: var(--light);
  color: var(--brand);
  font-weight: 500;
  border-left-color: var(--brand);
}
.sidebar-item i { font-size: 15px; margin-right: 8px; }
.sidebar-count {
  font-size: 11px;
  background: var(--color-background-secondary);
  padding: 1px 6px;
  border-radius: 10px;
  color: var(--color-text-secondary);
}
.content { padding: 1.25rem; }

/* ── SECTION HEADER ── */
.sec-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.sec-title {
  font-size: 15px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text-primary);
}
.sec-line {
  width: 20px;
  height: 2px;
  background: var(--brand);
  border-radius: 1px;
}
.see-all {
  font-size: 12px;
  color: var(--brand);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 4px;
  border: 0.5px solid var(--brand);
  border-radius: 20px;
  padding: 4px 10px;
  transition: background 0.15s;
}
.see-all:hover { background: var(--light); }

/* ── CATEGORY CHIPS ── */
.cat-row {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  margin-bottom: 1.25rem;
}
.cat-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--color-background-primary);
  border: 0.5px solid var(--color-border-secondary);
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
  color: var(--color-text-secondary);
  font-family: inherit;
}
.cat-chip:hover,
.cat-chip.active {
  border-color: var(--brand);
  background: var(--light);
  color: var(--brand);
}
.cat-chip i { font-size: 15px; }

/* ── PRODUCT GRID & CARDS ── */
.prod-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(148px, 1fr));
  gap: 12px;
}
.prod-card {
  background: var(--color-background-primary);
  border: 0.5px solid var(--color-border-tertiary);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
  animation: riseUp 0.4s ease both;
}
.prod-card:hover {
  transform: translateY(-3px);
  border-color: var(--brand);
}
@keyframes riseUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.prod-card:nth-child(1) { animation-delay: 0.04s; }
.prod-card:nth-child(2) { animation-delay: 0.09s; }
.prod-card:nth-child(3) { animation-delay: 0.14s; }
.prod-card:nth-child(4) { animation-delay: 0.19s; }
.prod-card:nth-child(5) { animation-delay: 0.24s; }
.prod-card:nth-child(6) { animation-delay: 0.29s; }

.pimg {
  height: 120px;
  background: var(--color-background-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.pbadge {
  position: absolute;
  top: 8px;
  left: 8px;
  font-size: 10px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 4px;
}
.pbadge-sale { background: #B91C1C; color: #FEE2E2; }
.pbadge-new  { background: #D4A843; color: #450A0A; }
.pwish {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 26px;
  height: 26px;
  background: var(--color-background-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0.5px solid var(--color-border-tertiary);
  color: var(--color-text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: color 0.15s;
}
.pwish:hover { color: #e74c3c; }
.pwish.active { color: #e74c3c; }

.pinfo { padding: 10px 10px 12px; }
.pname {
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-primary);
  margin-bottom: 3px;
  line-height: 1.35;
}
.pmeta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}
.pstars { color: #D4A843; letter-spacing: -1px; }
.pprice { font-size: 14px; font-weight: 500; color: var(--brand); }
.porig  { font-size: 11px; color: var(--color-text-tertiary); text-decoration: line-through; margin-top: 1px; }
.pstock { font-size: 11px; color: var(--color-text-secondary); margin-top: 5px; }

/* ── CARD ACTION BUTTONS ── */
.pcard-actions {
  display: flex;
  gap: 5px;
  margin-top: 9px;
  padding-top: 9px;
  border-top: 0.5px solid var(--color-border-secondary);
}
.btn-cart {
  flex: 1;
  background: var(--light);
  color: var(--brand);
  border: 0.5px solid var(--brand);
  border-radius: 7px;
  padding: 7px 0;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  transition: background 0.15s, transform 0.1s;
  font-family: inherit;
}
.btn-cart:hover  { background: #FEE2E2; transform: translateY(-1px); }
.btn-cart:active { transform: translateY(0); }

.btn-order {
  flex: 1;
  background: #25D366;
  color: #fff;
  border: none;
  border-radius: 7px;
  padding: 7px 0;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  transition: background 0.15s, transform 0.1s;
  font-family: inherit;
}
.btn-order:hover  { background: #1EB85A; transform: translateY(-1px); }
.btn-order:active { transform: translateY(0); }

/* ── PROMO BANNER ── */
.promo-banner {
  background: var(--brand);
  border-radius: var(--border-radius-lg);
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
  color: #fff;
}
.promo-icon {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}
.promo-title { font-size: 13px; font-weight: 500; margin-bottom: 2px; }
.promo-desc  { font-size: 11px; color: #FCA5A5; }
.promo-btn {
  margin-left: auto;
  background: var(--accent);
  color: #450A0A;
  border: none;
  border-radius: var(--border-radius-md);
  padding: 7px 14px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
  font-family: inherit;
}

/* ── WA FLOAT ── */
.wa-float {
  background: #25D366;
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 200;
  text-decoration: none;
  animation: waPulse 2.4s infinite;
  box-shadow: 0 4px 16px rgba(37, 211, 102, 0.35);
}
@keyframes waPulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.8; }
}

/* ── FOOTER ── */
.footer {
  background: var(--brand2);
  color: #FCA5A5;
  padding: 1.25rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
}
.footer-socials { display: flex; gap: 10px; }
.footer-socials i { font-size: 17px; cursor: pointer; color: #FCA5A5; transition: color 0.15s; }
.footer-socials i:hover { color: #fff; }

/* ── CART TOAST ── */
.cart-toast {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  background: #1F2937;
  color: #fff;
  border-radius: 10px;
  padding: 10px 18px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.3s, transform 0.3s;
  pointer-events: none;
  z-index: 9999;
  white-space: nowrap;
}
.cart-toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* ── EMPTY STATE ── */
.empty-state {
  padding: 2.5rem;
  text-align: center;
  color: var(--color-text-secondary);
  font-size: 13px;
  grid-column: 1 / -1;
}

/* ── AUTH ── */
.auth-wrap {
  min-height: calc(100vh - 130px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #FDF4F4 0%, #FEE2E2 100%);
}
.auth-card {
  background: #fff;
  border: 0.5px solid var(--color-border-tertiary);
  border-radius: 20px;
  box-shadow: 0 8px 40px rgba(185, 28, 28, 0.09);
  width: 100%;
  max-width: 420px;
  overflow: hidden;
}
.auth-header {
  background: var(--brand2);
  padding: 2rem 2rem 1.5rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.auth-header::before {
  content: '';
  position: absolute;
  top: -40px;
  right: -40px;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
}
.auth-header::after {
  content: '';
  position: absolute;
  bottom: -30px;
  left: -20px;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: rgba(185, 28, 28, 0.25);
}
.auth-logo {
  width: 52px;
  height: 52px;
  background: var(--brand);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 24px;
  margin: 0 auto 12px;
  position: relative;
  z-index: 1;
}
.auth-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  position: relative;
  z-index: 1;
}
.auth-sub {
  font-size: 12px;
  color: #FCA5A5;
  margin-top: 4px;
  position: relative;
  z-index: 1;
}
.auth-body { padding: 1.75rem 2rem 2rem; }

.auth-tabs {
  display: flex;
  border: 0.5px solid var(--color-border-tertiary);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 1.5rem;
}
.auth-tab {
  flex: 1;
  padding: 9px;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  cursor: pointer;
  background: #fff;
  color: var(--color-text-secondary);
  border: none;
  transition: background 0.2s, color 0.2s;
  font-family: inherit;
}
.auth-tab.active { background: var(--brand); color: #fff; }

.form-group  { margin-bottom: 1rem; }
.form-label  { display: block; font-size: 12px; font-weight: 500; color: var(--color-text-secondary); margin-bottom: 6px; }
.form-input {
  width: 100%;
  border: 0.5px solid var(--color-border-primary);
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 13px;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: #fff;
}
.form-input:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(185, 28, 28, 0.08); }
.form-input.error { border-color: #ef4444; }

.input-wrap { position: relative; }
.input-wrap .form-input { padding-right: 40px; }
.input-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-tertiary);
  font-size: 16px;
  cursor: pointer;
}

.otp-row { display: flex; gap: 8px; justify-content: center; margin: 1rem 0; }
.otp-box {
  width: 46px;
  height: 52px;
  border: 0.5px solid var(--color-border-primary);
  border-radius: 10px;
  text-align: center;
  font-size: 20px;
  font-weight: 600;
  color: var(--brand);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.otp-box:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(185, 28, 28, 0.08); }

.btn-primary {
  width: 100%;
  background: var(--brand);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 11px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  font-family: inherit;
}
.btn-primary:hover  { background: #991B1B; box-shadow: 0 4px 16px rgba(185, 28, 28, 0.25); transform: translateY(-1px); }
.btn-primary:active { transform: translateY(0); }
.btn-primary:disabled { background: #D1D5DB; cursor: not-allowed; transform: none; box-shadow: none; }

.btn-google {
  width: 100%;
  background: #fff;
  color: #1F2937;
  border: 0.5px solid var(--color-border-primary);
  border-radius: 10px;
  padding: 10px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: background 0.2s, box-shadow 0.2s;
  font-family: inherit;
  margin-bottom: 1rem;
}
.btn-google:hover { background: #F9FAFB; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.07); }
.google-icon { width: 18px; height: 18px; flex-shrink: 0; }

.divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 1rem 0;
  color: var(--color-text-tertiary);
  font-size: 12px;
}
.divider::before,
.divider::after { content: ''; flex: 1; height: 0.5px; background: var(--color-border-secondary); }

.auth-link {
  font-size: 12px;
  color: var(--brand);
  cursor: pointer;
  text-decoration: underline;
  background: none;
  border: none;
  font-family: inherit;
  padding: 0;
}
.auth-footer { text-align: center; margin-top: 1.25rem; font-size: 12px; color: var(--color-text-secondary); }

.msg-box {
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 12px;
  margin-bottom: 1rem;
  display: none;
  align-items: flex-start;
  gap: 8px;
}
.msg-box.show    { display: flex; }
.msg-box.success { background: #F0FDF4; border: 0.5px solid #86EFAC; color: #166534; }
.msg-box.error   { background: #FEF2F2; border: 0.5px solid #FCA5A5; color: #991B1B; }
.msg-box.info    { background: #EFF6FF; border: 0.5px solid #93C5FD; color: #1E40AF; }

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
  vertical-align: middle;
  margin-right: 6px;
}
@keyframes spin { to { transform: rotate(360deg); } }

.pw-strength { height: 3px; border-radius: 2px; margin-top: 6px; transition: width 0.3s, background 0.3s; }
.resend-timer { font-size: 12px; color: var(--color-text-secondary); text-align: center; margin-top: 8px; }

/* ── FIREBASE NOTE ── */
.firebase-note {
  background: #FEF9C3;
  border: 0.5px solid #FDE68A;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 11px;
  color: #92400E;
  margin-bottom: 1rem;
  line-height: 1.6;
}
.firebase-note code { background: #FDE68A; padding: 1px 4px; border-radius: 3px; font-size: 10px; }

/* ── AUTH STEPS ── */
.auth-step        { display: none; }
.auth-step.active { display: block; }

/* ── PRODUCT DETAIL ── */
.detail-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--brand);
  background: none;
  border: 0.5px solid var(--brand);
  border-radius: 20px;
  padding: 6px 14px;
  cursor: pointer;
  margin-bottom: 1.25rem;
  text-decoration: none;
  font-family: inherit;
}
.detail-back:hover { background: var(--light); }

.detail-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  align-items: start;
}
.detail-gallery {
  background: var(--color-background-primary);
  border: 0.5px solid var(--color-border-tertiary);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
}
.detail-main-img {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
.detail-thumbs { display: flex; gap: 8px; padding: 12px; overflow-x: auto; }
.detail-thumb {
  width: 64px;
  height: 64px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 2px solid transparent;
  flex-shrink: 0;
  transition: border-color 0.15s;
}
.detail-thumb.active { border-color: var(--brand); }

.detail-info {
  background: var(--color-background-primary);
  border: 0.5px solid var(--color-border-tertiary);
  border-radius: var(--border-radius-lg);
  padding: 1.5rem;
}
.detail-badge-row { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
.detail-name { font-size: 20px; font-weight: 600; color: var(--color-text-primary); line-height: 1.35; margin-bottom: 8px; }
.detail-meta-row { display: flex; align-items: center; gap: 12px; font-size: 12px; color: var(--color-text-secondary); margin-bottom: 14px; flex-wrap: wrap; }
.detail-price { font-size: 26px; font-weight: 700; color: var(--brand); margin-bottom: 4px; }
.detail-orig  { font-size: 13px; color: var(--color-text-tertiary); text-decoration: line-through; margin-bottom: 14px; }
.detail-specs { border-top: 0.5px solid var(--color-border-secondary); padding-top: 14px; margin-bottom: 14px; }
.detail-spec-row { display: flex; font-size: 12px; padding: 6px 0; border-bottom: 0.5px solid var(--color-border-secondary); }
.detail-spec-row:last-child { border-bottom: none; }
.detail-spec-label { width: 110px; color: var(--color-text-secondary); flex-shrink: 0; }
.detail-spec-val   { color: var(--color-text-primary); font-weight: 500; }
.detail-actions { display: flex; gap: 8px; margin-top: 16px; }

.btn-detail-wish {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  border: 0.5px solid var(--color-border-primary);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 18px;
  color: var(--color-text-secondary);
  flex-shrink: 0;
  transition: color 0.15s, background 0.15s;
}
.btn-detail-wish.liked { color: #e74c3c; background: #FFF0F0; border-color: #FECACA; }

.btn-detail-buy {
  flex: 1;
  background: var(--brand);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 11px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background 0.2s;
  font-family: inherit;
}
.btn-detail-buy:hover { background: #991B1B; }

.detail-wa {
  flex: 1;
  background: #25D366;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 11px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  transition: background 0.2s;
}
.detail-wa:hover { background: #1EB85A; }

/* ── RESPONSIVE ── */
@media (max-width: 640px) {
  .detail-layout { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .nav { padding: 0 1rem; }
  .nav-links { display: none; }
  .hero { grid-template-columns: 1fr; }
  .hero-mosaic { display: none; }
  .trust-strip { flex-wrap: wrap; }
  .trust-item { min-width: 50%; border-bottom: 0.5px solid var(--color-border-tertiary); }
  .layout { grid-template-columns: 1fr; }
  .sidebar { min-height: auto; border-right: none; border-bottom: 0.5px solid var(--color-border-tertiary); }
  .auth-body { padding: 1.25rem; }
  .auth-header { padding: 1.5rem; }
}
`;

/**
 * Inline style objects for cases where className isn't available
 * (e.g. dynamic colours, chart colours, conditional styles).
 * Import just what you need:
 *
 *   import { tokens } from './styles';
 *   <div style={{ color: tokens.brand }}>…</div>
 */
export const tokens = {
  brand:   '#B91C1C',
  brand2:  '#7F1D1D',
  accent:  '#F59E0B',
  light:   '#FEF2F2',
  bgPrimary:   '#FFFFFF',
  bgSecondary: '#FFF5F5',
  textPrimary:   '#1F2937',
  textSecondary: '#6B7280',
  textTertiary:  '#9CA3AF',
  borderPrimary:   '#D1D5DB',
  borderSecondary: '#E2E8F0',
  borderTertiary:  '#FCE7E7',
  radiusMd: '8px',
  radiusLg: '14px',
  whatsapp: '#25D366',
};
