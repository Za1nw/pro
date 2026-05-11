import {
  AtSign,
  CalendarDays,
  Camera,
  Mail,
  Phone,
  Upload,
  UserRound,
} from 'lucide-react'

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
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
import { cn } from '@/lib/utils'

import { profilePanelClass, profileSurfaceClass } from './profile-styles'

const buildEditFields = (user, t) => [
  {
    key: 'fullName',
    icon: UserRound,
    label: t.fields.fullName,
    defaultValue: user.fullName,
    direction: 'auto',
    type: 'text',
  },
  {
    key: 'username',
    icon: AtSign,
    label: t.fields.username,
    defaultValue: user.username,
    direction: 'ltr',
    type: 'text',
  },
  {
    key: 'email',
    icon: Mail,
    label: t.fields.emailAddress,
    defaultValue: user.email,
    direction: 'ltr',
    type: 'email',
  },
  {
    key: 'phone',
    icon: Phone,
    label: t.fields.phoneNumber,
    defaultValue: user.phone,
    direction: 'ltr',
    type: 'tel',
  },
  {
    key: 'dateOfBirth',
    icon: CalendarDays,
    label: t.fields.dateOfBirth,
    defaultValue: user.dateOfBirthInput,
    direction: 'ltr',
    type: 'date',
  },
]

function SummaryMeta({ label, value, dir = 'auto' }) {
  return (
    <div className={`${profilePanelClass} space-y-1 px-4 py-3 text-start transition-colors hover:bg-muted/30`}>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p dir={dir} className="text-sm font-semibold text-foreground">
        {value}
      </p>
    </div>
  )
}

export function ProfileSummaryCard({ user, t }) {
  const editFields = buildEditFields(user, t)

  return (
    <Card className={`${profileSurfaceClass} py-0`}>
      <CardContent className="space-y-6 px-5 py-5 sm:px-6 sm:py-6">
        <div className="-mx-5 -mt-5 border-b border-border/60 bg-[linear-gradient(180deg,rgba(15,23,42,0.08),transparent)] px-5 py-6 sm:-mx-6 sm:-mt-6 sm:px-6 dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)]" />
        <div className="space-y-5">
          <div className="flex flex-col items-start gap-4">
            <Avatar className="-mt-14 size-24 rounded-3xl ring-4 ring-background after:rounded-3xl">
              <AvatarImage src={user.avatarSrc} alt={user.fullName} />
              <AvatarFallback className="rounded-3xl bg-primary/10 text-2xl font-semibold text-primary">
                {user.avatarFallback}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-3 text-start">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight">
                    {user.fullName}
                  </h2>
                  <Badge variant="secondary">{user.accountStatus}</Badge>
                </div>
                <p className="text-sm font-medium text-foreground">{user.role}</p>
              </div>

              <div className="space-y-1.5 text-sm text-muted-foreground">
                <p dir="ltr">@{user.username}</p>
                <p dir="ltr" className="break-all">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Dialog>
              <DialogTrigger
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'w-full rounded-xl',
                )}
              >
                {t.actions.editProfile}
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{t.dialogs.editProfileTitle}</DialogTitle>
                  <DialogDescription>{t.dialogs.editProfileDescription}</DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 sm:grid-cols-2">
                  {editFields.map((field) => {
                    const Icon = field.icon

                    return (
                      <div key={field.key} className="space-y-2">
                        <Label>{field.label}</Label>
                        <div className="relative">
                          <div className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-muted-foreground">
                            <Icon className="size-4" />
                          </div>
                          <Input
                            type={field.type}
                            defaultValue={field.defaultValue}
                            dir={field.direction}
                            className="h-11 rounded-xl ps-10"
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>

                <DialogFooter>
                  <DialogClose
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    {t.actions.cancel}
                  </DialogClose>
                  <DialogClose className={buttonVariants()}>
                    {t.actions.saveChanges}
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'w-full rounded-xl',
                )}
              >
                <Camera className="size-4" />
                {t.actions.updatePhoto}
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>{t.dialogs.updatePhotoTitle}</DialogTitle>
                  <DialogDescription>{t.dialogs.updatePhotoDescription}</DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="flex justify-center">
                    <Avatar className="size-28 rounded-3xl after:rounded-3xl">
                      <AvatarImage src={user.avatarSrc} alt={user.fullName} />
                      <AvatarFallback className="rounded-3xl bg-primary/10 text-2xl font-semibold text-primary">
                        {user.avatarFallback}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="space-y-2">
                    <Label>{t.fields.profilePhoto}</Label>
                    <Input type="file" accept="image/*" className="h-11 rounded-xl" />
                    <p className="text-sm text-muted-foreground">
                      {t.dialogs.photoHint}
                    </p>
                  </div>
                </div>

                <DialogFooter>
                  <DialogClose
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    {t.actions.cancel}
                  </DialogClose>
                  <DialogClose className={buttonVariants()}>
                    <Upload className="size-4" />
                    {t.actions.savePhoto}
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <SummaryMeta
            label={t.profile.usernameLabel}
            value={`@${user.username}`}
            dir="ltr"
          />
          <SummaryMeta
            label={t.profile.emailLabel}
            value={user.email}
            dir="ltr"
          />
          <SummaryMeta
            label={t.profile.phoneLabel}
            value={user.phone}
            dir="ltr"
          />
          <SummaryMeta
            label={t.profile.statusLabel}
            value={user.accountStatus}
          />
        </div>
      </CardContent>
    </Card>
  )
}
