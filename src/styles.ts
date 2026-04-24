import styles from 'elit/style'

// ── Reset & Base ──────────────────────────────────────

styles.addTag('*', { margin: 0, padding: 0, boxSizing: 'border-box' })

styles.addTag('body', {
  minHeight: '100vh',
  fontFamily: "'Aptos', 'Trebuchet MS', -apple-system, sans-serif",
  fontSize: '14px',
  lineHeight: '1.5',
  color: '#173447',
  background: '#f7f1e9',
  WebkitFontSmoothing: 'antialiased',
})

styles.addTag('button', { fontFamily: 'inherit', cursor: 'pointer', border: 'none', background: 'none' })
styles.addTag('input, select, textarea', { fontFamily: 'inherit', fontSize: 'inherit' })
styles.addTag('a', { color: 'inherit', textDecoration: 'none' })
styles.addTag('table', { borderCollapse: 'collapse', width: '100%' })

// CSS variables
styles.addVar('--bg-primary', '#f7f1e9')
styles.addVar('--bg-card', 'rgba(255, 250, 244, 0.82)')
styles.addVar('--bg-dark', '#173447')
styles.addVar('--bg-dark-hover', '#1e4459')
styles.addVar('--bg-teal', '#2f7d6d')
styles.addVar('--text-primary', '#173447')
styles.addVar('--text-secondary', '#61707e')
styles.addVar('--text-light', '#fffaf4')
styles.addVar('--text-muted', '#8a95a0')
styles.addVar('--accent-orange', '#f18f5a')
styles.addVar('--accent-teal', '#2f7d6d')
styles.addVar('--border-color', 'rgba(23, 52, 71, 0.08)')
styles.addVar('--border-light', 'rgba(23, 52, 71, 0.05)')
styles.addVar('--shadow-sm', '0 1px 3px rgba(23, 52, 71, 0.06)')
styles.addVar('--shadow-md', '0 4px 12px rgba(23, 52, 71, 0.08)')
styles.addVar('--shadow-lg', '0 12px 32px rgba(23, 52, 71, 0.10)')
styles.addVar('--radius-sm', '8px')
styles.addVar('--radius-md', '14px')
styles.addVar('--radius-lg', '20px')
styles.addVar('--radius-xl', '30px')
styles.addVar('--sidebar-width', '240px')
styles.addVar('--header-height', '56px')
styles.addVar('--statusbar-height', '32px')
styles.addVar('--status-draft', '#8a95a0')
styles.addVar('--status-sent', '#3b82f6')
styles.addVar('--status-approved', '#22c55e')
styles.addVar('--status-rejected', '#ef4444')
styles.addVar('--status-cancelled', '#a1a1aa')
styles.addVar('--status-unpaid', '#f59e0b')
styles.addVar('--status-paid', '#22c55e')
styles.addVar('--status-overdue', '#ef4444')

// ── Layout ────────────────────────────────────────────

styles.addClass('app-shell', {
  display: 'grid',
  gridTemplateColumns: 'var(--sidebar-width) 1fr',
  gridTemplateRows: 'var(--header-height) 1fr var(--statusbar-height)',
  minHeight: '100vh',
})

styles.addClass('app-shell--sidebar-closed', {
  gridTemplateColumns: '0px 1fr',
})

styles.addClass('sidebar', {
  gridRow: '1 / 4',
  background: 'var(--bg-dark)',
  color: 'var(--text-light)',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  transition: 'width 0.2s ease',
})

styles.addClass('sidebar-brand', {
  padding: '16px 20px',
  borderBottom: '1px solid rgba(255,255,255,0.08)',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  height: 'var(--header-height)',
})

