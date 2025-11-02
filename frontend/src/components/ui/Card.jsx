export function Card({ className = '', children }) {
  return <div className={`rounded-lg border bg-white shadow-sm ${className}`}>{children}</div>
}

export function CardHeader({ className = '', children }) {
  return <div className={`border-b px-4 py-3 ${className}`}>{children}</div>
}

export function CardContent({ className = '', children }) {
  return <div className={`p-4 ${className}`}>{children}</div>
}
