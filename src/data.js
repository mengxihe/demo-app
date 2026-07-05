// monthly revenue for the current year — demo data, not real figures
export const revenue = [
  { month: 'Jan', revenue: 1200 },
  { month: 'Feb', revenue: 1800 },
  { month: 'Mar', revenue: 1500 },
  { month: 'Apr', revenue: 2400 },
  { month: 'May', revenue: 2100 },
  { month: 'Jun', revenue: 2900 },
  { month: 'Jul', revenue: 3300 },
  { month: 'Aug', revenue: 3100 },
  { month: 'Sep', revenue: 3800 },
  { month: 'Oct', revenue: 4200 },
  { month: 'Nov', revenue: 4600 },
  { month: 'Dec', revenue: 5200 },
]

export const totalRevenue = revenue.reduce((sum, m) => sum + m.revenue, 0)
export const bestMonth = revenue.reduce((a, b) => (b.revenue > a.revenue ? b : a))
export const avgRevenue = Math.round(totalRevenue / revenue.length)
