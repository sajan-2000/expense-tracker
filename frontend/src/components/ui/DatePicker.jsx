export default function DatePicker({ className = '', ...props }) {
  return (
    <input
      type="date"
      className={`flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 ${className}`}
      {...props}
    />
  )
}
