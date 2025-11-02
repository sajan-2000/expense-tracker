import { useState, useMemo } from 'react'
import { useGetTransactionsQuery } from '../features/api/apiSlice.js'
import Summary from '../components/transactions/Summary.jsx'
import FilterControls from '../components/transactions/FilterControls.jsx'
import ExpenseChart from '../components/charts/ExpenseChart.jsx'
import TransactionForm from '../components/transactions/TransactionForm.jsx'
import TransactionList from '../components/transactions/TransactionList.jsx'

export default function Dashboard() {
  const [filters, setFilters] = useState({ type: '', category: '', startDate: '', endDate: '' })
  const apiFilters = useMemo(() => ({
    type: filters.type || undefined,
    category: filters.category || undefined,
    startDate: filters.startDate || undefined,
    endDate: filters.endDate || undefined,
  }), [filters])

  const { data, isLoading, error } = useGetTransactionsQuery(apiFilters)

  return (
    <div className="space-y-6">
      <Summary data={data} />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Filters</h2>
        <FilterControls filters={filters} setFilters={setFilters} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Spending by Category</h2>
        <ExpenseChart data={data} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Add Transaction</h2>
        <TransactionForm />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Transactions</h2>
        <TransactionList data={data} isLoading={isLoading} error={error} />
      </section>
    </div>
  )
}
