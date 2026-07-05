import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from 'recharts'
import { revenue } from '../data.js'

export default function RevenueChart() {
  return (
    <div className="chart">
      <h2>Monthly revenue</h2>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={revenue} margin={{ top: 16, right: 16, bottom: 8, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#222a45" />
          <XAxis dataKey="month" stroke="#8b93ad" tick={{ fontSize: 12 }} />
          <YAxis stroke="#8b93ad" tick={{ fontSize: 12 }} />
          <Tooltip cursor={{ fill: 'rgba(79,70,229,0.1)' }} />
          <Bar dataKey="revenue" fill="#4f46e5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
