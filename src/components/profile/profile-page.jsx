import { useState } from 'react'
import {
  AtSign,
  Briefcase,
  Building2,
  CalendarDays,
  Fingerprint,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react'

import { getProfileViewModel } from '@/data/profile-content'

import { InfoSection } from './info-section'
import { ProfileHeader } from './profile-header'
import { ProfileSummaryCard } from './profile-summary-card'
import { SecuritySection } from './security-section'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { profileSurfaceClass } from './profile-styles'

export function ProfilePage({
  language,
  theme,
  onLanguageChange,
  onThemeChange,
}) {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)
  const [activeTab, setActiveTab] = useState('personal')

  const content = getProfileViewModel({
    language,
    theme,
    twoFactorEnabled,
  })

  const personalRows = [
    {
      icon: UserRound,
      label: content.t.fields.fullName,
      value: content.user.fullName,
    },
    {
      icon: Mail,
      label: content.t.fields.emailAddress,
      value: content.user.email,
      valueDir: 'ltr',
    },
    {
      icon: Phone,
      label: content.t.fields.phoneNumber,
      value: content.user.phone,
      valueDir: 'ltr',
      mono: true,
    },
    {
      icon: Building2,
      label: content.t.fields.country,
      value: content.user.country,
    },
    {
      icon: MapPin,
      label: content.t.fields.city,
      value: content.user.city,
    },
    {
      icon: CalendarDays,
      label: content.t.fields.dateOfBirth,
      value: content.user.dateOfBirth,
    },
    {
      icon: UserRound,
      label: content.t.fields.gender,
      value: content.user.gender,
    },
  ]

  const accountRows = [
    {
      icon: AtSign,
      label: content.t.fields.username,
      value: `@${content.user.username}`,
      valueDir: 'ltr',
      mono: true,
    },
    {
      icon: Fingerprint,
      label: content.t.fields.accountId,
      value: content.user.accountId,
      valueDir: 'ltr',
      mono: true,
    },
    {
      icon: Briefcase,
      label: content.t.fields.role,
      value: content.user.role,
    },
    {
      icon: Building2,
      label: content.t.fields.accountType,
      value: content.user.accountType,
    },
    {
      icon: CalendarDays,
      label: content.t.fields.registrationDate,
      value: content.user.registrationDate,
    },
    {
      icon: ShieldCheck,
      label: content.t.fields.lastLogin,
      value: content.user.lastLogin,
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.08),transparent_62%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_62%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,white,transparent_78%)] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]" />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <ProfileHeader
          pageTitle={content.t.pageTitle}
          pageSubtitle={content.t.pageSubtitle}
          labels={content.t.topBar}
          language={language}
          languageOptions={content.languageOptions}
          theme={theme}
          themeLabel={content.themeLabel}
          onLanguageChange={onLanguageChange}
          onThemeChange={onThemeChange}
        />

        <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
          <aside className="xl:sticky xl:top-8 xl:self-start">
            <ProfileSummaryCard user={content.user} t={content.t} />
          </aside>

          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(String(value))}
            className="gap-3"
          >
            <div className={`${profileSurfaceClass} rounded-3xl p-3 sm:p-4`}>
              <TabsList className="h-auto w-full justify-start gap-2 overflow-x-auto rounded-2xl bg-muted/40 p-1.5">
                <TabsTrigger value="personal" className="min-w-max rounded-xl px-4 py-2.5">
                  {content.t.tabs.personal}
                </TabsTrigger>
                <TabsTrigger value="account" className="min-w-max rounded-xl px-4 py-2.5">
                  {content.t.tabs.account}
                </TabsTrigger>
                <TabsTrigger value="security" className="min-w-max rounded-xl px-4 py-2.5">
                  {content.t.tabs.security}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="personal" className="mt-0">
              <InfoSection
                title={content.t.sections.personal.title}
                description={content.t.sections.personal.description}
                rows={personalRows}
              />
            </TabsContent>

            <TabsContent value="account" className="mt-0">
              <InfoSection
                title={content.t.sections.account.title}
                description={content.t.sections.account.description}
                rows={accountRows}
              />
            </TabsContent>

            <TabsContent value="security" className="mt-0">
              <SecuritySection
                section={content.t.sections.security}
                security={content.security}
                t={content.t}
                twoFactorEnabled={twoFactorEnabled}
                onTwoFactorChange={setTwoFactorEnabled}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
