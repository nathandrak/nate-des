// Language configuration and translations
export type Language = 'en' | 'ar';

export interface Translations {
  appTitle: string;
  requestRide: string;
  profile: string;
  settings: string;
  completeProfile: string;
  profileIncomplete: string;
  profileIncompleteMessage: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  address: string;
  saveProfile: string;
  cancel: string;
  languageSwitch: string;
  english: string;
  arabic: string;
  pickupLocation: string;
  destination: string;
  rideRequested: string;
  fillAllFields: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appTitle: 'RideShare',
    requestRide: 'Request a Ride',
    profile: 'Profile',
    settings: 'Settings',
    completeProfile: 'Complete Your Profile',
    profileIncomplete: 'Profile Incomplete',
    profileIncompleteMessage: 'Please complete your profile before requesting a ride. We need your information to ensure a safe and reliable service.',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    email: 'Email Address',
    address: 'Home Address',
    saveProfile: 'Save Profile',
    cancel: 'Cancel',
    languageSwitch: 'Language',
    english: 'English',
    arabic: 'العربية',
    pickupLocation: 'Pickup Location',
    destination: 'Destination',
    rideRequested: 'Ride requested successfully!',
    fillAllFields: 'Please fill in all fields',
  },
  ar: {
    appTitle: 'رايد شير',
    requestRide: 'طلب رحلة',
    profile: 'الملف الشخصي',
    settings: 'الإعدادات',
    completeProfile: 'أكمل ملفك الشخصي',
    profileIncomplete: 'الملف الشخصي غير مكتمل',
    profileIncompleteMessage: 'يرجى إكمال ملفك الشخصي قبل طلب رحلة. نحتاج إلى معلوماتك لضمان خدمة آمنة وموثوقة.',
    fullName: 'الاسم الكامل',
    phoneNumber: 'رقم الهاتف',
    email: 'البريد الإلكتروني',
    address: 'عنوان المنزل',
    saveProfile: 'حفظ الملف الشخصي',
    cancel: 'إلغاء',
    languageSwitch: 'اللغة',
    english: 'English',
    arabic: 'العربية',
    pickupLocation: 'موقع الاستلام',
    destination: 'الوجهة',
    rideRequested: 'تم طلب الرحلة بنجاح!',
    fillAllFields: 'يرجى ملء جميع الحقول',
  },
};

export const getTranslations = (language: Language): Translations => {
  return translations[language];
};