styles.addClass('sidebar-brand-name', {
  fontSize: '15px',
  fontWeight: '700',
  letterSpacing: '0.02em',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

styles.addClass('sidebar-nav', {
  flex: '1',
  padding: '8px',
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  overflowY: 'auto',
})

styles.addClass('nav-item', {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '10px 12px',
  borderRadius: 'var(--radius-sm)',
  fontSize: '13px',
  fontWeight: '500',
  color: 'rgba(255,250,244,0.65)',
  transition: 'background 0.15s, color 0.15s',
  cursor: 'pointer',
})

styles.addPseudoClass('hover', {
  background: 'rgba(255,250,244,0.08)',
  color: 'var(--text-light)',
}, '.nav-item')

styles.addClass('nav-item--active', {
  background: 'rgba(255,250,244,0.18)',
  color: 'var(--text-light)',
  fontWeight: '600',
  borderLeft: '3px solid var(--accent-orange)',
  paddingLeft: '9px',
})

styles.addClass('nav-item-icon', {
  width: '18px',
  height: '18px',
  flexShrink: 0,
  opacity: '0.7',
})

styles.addClass('nav-item--active .nav-item-icon', {
  opacity: '1',
})

styles.addClass('nav-badge', {
  marginLeft: 'auto',
  background: 'var(--accent-orange)',
  color: '#fff',
  fontSize: '11px',
  fontWeight: '700',
  padding: '2px 7px',
  borderRadius: '999px',
  minWidth: '20px',
  textAlign: 'center',
})

styles.addClass('nav-divider', {
  height: '1px',
  background: 'rgba(255,255,255,0.08)',
  margin: '8px 12px',
})

styles.addClass('header-bar', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 24px',
  background: 'var(--bg-card)',
  borderBottom: '1px solid var(--border-color)',
})

styles.addClass('header-title', {
  fontSize: '16px',
  fontWeight: '700',
})

styles.addClass('header-actions', {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
})

styles.addClass('main-content', {
  padding: '24px',
  overflowY: 'auto',
  background: 'var(--bg-primary)',
})

styles.addClass('status-bar', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 20px',
  fontSize: '11px',
  color: '#5f6e7b',
  background: 'var(--bg-card)',
  borderTop: '1px solid var(--border-color)',
})

styles.addClass('sidebar-toggle', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--text-secondary)',
  transition: 'background 0.15s',
})

styles.addPseudoClass('hover', {
  background: 'rgba(23,52,71,0.06)',
}, '.sidebar-toggle')

styles.addClass('sidebar-overlay', {
  display: 'none',
})

// ── Buttons ───────────────────────────────────────────

styles.addClass('btn', {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  padding: '8px 16px',
  fontSize: '13px',
  fontWeight: '600',
  borderRadius: 'var(--radius-sm)',
  transition: 'all 0.15s ease',
  whiteSpace: 'nowrap',
})

styles.addClass('btn-primary', {
  background: 'var(--accent-orange)',
  color: '#3d1f0a',
  boxShadow: '0 2px 8px rgba(241,143,90,0.25)',
})

styles.addPseudoClass('hover', {
  background: '#e07a45',
  transform: 'translateY(-1px)',
}, '.btn-primary')

styles.addClass('btn-secondary', {
  background: 'var(--bg-card)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-color)',
})

styles.addPseudoClass('hover', {
  background: '#fff',
}, '.btn-secondary')

styles.addClass('btn-ghost', {
  color: 'var(--text-secondary)',
})

styles.addPseudoClass('hover', {
  background: 'rgba(23,52,71,0.04)',
  color: 'var(--text-primary)',
}, '.btn-ghost')

styles.addClass('btn-danger', {
  background: '#fef2f2',
  color: '#dc2626',
  border: '1px solid #fecaca',
})

styles.addPseudoClass('hover', {
  background: '#fee2e2',
}, '.btn-danger')

styles.addClass('btn-sm', {
  padding: '5px 10px',
  fontSize: '12px',
})

styles.addClass('btn-icon', {
  padding: '6px',
  width: '32px',
  height: '32px',
})

// ── Card ──────────────────────────────────────────────

styles.addClass('card', {
  background: 'var(--bg-card)',
  borderRadius: 'var(--radius-lg)',
  padding: '20px',
  border: '1px solid var(--border-color)',
  boxShadow: 'var(--shadow-sm)',
})

styles.addClass('stat-card', {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
})

styles.addClass('stat-card-label', {
  fontSize: '12px',
  fontWeight: '600',
  color: '#5f6e7b',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
})

styles.addClass('stat-card-value', {
  fontSize: '28px',
  fontWeight: '800',
  lineHeight: '1.1',
})

styles.addClass('stat-card-change', {
  fontSize: '12px',
  color: 'var(--accent-teal)',
})

// ── Badge ─────────────────────────────────────────────

styles.addClass('badge', {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '3px 10px',
  fontSize: '11px',
  fontWeight: '700',
  borderRadius: '999px',
  textTransform: 'capitalize',
})

styles.addClass('badge-draft', { background: '#f1f5f9', color: '#475569' })
styles.addClass('badge-sent', { background: '#eff6ff', color: '#2563eb' })
styles.addClass('badge-approved', { background: '#f0fdf4', color: '#15803d' })
styles.addClass('badge-rejected', { background: '#fef2f2', color: '#b91c1c' })
styles.addClass('badge-cancelled', { background: '#f4f4f5', color: '#71717a' })
styles.addClass('badge-unpaid', { background: '#fffbeb', color: '#b45309' })
styles.addClass('badge-partial', { background: '#eff6ff', color: '#2563eb' })
styles.addClass('badge-paid', { background: '#f0fdf4', color: '#15803d' })
styles.addClass('badge-overdue', { background: '#fef2f2', color: '#b91c1c' })

// ── Modal ─────────────────────────────────────────────

