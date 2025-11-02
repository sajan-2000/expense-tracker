import Select from '../ui/Select.jsx'
import DatePicker from '../ui/DatePicker.jsx'

const categories = ['all', 'salary', 'groceries', 'rent', 'entertainment', 'transport', 'other']

export default function FilterControls({ filters, setFilters }) {
  const onChange = (e) => setFilters((f) => ({ ...f, [e.target.name]: e.target.value }))

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
      <Select name="type" value={filters.type} onChange={onChange}>
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </Select>
      <Select name="category" value={filters.category} onChange={onChange}>
        {categories.map((c) => (
          <option key={c} value={c === 'all' ? '' : c}>{c}</option>
        ))}
      </Select>
      <DatePicker name="startDate" value={filters.startDate} onChange={onChange} />
      <DatePicker name="endDate" value={filters.endDate} onChange={onChange} />
      <div className="text-sm text-gray-500 flex items-center">Date Range</div>
    </div>
  )
}
