import profileAvatar from '@/assets/profile-avatar.svg'

const locales = {
  en: 'en-US',
  ar: 'ar-SA-u-ca-gregory',
}

const profileRecord = {
  avatarSrc: profileAvatar,
  avatarFallback: 'ZA',
  fullName: {
    en: 'Zain Alharbi',
    ar: 'زين الحربي',
  },
  username: 'zain.alharbi',
  email: 'zain@northstar.app',
  phone: '+966 55 120 8834',
  country: {
    en: 'Saudi Arabia',
    ar: 'المملكة العربية السعودية',
  },
  city: {
    en: 'Riyadh',
    ar: 'الرياض',
  },
  dateOfBirth: '1994-06-18T00:00:00+03:00',
  gender: {
    en: 'Male',
    ar: 'ذكر',
  },
  accountId: 'ACC-982741',
  role: {
    en: 'Product Operations Lead',
    ar: 'قائد عمليات المنتج',
  },
  accountType: {
    en: 'Enterprise',
    ar: 'مؤسسي',
  },
  registrationDate: '2022-08-14T00:00:00+03:00',
  lastLogin: '2026-05-11T08:20:00+03:00',
  accountStatus: {
    en: 'Active',
    ar: 'نشط',
  },
  lastPasswordChange: {
    en: 'Updated 26 days ago',
    ar: 'تم التحديث قبل 26 يوماً',
  },
  activeSessions: 3,
  sessionDevices: [
    {
      device: {
        en: 'Current browser',
        ar: 'المتصفح الحالي',
      },
      location: {
        en: 'Riyadh, Saudi Arabia',
        ar: 'الرياض، السعودية',
      },
      lastActive: {
        en: 'Now',
        ar: 'الآن',
      },
    },
    {
      device: {
        en: 'iPhone',
        ar: 'آيفون',
      },
      location: {
        en: 'Jeddah, Saudi Arabia',
        ar: 'جدة، السعودية',
      },
      lastActive: {
        en: 'Yesterday',
        ar: 'أمس',
      },
    },
  ],
}

const translations = {
  en: {
    pageTitle: 'Profile',
    pageSubtitle: 'Manage your basic account information in one clear place.',
    topBar: {
      language: 'Language',
      theme: 'Theme',
    },
    tabs: {
      personal: 'Personal',
      account: 'Account',
      security: 'Security',
    },
    actions: {
      editProfile: 'Edit profile',
      updatePhoto: 'Update photo',
      savePhoto: 'Save photo',
      changePassword: 'Change password',
      viewSessions: 'View sessions',
      saveChanges: 'Save changes',
      cancel: 'Cancel',
      updatePassword: 'Update password',
    },
    badges: {
      active: 'Active',
      enabled: 'Enabled',
    },
    sections: {
      personal: {
        title: 'Personal information',
        description: 'Your basic personal details.',
      },
      account: {
        title: 'Account information',
        description: 'Your account and membership details.',
      },
      security: {
        title: 'Security',
        description: 'Basic security settings for your account.',
      },
    },
    fields: {
      fullName: 'Full name',
      emailAddress: 'Email address',
      phoneNumber: 'Phone number',
      country: 'Country',
      city: 'City',
      dateOfBirth: 'Date of birth',
      gender: 'Gender',
      username: 'Username',
      accountId: 'Account ID',
      role: 'Role',
      accountType: 'Account type',
      registrationDate: 'Registration date',
      lastLogin: 'Last login',
      profilePhoto: 'Profile photo',
    },
    profile: {
      statusLabel: 'Status',
      usernameLabel: 'Username',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
    },
    dialogs: {
      editProfileTitle: 'Edit profile',
      editProfileDescription: 'Update the main profile information.',
      updatePhotoTitle: 'Update profile photo',
      updatePhotoDescription: 'Choose a new photo for your profile.',
      photoHint: 'Use a square JPG or PNG image.',
    },
    securityCard: {
      passwordLabel: 'Password',
      passwordDescription: 'Keep your account secure with a strong password.',
      twoFactorLabel: 'Two-factor authentication',
      twoFactorDescription: 'Add one more verification step when signing in.',
      sessionsLabel: 'Login sessions',
      sessionsDescription: 'See how many devices are signed in.',
      sessionsDialogTitle: 'Active sessions',
      sessionsDialogDescription: 'Devices currently signed in to your account.',
      changePasswordTitle: 'Change password',
      changePasswordDescription: 'Choose a new password for your account.',
      currentPassword: 'Current password',
      newPassword: 'New password',
      confirmPassword: 'Confirm new password',
    },
    options: {
      languages: {
        en: 'English',
        ar: 'Arabic',
      },
      themes: {
        light: 'Light',
        dark: 'Dark',
      },
    },
  },
  ar: {
    pageTitle: 'الملف الشخصي',
    pageSubtitle: 'أدر معلومات حسابك الأساسية من مكان واحد بشكل واضح.',
    topBar: {
      language: 'اللغة',
      theme: 'المظهر',
    },
    tabs: {
      personal: 'الشخصية',
      account: 'الحساب',
      security: 'الأمان',
    },
    actions: {
      editProfile: 'تعديل الملف الشخصي',
      updatePhoto: 'تحديث الصورة',
      savePhoto: 'حفظ الصورة',
      changePassword: 'تغيير كلمة المرور',
      viewSessions: 'عرض الجلسات',
      saveChanges: 'حفظ التغييرات',
      cancel: 'إلغاء',
      updatePassword: 'تحديث كلمة المرور',
    },
    badges: {
      active: 'نشط',
      enabled: 'مفعّل',
    },
    sections: {
      personal: {
        title: 'المعلومات الشخصية',
        description: 'بياناتك الشخصية الأساسية.',
      },
      account: {
        title: 'معلومات الحساب',
        description: 'تفاصيل الحساب والعضوية.',
      },
      security: {
        title: 'الأمان',
        description: 'إعدادات الأمان الأساسية للحساب.',
      },
    },
    fields: {
      fullName: 'الاسم الكامل',
      emailAddress: 'البريد الإلكتروني',
      phoneNumber: 'رقم الهاتف',
      country: 'الدولة',
      city: 'المدينة',
      dateOfBirth: 'تاريخ الميلاد',
      gender: 'الجنس',
      username: 'اسم المستخدم',
      accountId: 'معرّف الحساب',
      role: 'الدور الوظيفي',
      accountType: 'نوع الحساب',
      registrationDate: 'تاريخ التسجيل',
      lastLogin: 'آخر تسجيل دخول',
      profilePhoto: 'الصورة الشخصية',
    },
    profile: {
      statusLabel: 'الحالة',
      usernameLabel: 'اسم المستخدم',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
    },
    dialogs: {
      editProfileTitle: 'تعديل الملف الشخصي',
      editProfileDescription: 'حدّث معلومات الملف الشخصي الأساسية.',
      updatePhotoTitle: 'تحديث الصورة الشخصية',
      updatePhotoDescription: 'اختر صورة جديدة للملف الشخصي.',
      photoHint: 'استخدم صورة مربعة بصيغة JPG أو PNG.',
    },
    securityCard: {
      passwordLabel: 'كلمة المرور',
      passwordDescription: 'حافظ على أمان الحساب باستخدام كلمة مرور قوية.',
      twoFactorLabel: 'المصادقة الثنائية',
      twoFactorDescription: 'أضف خطوة تحقق إضافية عند تسجيل الدخول.',
      sessionsLabel: 'جلسات تسجيل الدخول',
      sessionsDescription: 'اعرف عدد الأجهزة التي سجلت الدخول.',
      sessionsDialogTitle: 'الجلسات النشطة',
      sessionsDialogDescription: 'الأجهزة المسجل دخولها حالياً إلى الحساب.',
      changePasswordTitle: 'تغيير كلمة المرور',
      changePasswordDescription: 'اختر كلمة مرور جديدة للحساب.',
      currentPassword: 'كلمة المرور الحالية',
      newPassword: 'كلمة المرور الجديدة',
      confirmPassword: 'تأكيد كلمة المرور الجديدة',
    },
    options: {
      languages: {
        en: 'الإنجليزية',
        ar: 'العربية',
      },
      themes: {
        light: 'فاتح',
        dark: 'داكن',
      },
    },
  },
}

