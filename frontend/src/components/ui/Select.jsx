import clsx from 'clsx'

export default function Select({ className, children, ...props }) {
  return (
    <select
      className={clsx(
        'flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2',
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
}
