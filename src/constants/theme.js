// Design tokens — single source of truth for colours and shared styles

export const C = {
  accent:       "#2563eb",
  accentLight:  "#eff6ff",
  accentBorder: "#bfdbfe",
  success:      "#16a34a",
  successLight: "#f0fdf4",
  successBorder:"#bbf7d0",
  danger:       "#dc2626",
  dangerLight:  "#fef2f2",
  dangerBorder: "#fecaca",
  warning:      "#d97706",
  warningLight: "#fffbeb",
  warningBorder:"#fde68a",
  neutralLight: "#f9fafb",
  text:         "#111827",
  textMuted:    "#6b7280",
  border:       "#e5e7eb",
  white:        "#ffffff",
}

export const STATUS_CONFIG = {
  APPROVED:      { bg: C.successLight, color: C.success,  border: C.successBorder,  label: "Approved"      },
  REJECTED:      { bg: C.dangerLight,  color: C.danger,   border: C.dangerBorder,   label: "Rejected"      },
  PARTIAL:       { bg: C.warningLight, color: C.warning,  border: C.warningBorder,  label: "Partial"       },
  MANUAL_REVIEW: { bg: C.accentLight,  color: C.accent,   border: C.accentBorder,   label: "Manual Review" },
}

export const TAG_CONFIG = {
  APPROVED:      { color: C.success,  bg: C.successLight  },
  REJECTED:      { color: C.danger,   bg: C.dangerLight   },
  PARTIAL:       { color: C.warning,  bg: C.warningLight  },
  MANUAL_REVIEW: { color: C.accent,   bg: C.accentLight   },
}

export const INPUT_STYLE = {
  width: "100%",
  padding: "7px 10px",
  border: `1px solid ${C.border}`,
  borderRadius: 6,
  fontSize: 14,
  color: C.text,
  background: C.white,
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
}
