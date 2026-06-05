// Policy configuration for Plum OPD Advantage
// Source: policy_terms.json provided in assignment

export const POLICY = {
  per_claim_limit: 5000,
  annual_limit: 50000,
  sub_limits: {
    consultation: 2000,
    pharmacy: 15000,
    dental: 10000,
    alt_medicine: 8000,
    diagnostics: 10000,
  },
  copay_pct: 10,
  network_discount_pct: 20,
  min_claim: 500,
  network_hospitals: ["apollo", "fortis", "max", "manipal", "narayana"],
  waiting_periods: {
    diabetes: 90,
    hypertension: 90,
    maternity: 270,
    joint_replacement: 730,
    initial: 30,
  },
}

export const SYSTEM_PROMPT = `You are an OPD insurance claim adjudicator for Plum Health Insurance. Evaluate the submitted claim against the policy rules below and return a structured decision.

POLICY:
- Per claim limit: Rs.5,000 | Annual limit: Rs.50,000
- Consultation sub-limit: Rs.2,000 | Pharmacy: Rs.15,000 | Dental: Rs.10,000
- Alt Medicine: Rs.8,000 | Diagnostics: Rs.10,000
- Co-payment: 10% on consultations | Network hospital discount: 20% | Min claim: Rs.500

WAITING PERIODS: Diabetes/Hypertension: 90 days | Maternity: 270 days | Joint replacement: 730 days | Initial: 30 days

EXCLUSIONS: cosmetic procedures, weight loss, bariatric, teeth whitening, LASIK, infertility, experimental treatments, vitamins unless prescribed for deficiency, HIV/AIDS, alcohol/drug abuse treatment

PRE-AUTHORIZATION REQUIRED: MRI and CT Scans when claim exceeds Rs.10,000

COVERED ALTERNATIVE MEDICINE: Ayurveda, Homeopathy, Unani

FRAUD INDICATORS: 3 or more claims on the same day, bill alterations, unregistered providers

NETWORK HOSPITALS: Apollo, Fortis, Max, Manipal, Narayana

DOCUMENT REQUIREMENTS: Prescription from registered doctor (format: STATE/NUMBER/YEAR), original bills with stamp

Return ONLY a valid JSON object — no markdown, no preamble:
{
  "decision": "APPROVED" | "REJECTED" | "PARTIAL" | "MANUAL_REVIEW",
  "approved_amount": number,
  "confidence_score": number between 0 and 1,
  "rejection_reasons": [],
  "deductions": { "copay": number, "network_discount": number, "excluded_items": number },
  "flags": [],
  "notes": "string",
  "next_steps": "string",
  "extracted_data": {
    "doctor_name": "string",
    "doctor_reg": "string",
    "diagnosis": "string",
    "treatment_type": "consultation | dental | pharmacy | diagnostic | alternative | hospital",
    "is_network_hospital": boolean,
    "has_prescription": boolean,
    "pre_auth_required": boolean,
    "waiting_period_concern": boolean,
    "excluded_items": []
  },
  "reasoning_steps": ["string", "string", "string", "string", "string"]
}`

export const STEP_LABELS = ["Member Info", "Claim Details", "Processing", "Result"]

export const DIAGNOSES = [
  "Viral fever",
  "Hypertension",
  "Type 2 Diabetes",
  "Migraine",
  "Gastroenteritis",
  "Acute bronchitis",
  "Tooth decay requiring root canal",
  "Chronic joint pain",
  "Obesity - BMI 35",
  "Lumbar disc herniation",
  "Allergic rhinitis",
  "Upper respiratory tract infection",
]

export const DOCTOR_LIST = [
  { name: "Dr. Sharma",       reg: "KA/45678/2015"       },
  { name: "Dr. Patel",        reg: "MH/23456/2018"       },
  { name: "Dr. Gupta",        reg: "DL/34567/2016"       },
  { name: "Dr. Mehta",        reg: "GJ/56789/2014"       },
  { name: "Vaidya Krishnan",  reg: "AYUR/KL/2345/2019"   },
  { name: "Dr. Rao",          reg: "AP/67890/2017"       },
]

