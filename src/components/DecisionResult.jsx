import { C } from '../constants/theme.js'
import { STATUS_CONFIG } from '../constants/theme.js'
import { inr } from '../utils/format.js'
import { Card, SectionTitle, StatusBadge } from './ui.jsx'

function ConfidenceBar({ score }) {
  const pct = Math.round((score || 0) * 100)
  const color = pct >= 80 ? C.success : pct >= 60 ? C.warning : C.danger
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 12, color: C.textMuted }}>Model confidence</span>
        <span style={{ fontSize: 12, fontWeight: 600, color }}>{pct}%</span>
      </div>
      <div style={{ height: 5, background: C.neutralLight, borderRadius: 99, border: `1px solid ${C.border}` }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 99 }} />
      </div>
    </div>
  )
}

function DeductionTable({ claimed, deductions }) {
  const rows = Object.entries(deductions || {}).filter(([, v]) => v > 0)
  const totalDeducted = rows.reduce((s, [, v]) => s + v, 0)
  const net = claimed - totalDeducted

  return (
    <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
      <tbody>
        <tr>
          <td style={{ padding: "4px 0", color: C.textMuted }}>Claimed amount</td>
          <td style={{ padding: "4px 0", textAlign: "right", fontWeight: 500 }}>{inr(claimed)}</td>
        </tr>
        {rows.map(([key, val]) => (
          <tr key={key}>
            <td style={{ padding: "4px 0", color: C.textMuted, textTransform: "capitalize" }}>
              — {key.replace(/_/g, " ")}
            </td>
            <td style={{ padding: "4px 0", textAlign: "right", color: C.danger }}>- {inr(val)}</td>
          </tr>
        ))}
        {rows.length > 0 && (
          <tr style={{ borderTop: `1px solid ${C.border}` }}>
            <td style={{ padding: "6px 0 0 0", fontWeight: 600 }}>Net approved</td>
            <td style={{ padding: "6px 0 0 0", textAlign: "right", fontWeight: 600, color: C.success }}>{inr(net)}</td>
          </tr>
        )}
      </tbody>
    </table>
  )
}

export default function DecisionResult({ result, form, claimedTotal, onEdit, onNew }) {
  const cfg = STATUS_CONFIG[result.decision] || STATUS_CONFIG.MANUAL_REVIEW
  const allFlags = [...(result.rejection_reasons || []), ...(result.flags || [])]

  return (
    <div>
      {/* Decision header */}
      <div style={{
        background: cfg.bg, border: `1px solid ${cfg.border}`,
        borderRadius: 8, padding: "14px 16px", marginBottom: 14,
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div>
            <p style={{ margin: "0 0 6px 0", fontSize: 12, color: C.textMuted }}>
              Claim {form.memberId} — {form.memberName} — {form.claimDate}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <StatusBadge status={result.decision} />
              <span style={{ fontSize: 12, color: C.textMuted }}>{result.extracted_data?.treatment_type || "—"}</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, color: C.text }}>
              {inr(result.approved_amount)}
              <span style={{ fontSize: 13, fontWeight: 400, color: C.textMuted, marginLeft: 8 }}>
                approved of {inr(claimedTotal)}
              </span>
            </div>
          </div>
          <div style={{ textAlign: "right", fontSize: 13 }}>
            <p style={{ margin: "0 0 2px 0", color: C.textMuted, fontSize: 12 }}>Diagnosis</p>
            <p style={{ margin: "0 0 4px 0", fontWeight: 500 }}>{result.extracted_data?.diagnosis || form.diagnosis}</p>
            <p style={{ margin: 0, color: C.textMuted, fontSize: 12 }}>{result.extracted_data?.doctor_name || form.doctorName}</p>
            <p style={{ margin: 0, color: C.textMuted, fontSize: 11, fontFamily: "monospace" }}>{result.extracted_data?.doctor_reg || form.doctorReg}</p>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <ConfidenceBar score={result.confidence_score} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        {/* Reasoning */}
        <Card>
          <SectionTitle>Adjudication reasoning</SectionTitle>
          <ol style={{ margin: 0, paddingLeft: 18 }}>
            {(result.reasoning_steps || []).map((s, i) => (
              <li key={i} style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6, marginBottom: 4 }}>{s}</li>
            ))}
          </ol>
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Deductions */}
          <Card>
            <SectionTitle>Deduction breakdown</SectionTitle>
            <DeductionTable claimed={claimedTotal} deductions={result.deductions} />
          </Card>

          {/* Flags */}
          {allFlags.length > 0 && (
            <Card style={{ background: "#fffbeb", border: "1px solid #fde68a" }}>
              <SectionTitle>Flags &amp; rejection reasons</SectionTitle>
              {allFlags.map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 4 }}>
                  <i className="ti ti-alert-triangle" style={{ fontSize: 13, color: C.warning, marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: C.text }}>{f}</span>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>

      {/* Extracted metadata */}
      <Card style={{ marginBottom: 12 }}>
        <SectionTitle>Extracted claim data</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {[
            ["Network hospital",       result.extracted_data?.is_network_hospital    ? "Yes"     : "No",       result.extracted_data?.is_network_hospital    ? C.success : C.textMuted],
            ["Prescription valid",     result.extracted_data?.has_prescription       ? "Yes"     : "Missing",  result.extracted_data?.has_prescription       ? C.success : C.danger  ],
            ["Pre-auth required",      result.extracted_data?.pre_auth_required      ? "Yes"     : "No",       result.extracted_data?.pre_auth_required      ? C.warning : C.success ],
            ["Waiting period concern", result.extracted_data?.waiting_period_concern ? "Yes"     : "None",     result.extracted_data?.waiting_period_concern ? C.danger  : C.success ],
            ["Treatment category",     result.extracted_data?.treatment_type         || "—",                   C.text                                                                ],
            ["Excluded items",         (result.extracted_data?.excluded_items || []).join(", ") || "None",     C.textMuted                                                           ],
          ].map(([label, val, color]) => (
            <div key={label} style={{ background: C.neutralLight, borderRadius: 6, padding: "8px 10px" }}>
              <p style={{ margin: "0 0 2px 0", fontSize: 11, color: C.textMuted }}>{label}</p>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color }}>{val}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Notes and next steps */}
      {(result.notes || result.next_steps) && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
          {result.notes && (
            <Card>
              <SectionTitle>Notes</SectionTitle>
              <p style={{ margin: 0, fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{result.notes}</p>
            </Card>
          )}
          {result.next_steps && (
            <Card>
              <SectionTitle>Next steps</SectionTitle>
              <p style={{ margin: 0, fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{result.next_steps}</p>
            </Card>
          )}
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={onEdit} style={{ flex: 1, background: C.white, color: C.textMuted, border: `1px solid ${C.border}`, borderRadius: 6, padding: "9px", fontSize: 14, cursor: "pointer" }}>
          Edit claim
        </button>
        <button onClick={onNew} style={{ flex: 1, background: C.accent, color: C.white, border: "none", borderRadius: 6, padding: "9px", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
          New claim
        </button>
      </div>
    </div>
  )
}
