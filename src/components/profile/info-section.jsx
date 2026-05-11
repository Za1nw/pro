import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

import { InfoRow } from './info-row'
import { profileSurfaceClass } from './profile-styles'

export function InfoSection({ title, description, action, rows }) {
  return (
    <Card className={`${profileSurfaceClass} gap-0 rounded-3xl py-0`}>
      <CardHeader className="px-5 py-5 sm:px-6 sm:py-6">
        <div className="space-y-1 text-start">
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription className="leading-6">{description}</CardDescription>
        </div>
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <Separator />
      <CardContent className="px-5 py-3 sm:px-6">
        <div className="divide-y divide-border/60">
          {rows.map((row) => (
            <InfoRow key={row.label} {...row} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
