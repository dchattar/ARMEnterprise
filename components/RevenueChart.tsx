'use client'

import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from 'recharts'

const data = [
  { month: 'Nov', revenue: 28000 },
  { month: 'Dec', revenue: 45000 },
  { month: 'Jan', revenue: 38000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 41000 },
  { month: 'Apr', revenue: 67450 },
]

function fmt(v: number) {
  return v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`
}

export function RevenueChart() {
  return (
    <div className="card" style={{ height: '100%' }}>
      <div className="card-header">
        <h2 className="card-title">Revenue (6 months)</h2>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>FY 2025–26</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barCategoryGap="30%">
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border-subtle)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmt}
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            contentStyle={{
              background: 'var(--surface-3)',
              border: '1px solid var(--border-default)',
              borderRadius: 8,
              fontSize: 12,
              color: 'var(--text-primary)',
            }}
            formatter={(v) => [`₹${Number(v ?? 0).toLocaleString('en-IN')}`, 'Revenue']}
            labelStyle={{ color: 'var(--text-secondary)', marginBottom: 4 }}
          />
          <Bar
            dataKey="revenue"
            fill="var(--accent)"
            radius={[5, 5, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
