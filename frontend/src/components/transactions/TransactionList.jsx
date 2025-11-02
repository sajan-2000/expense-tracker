import Button from '../ui/Button.jsx'
import Spinner from '../ui/Spinner.jsx'
import { useDeleteTransactionMutation } from '../../features/api/apiSlice.js'

export default function TransactionList({ data, isLoading, error }) {
  const [deleteTransaction, { isLoading: deleting }] = useDeleteTransactionMutation()

  if (isLoading) return <Spinner />
  if (error) return <div className="text-red-600 p-4">Failed to load transactions.</div>
  if (!data || data.length === 0) return <div className="p-4 text-gray-500">No transactions found.</div>

  return (
    <ul className="divide-y rounded-lg border bg-white">
      {data.map((t) => (
        <li key={t._id} className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`text-xs px-2 py-1 rounded-full ${t.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{t.type}</span>
            <span className="font-medium">{t.description}</span>
            <span className="text-gray-500">({t.category})</span>
            <span className="text-gray-900 font-semibold">₹ {Number(t.amount).toFixed(2)}</span>
            <span className="text-gray-400 text-sm">{new Date(t.date).toLocaleDateString()}</span>
          </div>
          <Button variant="destructive" onClick={() => deleteTransaction(t._id)} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </li>
      ))}
    </ul>
  )
}
