import clsx from 'clsx'

export default function Button({ children, className, variant = 'default', disabled, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none h-10 px-4 py-2'
  const variants = {
    default: 'bg-gray-900 text-white hover:bg-gray-800',
    secondary: 'bg-white text-gray-900 border hover:bg-gray-50',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
  }
  return (
    <button className={clsx(base, variants[variant], className)} disabled={disabled} {...props}>
      {children}
    </button>
  )
}
