import { cn } from '@/lib/utils'

export function InfoRow({
  icon: Icon,
  label,
  value,
  valueDir = 'auto',
  mono = false,
}) {
  return (
    <div className="grid gap-3 py-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center">
      <div className="flex items-center gap-3">
        {Icon ? (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/30 text-muted-foreground">
            <Icon className="size-4" />
          </div>
        ) : null}
        <div className="min-w-0 text-start">
          <p className="text-sm font-medium text-foreground/90">{label}</p>
        </div>
      </div>
      <div className="rounded-2xl bg-muted/20 px-4 py-3 text-start">
        <p
          dir={valueDir}
          className={cn(
            'text-sm font-semibold leading-6 text-foreground sm:text-[0.95rem]',
            mono ? 'font-mono text-[0.82rem] tracking-tight sm:text-[0.85rem]' : '',
          )}
        >
          {value}
        </p>
      </div>
    </div>
  )
}
