import { Globe2, Languages } from 'lucide-react'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({
  label,
  value,
  options,
  onChange,
  className,
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border/60 bg-background p-2.5',
        className,
      )}
    >
      <div className="mb-2 flex items-center gap-2 px-1 text-muted-foreground">
        <Globe2 className="size-4" />
        <Label className="text-xs font-medium">{label}</Label>
      </div>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          aria-label={label}
          className="h-10 w-full rounded-xl border-border/60 bg-muted/10"
        >
          <Languages className="size-4 text-muted-foreground" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
