/**
 * OPD Claim Adjudication Tool
 * Author: Pardhu Bathula — B.Tech AI & DS, IIIT Sri City
 * Assignment: Plum Health Insurance — AI Automation Engineer Intern
 */

import { useState, useRef } from "react"
import { BLANK_FORM, DOCTOR_LIST, DIAGNOSES, TEST_CASES } from "./constants/policy.js"
import { C, TAG_CONFIG, INPUT_STYLE } from "./constants/theme.js"
import { runAdjudication, PROCESSING_MESSAGES } from "./utils/adjudicate.js"
import { inr } from "./utils/format.js"
import Stepper from "./components/Stepper.jsx"
import BillChart from "./components/BillChart.jsx"
import DecisionResult from "./components/DecisionResult.jsx"
import {
  Field, AmountField, RadioGroup, SectionTitle,
  Card, PrimaryButton, SecondaryButton, ErrorBanner,
} from "./components/ui.jsx"

export default function App() {
  const [step,      setStep]      = useState(0)
  const [form,      setForm]      = useState({
    ...BLANK_FORM,
    memberId: "EMP001", memberName: "Rajesh Kumar",
    joinDate: "2024-01-01", claimDate: "2024-11-01",
    hospital: "City Clinic", consultation: 1000, diagnostic: 500,
    doctorName: "Dr. Sharma", doctorReg: "KA/45678/2015",
    diagnosis: "Viral fever", notes: "CBC and Dengue test. Paracetamol 650mg.", hasPrescription: true,
  })
  const [result,    setResult]    = useState(null)
  const [error,     setError]     = useState(null)
  const [statusMsg, setStatusMsg] = useState("")
  const intervalRef = useRef(null)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  // Recalculate total whenever a bill component changes
  const setComponent = (key, val) => {
    setForm(f => {
      const updated = { ...f, [key]: val }
      return updated
    })
  }

  const claimedTotal = form.consultation + form.pharmacy + form.diagnostic + form.dental + form.altMed

  const loadTestCase = (data) => {
    setForm({ ...data })
    setResult(null)
    setError(null)
    setStep(0)
  }

  const startStatusCycle = () => {
    let i = 0
    setStatusMsg(PROCESSING_MESSAGES[0])
    intervalRef.current = setInterval(() => {
      i = (i + 1) % PROCESSING_MESSAGES.length
      setStatusMsg(PROCESSING_MESSAGES[i])
    }, 1100)
  }

  const stopStatusCycle = () => clearInterval(intervalRef.current)

  const handleSubmit = async () => {
    setError(null)
    setStep(2)
    startStatusCycle()
    try {
      const decision = await runAdjudication(form, claimedTotal)
      setResult(decision)
      setStep(3)
    } catch (err) {
      setError(err.message)
      setStep(1)
    } finally {
      stopStatusCycle()
    }
  }

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", maxWidth: 760, margin: "0 auto", padding: "20px 16px", color: C.text, background: "#f9fafb", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 8, padding: "14px 20px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: C.text }}>OPD Claim Adjudication</h1>
          <p style={{ margin: "2px 0 0 0", fontSize: 12, color: C.textMuted }}>Plum Health Insurance — automated decision engine</p>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: C.textMuted, marginRight: 2 }}>Test cases:</span>
          {TEST_CASES.map(tc => {
            const cfg = TAG_CONFIG[tc.tag] || TAG_CONFIG.APPROVED
            return (
              <button
                key={tc.label}
                onClick={() => loadTestCase(tc.data)}
                style={{ fontSize: 11, padding: "3px 9px", borderRadius: 4, border: `1px solid ${cfg.color}40`, background: cfg.bg, color: cfg.color, cursor: "pointer", fontWeight: 500, whiteSpace: "nowrap" }}
              >
                {tc.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main panel */}
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 8, padding: "20px" }}>
        <Stepper current={step} />

        {/* Step 0 — Member Info */}
        {step === 0 && (
          <div>
            <SectionTitle>Member details</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
              <Field label="Member ID" required>
                <input style={INPUT_STYLE} value={form.memberId} onChange={e => set("memberId", e.target.value)} placeholder="e.g. EMP001" />
              </Field>
              <Field label="Full name" required>
                <input style={INPUT_STYLE} value={form.memberName} onChange={e => set("memberName", e.target.value)} placeholder="e.g. Rajesh Kumar" />
              </Field>
              <Field label="Policy join date" required>
                <input type="date" style={INPUT_STYLE} value={form.joinDate} onChange={e => set("joinDate", e.target.value)} />
              </Field>
              <Field label="Treatment date" required>
                <input type="date" style={INPUT_STYLE} value={form.claimDate} onChange={e => set("claimDate", e.target.value)} />
              </Field>
              <Field label="Hospital / clinic" required>
                <input style={INPUT_STYLE} value={form.hospital} onChange={e => set("hospital", e.target.value)} placeholder="e.g. Apollo Hospitals" />
              </Field>
              <Field label="Same-day prior claims (fraud check)">
                <input type="number" min={0} max={10} style={INPUT_STYLE} value={form.sameDay} onChange={e => set("sameDay", Number(e.target.value))} />
              </Field>
            </div>
            <Field label="Cashless request">
              <RadioGroup
                value={form.cashless}
                onChange={v => set("cashless", v)}
                options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]}
              />
            </Field>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
              <PrimaryButton onClick={() => setStep(1)} disabled={!form.memberId || !form.memberName}>
                Next <i className="ti ti-arrow-right" style={{ fontSize: 15 }} />
              </PrimaryButton>
            </div>
          </div>
        )}

        {/* Step 1 — Claim Details */}
        {step === 1 && (
          <div>
            <SectionTitle>Prescription &amp; diagnosis</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
              <Field label="Prescription submitted">
                <RadioGroup value={form.hasPrescription} onChange={v => set("hasPrescription", v)} options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} />
              </Field>
              <Field label="Pre-authorisation obtained">
                <RadioGroup value={form.hasPreAuth} onChange={v => set("hasPreAuth", v)} options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} />
              </Field>
              <Field label="Doctor name">
                <select style={INPUT_STYLE} value={form.doctorName} onChange={e => {
                  const d = DOCTOR_LIST.find(x => x.name === e.target.value)
                  set("doctorName", e.target.value)
                  if (d) set("doctorReg", d.reg)
                }}>
                  {DOCTOR_LIST.map(d => <option key={d.name}>{d.name}</option>)}
                </select>
              </Field>
              <Field label="Registration number">
                <input style={INPUT_STYLE} value={form.doctorReg} onChange={e => set("doctorReg", e.target.value)} placeholder="STATE/NUMBER/YEAR" />
              </Field>
              <Field label="Diagnosis" required>
                <select style={INPUT_STYLE} value={form.diagnosis} onChange={e => set("diagnosis", e.target.value)}>
                  {DIAGNOSES.map(d => <option key={d}>{d}</option>)}
                </select>
              </Field>
              <Field label="Additional notes">
                <input style={INPUT_STYLE} value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Any relevant context" />
              </Field>
            </div>

            <div style={{ height: 1, background: C.border, margin: "14px 0" }} />
            <SectionTitle>Bill breakdown</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0 16px" }}>
              <AmountField label="Consultation fee"      value={form.consultation} onChange={v => setComponent("consultation", v)} />
              <AmountField label="Pharmacy / medicines"  value={form.pharmacy}     onChange={v => setComponent("pharmacy", v)}     />
              <AmountField label="Diagnostic tests"      value={form.diagnostic}   onChange={v => setComponent("diagnostic", v)}   />
              <AmountField label="Dental procedures"     value={form.dental}       onChange={v => setComponent("dental", v)}       />
              <AmountField label="Alternative medicine"  value={form.altMed}        onChange={v => setComponent("altMed", v)}       />
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", marginBottom: 12 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: C.textMuted, marginBottom: 4 }}>Total claimed</label>
                <div style={{ padding: "7px 10px", background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 6, fontSize: 14, fontWeight: 600, color: C.accent }}>
                  {inr(claimedTotal)}
                </div>
              </div>
            </div>

            <BillChart form={form} />
            <ErrorBanner message={error} />

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
              <SecondaryButton onClick={() => setStep(0)}>
                <i className="ti ti-arrow-left" style={{ fontSize: 15 }} /> Back
              </SecondaryButton>
              <PrimaryButton onClick={handleSubmit}>
                <i className="ti ti-cpu" style={{ fontSize: 15 }} /> Run adjudication
              </PrimaryButton>
            </div>
          </div>
        )}

        {/* Step 2 — Processing */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 260, gap: 16 }}>
            <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
            <div style={{ width: 36, height: 36, border: `3px solid ${C.border}`, borderTop: `3px solid ${C.accent}`, borderRadius: "50%", animation: "spin 0.9s linear infinite" }} />
            <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: C.text }}>{statusMsg}</p>
            <p style={{ margin: 0, fontSize: 12, color: C.textMuted }}>Claim: {form.memberName} — {inr(claimedTotal)}</p>
          </div>
        )}

        {/* Step 3 — Result */}
        {step === 3 && result && (
          <DecisionResult
            result={result}
            form={form}
            claimedTotal={claimedTotal}
            onEdit={() => { setStep(1); setResult(null) }}
            onNew={() => { setStep(0); setResult(null); setForm(BLANK_FORM) }}
          />
        )}
      </div>

      <p style={{ textAlign: "center", fontSize: 11, color: C.textMuted, marginTop: 16 }}>
        Built by Pardhu Bathula — B.Tech AI &amp; DS, IIIT Sri City &nbsp;|&nbsp; Plum internship assignment, 2024
      </p>
    </div>
  )
}
