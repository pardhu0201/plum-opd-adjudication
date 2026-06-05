import { SYSTEM_PROMPT } from '../constants/policy.js'

/**
 * Sends a claim to the Claude API and returns a structured adjudication result.
 * @param {object} form - The claim form data
 * @param {number} claimedTotal - Sum of all bill components
 * @returns {Promise<object>} Parsed JSON decision from the LLM
 */
export async function runAdjudication(form, claimedTotal) {
  const payload = `CLAIM:
Member ID: ${form.memberId} | Name: ${form.memberName}
Policy join date: ${form.joinDate} | Treatment date: ${form.claimDate}
Hospital: ${form.hospital} | Cashless: ${form.cashless} | Same-day prior claims: ${form.sameDay}

DOCUMENTS:
Prescription present: ${form.hasPrescription} | Doctor: ${form.doctorName} | Reg no: ${form.doctorReg}
Diagnosis: ${form.diagnosis} | Pre-authorisation obtained: ${form.hasPreAuth}

BILL:
Consultation: Rs.${form.consultation}
Pharmacy: Rs.${form.pharmacy}
Diagnostics: Rs.${form.diagnostic}
Dental: Rs.${form.dental}
Alternative medicine: Rs.${form.altMed}
Total: Rs.${claimedTotal}

NOTES: ${form.notes || "none"}`

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: payload }],
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error?.message || "API request failed")
  }

  const text = (data.content || [])
    .map(block => block.text || "")
    .join("")
    .replace(/```json|```/g, "")
    .trim()

  return JSON.parse(text)
}

export const PROCESSING_MESSAGES = [
  "Checking member eligibility...",
  "Validating doctor registration...",
  "Checking waiting periods...",
  "Scanning for exclusions...",
  "Verifying pre-authorisation...",
  "Reviewing fraud indicators...",
  "Calculating deductions...",
  "Generating decision...",
]
