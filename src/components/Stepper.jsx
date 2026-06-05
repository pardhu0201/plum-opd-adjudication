import { C } from '../constants/theme.js'
import { STEP_LABELS } from '../constants/policy.js'

export default function Stepper({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 24 }}>
      {STEP_LABELS.map((label, i) => (
        <div key={label} style={{ display: "flex", alignItems: "center", flex: i < STEP_LABELS.length - 1 ? 1 : "none" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <div style={{
              width: 26, height: 26, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 600,
              background: i < current ? C.success : i === current ? C.accent : C.neutralLight,
              color: i <= current ? C.white : C.textMuted,
              border: `1px solid ${i < current ? C.success : i === current ? C.accent : C.border}`,
            }}>
              {i < current
                ? <i className="ti ti-check" style={{ fontSize: 12 }} />
                : i + 1
              }
            </div>
            <span style={{
              fontSize: 11,
              color: i === current ? C.accent : i < current ? C.success : C.textMuted,
              fontWeight: i === current ? 600 : 400,
              whiteSpace: "nowrap",
            }}>
              {label}
            </span>
          </div>
          {i < STEP_LABELS.length - 1 && (
            <div style={{
              flex: 1, height: 1,
              background: i < current ? C.success : C.border,
              margin: "0 6px", marginBottom: 18,
            }} />
          )}
        </div>
      ))}
    </div>
  )
}