const localize = (value, language) => {
  if (typeof value === 'object' && value !== null) {
    return value[language]
  }

  return value
}

const formatDate = (value, language, options) =>
  new Intl.DateTimeFormat(locales[language], {
    calendar: 'gregory',
    timeZone: 'Asia/Riyadh',
    ...options,
  }).format(new Date(value))

const formatNumber = (value, language) =>
  new Intl.NumberFormat(locales[language]).format(value)

export const getProfileViewModel = ({ language, theme, twoFactorEnabled }) => {
  const t = translations[language]

  return {
    t,
    themeLabel: t.options.themes[theme],
    languageOptions: [
      { value: 'en', label: t.options.languages.en },
      { value: 'ar', label: t.options.languages.ar },
    ],
    user: {
      avatarSrc: profileRecord.avatarSrc,
      avatarFallback: profileRecord.avatarFallback,
      fullName: localize(profileRecord.fullName, language),
      username: profileRecord.username,
      email: profileRecord.email,
      phone: profileRecord.phone,
      country: localize(profileRecord.country, language),
      city: localize(profileRecord.city, language),
      dateOfBirth: formatDate(profileRecord.dateOfBirth, language, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      dateOfBirthInput: profileRecord.dateOfBirth.slice(0, 10),
      gender: localize(profileRecord.gender, language),
      accountId: profileRecord.accountId,
      role: localize(profileRecord.role, language),
      accountType: localize(profileRecord.accountType, language),
      registrationDate: formatDate(profileRecord.registrationDate, language, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      lastLogin: formatDate(profileRecord.lastLogin, language, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
      accountStatus: localize(profileRecord.accountStatus, language),
    },
    security: {
      passwordLastChanged: localize(profileRecord.lastPasswordChange, language),
      sessionsCount: formatNumber(profileRecord.activeSessions, language),
      twoFactorStatus: twoFactorEnabled ? t.badges.enabled : null,
      sessionDevices: profileRecord.sessionDevices.map((session) => ({
        device: localize(session.device, language),
        location: localize(session.location, language),
        lastActive: localize(session.lastActive, language),
      })),
    },
  }
}
