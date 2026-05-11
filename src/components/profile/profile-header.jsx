import { Card, CardContent } from '@/components/ui/card'

import { LanguageSwitcher } from './language-switcher'
import { profileSurfaceClass } from './profile-styles'
import { ThemeToggle } from './theme-toggle'

export function ProfileHeader({
  pageTitle,
  pageSubtitle,
  labels,
  language,
  languageOptions,
  theme,
  themeLabel,
  onLanguageChange,
  onThemeChange,
}) {
  return (
    <Card className={`${profileSurfaceClass} py-0`}>
      <CardContent className="relative px-5 py-5 sm:px-6 sm:py-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(15,23,42,0.05),transparent)] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent)]" />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 text-start">
            <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              {pageTitle}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              {pageSubtitle}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[320px] lg:max-w-[360px]">
            <LanguageSwitcher
              label={labels.language}
              value={language}
              options={languageOptions}
              onChange={onLanguageChange}
            />
            <ThemeToggle
              label={labels.theme}
              currentValueLabel={themeLabel}
              checked={theme === 'dark'}
              onCheckedChange={(checked) =>
                onThemeChange(checked ? 'dark' : 'light')
              }
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
