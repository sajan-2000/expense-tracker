import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function ExpenseChart({ data = [] }) {
  const expenses = data.filter((t) => t.type === 'expense')
  const categoryTotals = expenses.reduce((acc, t) => {
    const cat = t.category || 'other'
    acc[cat] = (acc[cat] || 0) + Number(t.amount)
    return acc
  }, {})

  const labels = Object.keys(categoryTotals)
  const values = Object.values(categoryTotals)

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Expenses',
        data: values,
        backgroundColor: [
          '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899',
        ],
        borderWidth: 1,
      },
    ],
  }

  if (values.length === 0) {
    return <div className="p-4 text-gray-500">No expense data to display.</div>
  }

  return (
    <div className="max-w-md">
      <Doughnut data={chartData} />
    </div>
  )
}