styles.addClass('modal-overlay', {
  position: 'fixed',
  inset: 0,
  background: 'rgba(23,52,71,0.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: '1000',
  backdropFilter: 'blur(2px)',
})

styles.addClass('modal-content', {
  background: '#fff',
  borderRadius: 'var(--radius-xl)',
  padding: '28px',
  width: '90%',
  maxWidth: '520px',
  maxHeight: '85vh',
  overflowY: 'auto',
  boxShadow: 'var(--shadow-lg)',
})

styles.addClass('modal-header', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '20px',
})

styles.addClass('modal-title', {
  fontSize: '18px',
  fontWeight: '700',
})

// ── Toast ─────────────────────────────────────────────

styles.addClass('toast-container', {
  position: 'fixed',
  bottom: '48px',
  right: '20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  zIndex: '2000',
})

styles.addClass('toast', {
  padding: '12px 20px',
  borderRadius: 'var(--radius-md)',
  fontSize: '13px',
  fontWeight: '500',
  boxShadow: 'var(--shadow-md)',
  animation: 'toast-in 0.2s ease',
})

styles.addClass('toast-success', { background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' })
styles.addClass('toast-error', { background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' })
styles.addClass('toast-info', { background: '#eff6ff', color: '#1e40af', border: '1px solid #bfdbfe' })

styles.keyframe('toast-in', {
  '0%': { opacity: 0, transform: 'translateY(12px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' },
})

// ── Empty State ───────────────────────────────────────

styles.addClass('empty-state', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px 20px',
  textAlign: 'center',
  gap: '12px',
})

styles.addClass('empty-state-icon', {
  width: '48px',
  height: '48px',
  color: 'var(--text-muted)',
  opacity: '0.5',
})

styles.addClass('empty-state-text', {
  fontSize: '14px',
  color: 'var(--text-secondary)',
})

// ── DataTable ─────────────────────────────────────────

styles.addClass('data-table', {
  width: '100%',
  borderCollapse: 'collapse',
})

styles.addClass('data-table th', {
  textAlign: 'left',
  padding: '10px 14px',
  fontSize: '11px',
  fontWeight: '700',
  color: '#5f6e7b',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  borderBottom: '2px solid var(--border-color)',
  cursor: 'pointer',
  userSelect: 'none',
  whiteSpace: 'nowrap',
})

styles.addPseudoClass('hover', {
  color: 'var(--text-primary)',
}, '.data-table th')

styles.addClass('data-table td', {
  padding: '12px 14px',
  fontSize: '13px',
  borderBottom: '1px solid var(--border-light)',
  verticalAlign: 'middle',
})

styles.addPseudoClass('hover', {
  background: 'rgba(247,241,233,0.6)',
}, '.data-table tr')

styles.addClass('data-table .col-number', {
  fontFamily: 'monospace',
  fontWeight: '600',
  color: 'var(--accent-teal)',
})

styles.addClass('data-table .col-amount', {
  textAlign: 'right',
  fontFamily: 'monospace',
  fontWeight: '600',
})

styles.addClass('data-table .col-actions', {
  textAlign: 'right',
  whiteSpace: 'nowrap',
})

styles.addClass('sort-indicator', {
  display: 'inline-block',
  marginLeft: '4px',
  fontSize: '10px',
  opacity: '0.5',
})

styles.addClass('sort-indicator--active', {
  opacity: '1',
  color: 'var(--accent-orange)',
})

// ── Forms ─────────────────────────────────────────────

styles.addClass('form-group', {
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
})

styles.addClass('form-label', {
  fontSize: '12px',
  fontWeight: '600',
  color: 'var(--text-secondary)',
})

styles.addClass('form-input', {
  padding: '9px 12px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-color)',
  background: '#fff',
  fontSize: '13px',
  color: 'var(--text-primary)',
  transition: 'border-color 0.15s, box-shadow 0.15s',
  outline: 'none',
  width: '100%',
})

styles.addPseudoClass('focus', {
  borderColor: 'var(--accent-teal)',
  boxShadow: '0 0 0 3px rgba(47,125,109,0.1)',
}, '.form-input')

styles.addClass('form-input--error', {
  borderColor: '#ef4444',
})

styles.addClass('form-error', {
  fontSize: '11px',
  color: '#ef4444',
})

styles.addClass('form-row', {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: '16px',
})

styles.addClass('form-section', {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
})

styles.addClass('form-section-title', {
  fontSize: '14px',
  fontWeight: '700',
  color: 'var(--text-primary)',
  paddingBottom: '8px',
  borderBottom: '1px solid var(--border-color)',
})

styles.addClass('form-actions', {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '10px',
  paddingTop: '16px',
  borderTop: '1px solid var(--border-color)',
  marginTop: '8px',
})

styles.addClass('form-select', {
  padding: '9px 12px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-color)',
  background: '#fff',
  fontSize: '13px',
  color: 'var(--text-primary)',
  outline: 'none',
  width: '100%',
  cursor: 'pointer',
})

styles.addClass('form-textarea', {
  padding: '9px 12px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-color)',
  background: '#fff',
  fontSize: '13px',
  color: 'var(--text-primary)',
  outline: 'none',
  width: '100%',
  minHeight: '80px',
  resize: 'vertical',
  fontFamily: 'inherit',
  lineHeight: '1.5',
})

styles.addClass('items-table', {
  width: '100%',
})

styles.addClass('items-table th', {
  textAlign: 'left',
  padding: '8px 10px',
  fontSize: '11px',
  fontWeight: '700',
  color: 'var(--text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  borderBottom: '1px solid var(--border-color)',
})

styles.addClass('items-table td', {
  padding: '6px 4px',
  borderBottom: '1px solid var(--border-light)',
  verticalAlign: 'middle',
})

styles.addClass('items-table input', {
  width: '100%',
  padding: '7px 8px',
  border: '1px solid transparent',
  borderRadius: '6px',
  fontSize: '13px',
  outline: 'none',
  background: 'transparent',
})

styles.addPseudoClass('focus', {
  borderColor: 'var(--accent-teal)',
  background: '#fff',
}, '.items-table input')

styles.addClass('summary-box', {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  marginTop: '12px',
  padding: '16px',
  background: 'var(--bg-card)',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border-color)',
})

styles.addClass('summary-row', {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '13px',
  color: 'var(--text-secondary)',
})

styles.addClass('summary-row--total', {
  fontSize: '16px',
  fontWeight: '800',
  color: 'var(--text-primary)',
  paddingTop: '8px',
  borderTop: '2px solid var(--border-color)',
  marginTop: '4px',
})

// ── Mobile ────────────────────────────────────────────

styles.mediaMaxWidth('768px', {
  '.app-shell': {
    gridTemplateColumns: '1fr !important',
  },
  '.app-shell--sidebar-closed': {
    gridTemplateColumns: '1fr !important',
  },
  '.sidebar': {
    position: 'fixed !important',
    zIndex: '100 !important',
    top: '0',
    left: '0',
    bottom: '0',
    width: '240px !important',
    transform: 'translateX(-100%)',
    transition: 'transform 0.2s ease',
  },
  '.sidebar--open': {
    transform: 'translateX(0) !important',
  },
  '.sidebar-overlay': {
    display: 'block !important',
    position: 'fixed !important',
    inset: '0 !important',
    background: 'rgba(0,0,0,0.4) !important',
    zIndex: '99 !important',
  },
  '.header-bar': {
    gridColumn: '1 !important',
  },
  '.main-content': {
    gridColumn: '1 !important',
    padding: '12px !important',
  },
  '.status-bar': {
    gridColumn: '1 !important',
  },
  '.form-row': {
    flexDirection: 'column !important',
  },
  '.data-table': {
    fontSize: '12px !important',
  },
  '.data-table th, .data-table td': {
    padding: '6px 8px !important',
  },
  '.card:has(.data-table)': {
    overflowX: 'auto !important',
  },
  '.filter-tabs': {
    flexWrap: 'wrap !important',
  },
  '.card': {
    padding: '12px !important',
  },
})

// ── Print ─────────────────────────────────────────────

styles.mediaPrint({
  '.sidebar, .header-bar, .status-bar, .toast-container, .btn, .modal-overlay': {
    display: 'none !important',
  },
  '.app-shell': {
    display: 'block !important',
    gridTemplateColumns: '1fr !important',
  },
  '.main-content': {
    padding: '0 !important',
  },
  body: {
    background: '#fff !important',
    color: '#000 !important',
  },
  '.print-document': {
    display: 'block !important',
    maxWidth: '210mm',
    margin: '0 auto',
    padding: '20mm',
    fontSize: '12px',
    lineHeight: '1.5',
  },
  '.print-header': {
    display: 'flex !important',
    justifyContent: 'space-between',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #000',
  },
  '.print-title': {
    fontSize: '24px',
    fontWeight: '800',
  },
  '.print-table': {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
  },
  '.print-table th': {
    textAlign: 'left',
    padding: '8px 12px',
    borderBottom: '2px solid #000',
    fontSize: '11px',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  '.print-table td': {
    padding: '8px 12px',
    borderBottom: '1px solid #ddd',
  },
  '.print-totals': {
    marginTop: '20px',
    textAlign: 'right',
  },
})

// ── Inject ────────────────────────────────────────────

export function injectAllStyles() {
  styles.inject('quotation-app-styles')
}
