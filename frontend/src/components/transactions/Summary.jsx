import { Card, CardContent, CardHeader } from '../ui/Card.jsx'

export default function Summary({ data = [] }) {
  const totals = data.reduce(
    (acc, t) => {
      if (t.type === 'income') acc.income += Number(t.amount)
      if (t.type === 'expense') acc.expense += Number(t.amount)
      return acc
    },
    { income: 0, expense: 0 }
  )
  const balance = totals.income - totals.expense

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <Card>
        <CardHeader>
          <h3 className="font-medium">Total Income</h3>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-700">₹ {totals.income.toFixed(2)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h3 className="font-medium">Total Expense</h3>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-700">₹ {totals.expense.toFixed(2)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <h3 className="font-medium">Net Balance</h3>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${balance >= 0 ? 'text-green-700' : 'text-red-700'}`}>₹ {balance.toFixed(2)}</div>
        </CardContent>
      </Card>
    </div>
  )
}