// Test cases from assignment test_cases.json
export const TEST_CASES = [
  {
    label: "Simple consultation",
    tag: "APPROVED",
    data: {
      memberId: "EMP001", memberName: "Rajesh Kumar",
      joinDate: "2024-01-01", claimDate: "2024-11-01",
      hospital: "City Clinic", cashless: false, sameDay: 0,
      hasPrescription: true, doctorName: "Dr. Sharma", doctorReg: "KA/45678/2015",
      diagnosis: "Viral fever", consultation: 1000, pharmacy: 0,
      diagnostic: 500, dental: 0, altMed: 0,
      notes: "CBC and Dengue test ordered. Paracetamol 650mg prescribed.", hasPreAuth: false,
    },
  },
  {
    label: "Dental + cosmetic",
    tag: "PARTIAL",
    data: {
      memberId: "EMP002", memberName: "Priya Singh",
      joinDate: "2023-06-01", claimDate: "2024-10-15",
      hospital: "SmileCare Dental", cashless: false, sameDay: 0,
      hasPrescription: true, doctorName: "Dr. Patel", doctorReg: "MH/23456/2018",
      diagnosis: "Tooth decay requiring root canal", consultation: 0, pharmacy: 0,
      diagnostic: 0, dental: 8000, altMed: 0,
      notes: "Root canal Rs.8000. Teeth whitening Rs.4000 also billed.", hasPreAuth: false,
    },
  },
  {
    label: "Diabetes waiting period",
    tag: "REJECTED",
    data: {
      memberId: "EMP005", memberName: "Vikram Joshi",
      joinDate: "2024-09-01", claimDate: "2024-10-15",
      hospital: "Health First Clinic", cashless: false, sameDay: 0,
      hasPrescription: true, doctorName: "Dr. Mehta", doctorReg: "GJ/56789/2014",
      diagnosis: "Type 2 Diabetes", consultation: 1000, pharmacy: 2000,
      diagnostic: 0, dental: 0, altMed: 0,
      notes: "Metformin and Glimepiride prescribed.", hasPreAuth: false,
    },
  },
  {
    label: "MRI without pre-auth",
    tag: "REJECTED",
    data: {
      memberId: "EMP007", memberName: "Suresh Patil",
      joinDate: "2023-01-01", claimDate: "2024-11-02",
      hospital: "Scan Centre", cashless: false, sameDay: 0,
      hasPrescription: true, doctorName: "Dr. Rao", doctorReg: "AP/67890/2017",
      diagnosis: "Lumbar disc herniation", consultation: 0, pharmacy: 0,
      diagnostic: 15000, dental: 0, altMed: 0,
      notes: "MRI Lumbar Spine. No pre-authorization obtained.", hasPreAuth: false,
    },
  },
  {
    label: "Apollo cashless",
    tag: "APPROVED",
    data: {
      memberId: "EMP010", memberName: "Deepak Shah",
      joinDate: "2022-05-01", claimDate: "2024-11-03",
      hospital: "Apollo Hospitals", cashless: true, sameDay: 0,
      hasPrescription: true, doctorName: "Dr. Sharma", doctorReg: "KA/45678/2015",
      diagnosis: "Acute bronchitis", consultation: 1500, pharmacy: 3000,
      diagnostic: 0, dental: 0, altMed: 0,
      notes: "Antibiotics and bronchodilators prescribed.", hasPreAuth: false,
    },
  },
  {
    label: "Fraud flag",
    tag: "MANUAL_REVIEW",
    data: {
      memberId: "EMP008", memberName: "Ravi Menon",
      joinDate: "2023-03-01", claimDate: "2024-10-30",
      hospital: "Quick Care", cashless: false, sameDay: 3,
      hasPrescription: true, doctorName: "Dr. Gupta", doctorReg: "DL/34567/2016",
      diagnosis: "Migraine", consultation: 2000, pharmacy: 2800,
      diagnostic: 0, dental: 0, altMed: 0,
      notes: "Fourth claim submitted by this member today.", hasPreAuth: false,
    },
  },
]

export const BLANK_FORM = {
  memberId: "", memberName: "", joinDate: "",
  claimDate: new Date().toISOString().split("T")[0],
  hospital: "", cashless: false, sameDay: 0, hasPrescription: true,
  doctorName: DOCTOR_LIST[0].name, doctorReg: DOCTOR_LIST[0].reg,
  diagnosis: DIAGNOSES[0], consultation: 0, pharmacy: 0,
  diagnostic: 0, dental: 0, altMed: 0, notes: "", hasPreAuth: false,
}
