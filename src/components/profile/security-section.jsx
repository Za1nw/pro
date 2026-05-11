import { KeyRound, LockKeyhole, Monitor } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'

function SecurityRow({
  icon: Icon,
  title,
  description,
  value,
  action,
  control,
}) {
  return (
    <div className="grid gap-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/30 text-muted-foreground">
          <Icon className="size-4" />
        </div>
        <div className="space-y-1 text-start">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-medium text-foreground">{title}</h3>
            {value ? <Badge variant="outline">{value}</Badge> : null}
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
      <div className="sm:shrink-0">{control ?? action}</div>
    </div>
  )
}

export function SecuritySection({
  section,
  security,
  t,
  twoFactorEnabled,
  onTwoFactorChange,
}) {
  return (
    <Card className="rounded-3xl border border-border/70 bg-card/95 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.28)] backdrop-blur-sm dark:shadow-[0_22px_48px_-34px_rgba(0,0,0,0.72)]">
      <CardHeader className="px-5 py-5 sm:px-6 sm:py-6">
        <div className="space-y-1 text-start">
          <CardTitle className="text-lg">{section.title}</CardTitle>
          <CardDescription className="leading-6">
            {section.description}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="divide-y divide-border/60 px-5 py-3 sm:px-6">
        <Dialog>
          <SecurityRow
            icon={KeyRound}
            title={t.securityCard.passwordLabel}
            description={t.securityCard.passwordDescription}
            value={security.passwordLastChanged}
            action={
              <DialogTrigger
                className={cn(
                  buttonVariants({ variant: 'outline' }),
                  'w-full rounded-xl sm:w-auto',
                )}
              >
                {t.actions.changePassword}
              </DialogTrigger>
            }
          />

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{t.securityCard.changePasswordTitle}</DialogTitle>
              <DialogDescription>
                {t.securityCard.changePasswordDescription}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>{t.securityCard.currentPassword}</Label>
                <Input type="password" className="h-11 rounded-xl" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>{t.securityCard.newPassword}</Label>
                  <Input type="password" className="h-11 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label>{t.securityCard.confirmPassword}</Label>
                  <Input type="password" className="h-11 rounded-xl" />
                </div>
              </div>
            </div>

            <DialogFooter>
              <DialogClose
                className={buttonVariants({ variant: 'outline' })}
              >
                {t.actions.cancel}
              </DialogClose>
              <DialogClose className={buttonVariants()}>
                {t.actions.updatePassword}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <SecurityRow
          icon={LockKeyhole}
          title={t.securityCard.twoFactorLabel}
          description={t.securityCard.twoFactorDescription}
          value={security.twoFactorStatus}
          control={
            <Switch
              checked={twoFactorEnabled}
              onCheckedChange={onTwoFactorChange}
            />
          }
        />

        <Dialog>
          <SecurityRow
            icon={Monitor}
            title={t.securityCard.sessionsLabel}
            description={t.securityCard.sessionsDescription}
            value={security.sessionsCount}
            action={
              <DialogTrigger
                className={cn(
                  buttonVariants({ variant: 'outline' }),
                  'w-full rounded-xl sm:w-auto',
                )}
              >
                {t.actions.viewSessions}
              </DialogTrigger>
            }
          />

          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>{t.securityCard.sessionsDialogTitle}</DialogTitle>
              <DialogDescription>
                {t.securityCard.sessionsDialogDescription}
              </DialogDescription>
            </DialogHeader>

            <div className="divide-y divide-border/60 rounded-2xl border border-border/60 px-4">
              {security.sessionDevices.map((session) => (
                <div
                  key={`${session.device}-${session.location}`}
                  className="py-4"
                >
                  <p className="font-medium">{session.device}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {session.location}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {session.lastActive}
                  </p>
                </div>
              ))}
            </div>

            <DialogFooter>
              <DialogClose className={buttonVariants({ variant: 'outline' })}>
                {t.actions.cancel}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
