import { C, STATUS_CONFIG, INPUT_STYLE } from '../constants/theme.js'

export function Label({ text, required }) {
  return (
    <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: C.textMuted, marginBottom: 4 }}>
      {text}
      {required && <span style={{ color: C.danger, marginLeft: 2 }}>*</span>}
    </label>
  )
}

export function Field({ label, required, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <Label text={label} required={required} />
      {children}
    </div>
  )
}

export function SectionTitle({ children }) {
  return (
    <p style={{
      fontSize: 11, fontWeight: 600, letterSpacing: "0.06em",
      textTransform: "uppercase", color: C.textMuted, margin: "0 0 10px 0",
    }}>
      {children}
    </p>
  )
}

export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.white, border: `1px solid ${C.border}`,
      borderRadius: 8, padding: "14px 16px", ...style,
    }}>
      {children}
    </div>
  )
}

export function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.MANUAL_REVIEW
  return (
    <span style={{
      display: "inline-block", padding: "2px 10px",
      background: cfg.bg, color: cfg.color,
      border: `1px solid ${cfg.border}`,
      borderRadius: 4, fontSize: 12, fontWeight: 600,
    }}>
      {cfg.label}
    </span>
  )
}

export function RadioGroup({ value, onChange, options }) {
  return (
    <div style={{ display: "flex", gap: 16, marginTop: 2 }}>
      {options.map(opt => (
        <label key={String(opt.value)} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, cursor: "pointer" }}>
          <input
            type="radio"
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
          />
          {opt.label}
        </label>
      ))}
    </div>
  )
}

export function AmountField({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <Label text={label} />
      <div style={{ position: "relative" }}>
        <span style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", fontSize: 13, color: C.textMuted }}>
          Rs.
        </span>
        <input
          type="number"
          min={0}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{ ...INPUT_STYLE, paddingLeft: 34 }}
        />
      </div>
    </div>
  )
}

export function PrimaryButton({ onClick, disabled, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? C.textMuted : C.accent,
        color: C.white, border: "none", borderRadius: 6,
        padding: "8px 22px", fontSize: 14, fontWeight: 500,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", gap: 6,
      }}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: C.white, color: C.textMuted,
        border: `1px solid ${C.border}`, borderRadius: 6,
        padding: "8px 18px", fontSize: 14, cursor: "pointer",
        display: "flex", alignItems: "center", gap: 6,
      }}
    >
      {children}
    </button>
  )
}

export function ErrorBanner({ message }) {
  if (!message) return null
  return (
    <div style={{
      background: "#fef2f2", border: "1px solid #fecaca",
      borderRadius: 6, padding: "9px 12px",
      color: C.danger, fontSize: 13, marginTop: 12,
    }}>
      <i className="ti ti-alert-circle" style={{ marginRight: 6 }} />
      {message}
    </div>
  )
}
