import StatCard from './components/StatCard.jsx'
import RevenueChart from './components/RevenueChart.jsx'
import { totalRevenue, bestMonth, avgRevenue } from './data.js'
import './styles.css'

const fmt = (n) => '$' + n.toLocaleString()

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>demo-app</h1>
        <span className="badge">revenue dashboard</span>
      </header>

      <section className="cards">
        <StatCard label="Total revenue" value={fmt(totalRevenue)} />
        <StatCard label="Best month" value={`${bestMonth.month} · ${fmt(bestMonth.revenue)}`} />
        <StatCard label="Monthly average" value={fmt(avgRevenue)} />
      </section>

      <RevenueChart />
    </div>
  )
}
