// Abu Jamal CyberShield - Internationalization
// Arabic primary with English support

export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    // App
    appName: 'درع أبو جمال السيبراني',
    appTagline: 'منصة العدالة الرقمية',
    
    // Navigation
    home: 'الرئيسية',
    submitReport: 'تقديم بلاغ',
    trackCase: 'تتبع البلاغ',
    login: 'تسجيل الدخول',
    logout: 'تسجيل الخروج',
    dashboard: 'لوحة التحكم',
    
    // Report Form
    reportTitle: 'تقديم بلاغ جديد',
    reportSubtitle: 'أبلغ عن جريمة إلكترونية بشكل آمن وسري',
    caseTitle: 'عنوان البلاغ',
    caseTitlePlaceholder: 'اكتب عنواناً مختصراً للبلاغ',
    description: 'وصف تفصيلي',
    descriptionPlaceholder: 'اشرح تفاصيل الحادثة بدقة...',
    violationType: 'نوع الانتهاك',
    platformUrl: 'رابط المنصة',
    platformUrlPlaceholder: 'رابط المنشور أو الحساب المخالف',
    accusedAccountUrl: 'رابط الحساب المتهم',
    accusedAccountUrlPlaceholder: 'رابط حساب المتهم (اختياري)',
    reporterContact: 'معلومات الاتصال',
    reporterContactPlaceholder: 'رقم الهاتف أو طريقة التواصل (اختياري)',
    reporterEmail: 'البريد الإلكتروني',
    reporterEmailPlaceholder: 'للتواصل معك حول البلاغ (اختياري)',
    uploadEvidence: 'رفع الأدلة',
    uploadEvidenceDesc: 'صور، فيديوهات، لقطات شاشة',
    submit: 'تقديم البلاغ',
    submitting: 'جاري التقديم...',
    
    // Violation Types
    privacy_violation: 'انتهاك الخصوصية',
    non_consensual_media: 'نشر صور/فيديو بدون موافقة',
    blackmail: 'ابتزاز',
    hate_speech: 'خطاب كراهية أو تحريض',
    terrorism_support: 'دعم منظمات إرهابية',
    other: 'أخرى',
    
    // Case Status
    caseStatus: 'حالة البلاغ',
    enterCaseNumber: 'أدخل رقم البلاغ',
    caseNumberPlaceholder: 'مثال: DJ-20240115-1234',
    track: 'تتبع',
    tracking: 'جاري البحث...',
    caseNotFound: 'لم يتم العثور على البلاغ',
    
    // Status Labels
    new: 'جديد',
    under_analysis: 'قيد التحليل',
    evidence_collected: 'تم جمع الأدلة',
    network_linked: 'تم ربط الشبكة',
    report_submitted: 'تم تقديم البلاغ الرسمي',
    closed: 'مغلق',
    escalated: 'تم التصعيد',
    
    // Severity
    low: 'منخفض',
    medium: 'متوسط',
    high: 'مرتفع',
    critical: 'حرج',
    
    // Success Messages
    reportSubmitted: 'تم تقديم البلاغ بنجاح',
    caseNumberIs: 'رقم البلاغ الخاص بك هو',
    saveNumber: 'احفظ هذا الرقم لتتبع حالة البلاغ',
    
    // Errors
    error: 'خطأ',
    errorSubmitting: 'حدث خطأ أثناء تقديم البلاغ',
    tryAgain: 'حاول مرة أخرى',
    required: 'مطلوب',
    
    // Dashboard
    totalCases: 'إجمالي البلاغات',
    newCases: 'بلاغات جديدة',
    inProgress: 'قيد المعالجة',
    resolved: 'تم الحل',
    
    // Auth
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    fullName: 'الاسم الكامل',
    signIn: 'دخول',
    signUp: 'إنشاء حساب',
    signingIn: 'جاري الدخول...',
    noAccount: 'ليس لديك حساب؟',
    haveAccount: 'لديك حساب؟',
    
    // Hero
    heroTitle: 'نحارب الجرائم الإلكترونية',
    heroSubtitle: 'منصة متكاملة لتوثيق وتحليل وإبلاغ الجرائم الإلكترونية بشكل قانوني واحترافي',
    getStarted: 'ابدأ الآن',
    learnMore: 'اعرف المزيد',
    
    // Features
    feature1Title: 'بلاغات آمنة',
    feature1Desc: 'تقديم بلاغات بشكل مجهول وآمن مع حماية كاملة للخصوصية',
    feature2Title: 'توثيق رقمي',
    feature2Desc: 'حفظ الأدلة الرقمية بتقنية SHA256 لضمان سلامتها',
    feature3Title: 'تحليل متقدم',
    feature3Desc: 'تحليل الشبكات والحسابات المرتبطة لكشف الجناة',
    feature4Title: 'تقارير رسمية',
    feature4Desc: 'إعداد تقارير قانونية جاهزة للتقديم للجهات المختصة',
  },
  en: {
    // App
    appName: 'Abu Jamal CyberShield',
    appTagline: 'Digital Justice Platform',
    
    // Navigation
    home: 'Home',
    submitReport: 'Submit Report',
    trackCase: 'Track Case',
    login: 'Login',
    logout: 'Logout',
    dashboard: 'Dashboard',
    
    // Report Form
    reportTitle: 'Submit New Report',
    reportSubtitle: 'Report cybercrime safely and confidentially',
    caseTitle: 'Report Title',
    caseTitlePlaceholder: 'Enter a brief title for the report',
    description: 'Detailed Description',
    descriptionPlaceholder: 'Describe the incident in detail...',
    violationType: 'Violation Type',
    platformUrl: 'Platform URL',
    platformUrlPlaceholder: 'Link to the violating post or account',
    accusedAccountUrl: 'Accused Account URL',
    accusedAccountUrlPlaceholder: 'Link to the accused account (optional)',
    reporterContact: 'Contact Information',
    reporterContactPlaceholder: 'Phone or contact method (optional)',
    reporterEmail: 'Email',
    reporterEmailPlaceholder: 'For case updates (optional)',
    uploadEvidence: 'Upload Evidence',
    uploadEvidenceDesc: 'Images, videos, screenshots',
    submit: 'Submit Report',
    submitting: 'Submitting...',
    
    // Violation Types
    privacy_violation: 'Privacy Violation',
    non_consensual_media: 'Non-consensual Media Sharing',
    blackmail: 'Blackmail/Extortion',
    hate_speech: 'Hate Speech/Incitement',
    terrorism_support: 'Terrorism Support',
    other: 'Other',
    
    // Case Status
    caseStatus: 'Case Status',
    enterCaseNumber: 'Enter Case Number',
    caseNumberPlaceholder: 'Example: DJ-20240115-1234',
    track: 'Track',
    tracking: 'Searching...',
    caseNotFound: 'Case not found',
    
    // Status Labels
    new: 'New',
    under_analysis: 'Under Analysis',
    evidence_collected: 'Evidence Collected',
    network_linked: 'Network Linked',
    report_submitted: 'Report Submitted',
    closed: 'Closed',
    escalated: 'Escalated',
    
    // Severity
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
    
    // Success Messages
    reportSubmitted: 'Report submitted successfully',
    caseNumberIs: 'Your case number is',
    saveNumber: 'Save this number to track your case',
    
    // Errors
    error: 'Error',
    errorSubmitting: 'Error submitting report',
    tryAgain: 'Try again',
    required: 'Required',
    
    // Dashboard
    totalCases: 'Total Cases',
    newCases: 'New Cases',
    inProgress: 'In Progress',
    resolved: 'Resolved',
    
    // Auth
    email: 'Email',
    password: 'Password',
    fullName: 'Full Name',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    signingIn: 'Signing in...',
    noAccount: "Don't have an account?",
    haveAccount: 'Have an account?',
    
    // Hero
    heroTitle: 'Fighting Cybercrime',
    heroSubtitle: 'A comprehensive platform for documenting, analyzing, and reporting cybercrime legally and professionally',
    getStarted: 'Get Started',
    learnMore: 'Learn More',
    
    // Features
    feature1Title: 'Safe Reports',
    feature1Desc: 'Submit reports anonymously with complete privacy protection',
    feature2Title: 'Digital Documentation',
    feature2Desc: 'Evidence preserved with SHA256 technology for integrity',
    feature3Title: 'Advanced Analysis',
    feature3Desc: 'Network and account analysis to identify perpetrators',
    feature4Title: 'Official Reports',
    feature4Desc: 'Legal reports ready for submission to authorities',
  },
} as const;

export type TranslationKey = keyof typeof translations.ar;

export function getTranslation(lang: Language, key: TranslationKey): string {
  return translations[lang][key] || key;
}
