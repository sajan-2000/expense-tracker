import { useState } from 'react'
import Input from '../ui/Input.jsx'
import Select from '../ui/Select.jsx'
import DatePicker from '../ui/DatePicker.jsx'
import Button from '../ui/Button.jsx'
import { useAddTransactionMutation } from '../../features/api/apiSlice.js'

const categories = ['salary', 'groceries', 'rent', 'entertainment', 'transport', 'other']

export default function TransactionForm() {
  const [form, setForm] = useState({ type: 'expense', amount: '', description: '', category: 'other', date: '' })
  const [addTransaction, { isLoading }] = useAddTransactionMutation()

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      amount: Number(form.amount),
      date: form.date || undefined,
    }
    await addTransaction(payload).unwrap()
    setForm({ type: 'expense', amount: '', description: '', category: 'other', date: '' })
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <Select name="type" value={form.type} onChange={onChange}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </Select>
        <Input name="amount" value={form.amount} onChange={onChange} type="number" step="0.01" placeholder="Amount" required />
        <Input name="description" value={form.description} onChange={onChange} placeholder="Description" required />
        <Select name="category" value={form.category} onChange={onChange}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </Select>
        <DatePicker name="date" value={form.date} onChange={onChange} />
      </div>
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Adding...' : 'Add Transaction'}
      </Button>
    </form>
  )
}
