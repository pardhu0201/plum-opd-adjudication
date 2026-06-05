import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { POLICY } from '../constants/policy.js'
import { C } from '../constants/theme.js'
import { Card, SectionTitle } from './ui.jsx'

export default function BillChart({ form }) {
  const data = [
    { name: "Consultation", value: form.consultation, limit: POLICY.sub_limits.consultation },
    { name: "Pharmacy",     value: form.pharmacy,     limit: POLICY.sub_limits.pharmacy     },
    { name: "Diagnostics",  value: form.diagnostic,   limit: POLICY.sub_limits.diagnostics  },
    { name: "Dental",       value: form.dental,       limit: POLICY.sub_limits.dental       },
    { name: "Alt. Med.",    value: form.altMed,        limit: POLICY.sub_limits.alt_medicine },
  ].filter(d => d.value > 0)

  if (data.length === 0) return null

  return (
    <Card style={{ marginTop: 14 }}>
      <SectionTitle>Breakdown vs sub-limits</SectionTitle>
      <ResponsiveContainer width="100%" height={140}>
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
          <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={v => `Rs.${(v / 1000).toFixed(0)}k`} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
          <Tooltip formatter={v => `Rs.${v.toLocaleString("en-IN")}`} />
          <Bar dataKey="limit" fill={C.neutralLight} stroke={C.border} name="Sub-limit" radius={[0, 3, 3, 0]} />
          <Bar dataKey="value" name="Claimed" radius={[0, 3, 3, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.value > entry.limit ? C.danger : C.accent} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p style={{ fontSize: 11, color: C.textMuted, margin: "6px 0 0 0" }}>
        Blue = within sub-limit. Red = exceeds sub-limit.
      </p>
    </Card>
  )
}
