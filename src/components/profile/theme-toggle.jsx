import { MoonStar, Sun } from 'lucide-react'

import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'

export function ThemeToggle({
  label,
  currentValueLabel,
  checked,
  onCheckedChange,
  className,
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border/60 bg-background p-2.5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1 px-1 text-start">
          <Label className="text-xs font-medium text-muted-foreground">
            {label}
          </Label>
          <p className="text-sm font-medium">{currentValueLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          <Sun className="size-4 text-muted-foreground" />
          <Switch checked={checked} onCheckedChange={onCheckedChange} />
          <MoonStar className="size-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  )
}
