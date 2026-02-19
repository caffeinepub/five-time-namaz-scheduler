type Language = 'en' | 'ur' | 'te';

interface Translations {
  [key: string]: {
    en: string;
    ur: string;
    te: string;
  };
}

const translations: Translations = {
  // Navigation
  home: {
    en: 'Home',
    ur: 'ہوم',
    te: 'హోమ్',
  },
  settings: {
    en: 'Settings',
    ur: 'ترتیبات',
    te: 'సెట్టింగ్స్',
  },
  imam: {
    en: 'Imam',
    ur: 'امام',
    te: 'ఇమామ్',
  },
  superAdmin: {
    en: 'Super Admin',
    ur: 'سپر ایڈمن',
    te: 'సూపర్ అడ్మిన్',
  },
  login: {
    en: 'Login',
    ur: 'لاگ ان',
    te: 'లాగిన్',
  },
  logout: {
    en: 'Logout',
    ur: 'لاگ آؤٹ',
    te: 'లాగౌట్',
  },
  loggingIn: {
    en: 'Logging in...',
    ur: 'لاگ ان ہو رہا ہے...',
    te: 'లాగిన్ అవుతోంది...',
  },

  // Prayer names
  fajr: {
    en: 'Fajr',
    ur: 'فجر',
    te: 'ఫజర్',
  },
  dhuhr: {
    en: 'Dhuhr',
    ur: 'ظہر',
    te: 'దుహర్',
  },
  asr: {
    en: 'Asr',
    ur: 'عصر',
    te: 'అసర్',
  },
  maghrib: {
    en: 'Maghrib',
    ur: 'مغرب',
    te: 'మగ్రిబ్',
  },
  isha: {
    en: 'Isha',
    ur: 'عشاء',
    te: 'ఇషా',
  },

  // Mosque list
  nearbyMosques: {
    en: 'Nearby Mosques',
    ur: 'قریبی مساجد',
    te: 'సమీప మసీదులు',
  },
  mosquesFound: {
    en: 'mosques found',
    ur: 'مساجد ملیں',
    te: 'మసీదులు దొరికాయి',
  },
  mosqueFound: {
    en: 'mosque found',
    ur: 'مسجد ملی',
    te: 'మసీదు దొరికింది',
  },
  kmAway: {
    en: 'km away',
    ur: 'کلومیٹر دور',
    te: 'కి.మీ దూరంలో',
  },
  favorite: {
    en: 'Favorite',
    ur: 'پسندیدہ',
    te: 'ఇష్టమైనది',
  },
  getDirections: {
    en: 'Get Directions',
    ur: 'سمت حاصل کریں',
    te: 'దిశలు పొందండి',
  },
  addedToFavorites: {
    en: 'Added to favorites',
    ur: 'پسندیدہ میں شامل کیا گیا',
    te: 'ఇష్టమైనవాటికి జోడించబడింది',
  },
  removedFromFavorites: {
    en: 'Removed from favorites',
    ur: 'پسندیدہ سے ہٹایا گیا',
    te: 'ఇష్టమైనవాటి నుండి తొలగించబడింది',
  },
  maxFavoritesReached: {
    en: 'You can favorite up to 2 mosques. Favorites appear at the top.',
    ur: 'آپ 2 مساجد کو پسندیدہ بنا سکتے ہیں۔ پسندیدہ اوپر ظاہر ہوتے ہیں۔',
    te: 'మీరు 2 మసీదులను ఇష్టమైనవిగా చేయవచ్చు. ఇష్టమైనవి పైన కనిపిస్తాయి.',
  },

  // Location
  detectingLocation: {
    en: 'Detecting your location...',
    ur: 'آپ کا مقام تلاش کیا جا رہا ہے...',
    te: 'మీ స్థానాన్ని గుర్తిస్తోంది...',
  },
  locationAccessRequired: {
    en: 'Location Access Required',
    ur: 'مقام تک رسائی ضروری ہے',
    te: 'స్థాన యాక్సెస్ అవసరం',
  },
  locationAccessMessage: {
    en: 'GPS location permission is mandatory to use this app. Please enable location access in your browser settings to find nearby mosques.',
    ur: 'اس ایپ کو استعمال کرنے کے لیے جی پی ایس مقام کی اجازت لازمی ہے۔ قریبی مساجد تلاش کرنے کے لیے براہ کرم اپنے براؤزر کی ترتیبات میں مقام تک رسائی فعال کریں۔',
    te: 'ఈ యాప్‌ను ఉపయోగించడానికి GPS స్థాన అనుమతి తప్పనిసరి. సమీప మసీదులను కనుగొనడానికి దయచేసి మీ బ్రౌజర్ సెట్టింగ్‌లలో స్థాన యాక్సెస్‌ను ప్రారంభించండి.',
  },
  retry: {
    en: 'Retry',
    ur: 'دوبارہ کوشش کریں',
    te: 'మళ్లీ ప్రయత్నించండి',
  },
  loadingMosques: {
    en: 'Loading nearby mosques...',
    ur: 'قریبی مساجد لوڈ ہو رہی ہیں...',
    te: 'సమీప మసీదులను లోడ్ చేస్తోంది...',
  },
  noMosquesFound: {
    en: 'No Mosques Found',
    ur: 'کوئی مسجد نہیں ملی',
    te: 'మసీదులు కనుగొనబడలేదు',
  },
  noMosquesMessage: {
    en: 'No mosques found within 10km of your location.',
    ur: 'آپ کے مقام سے 10 کلومیٹر کے اندر کوئی مسجد نہیں ملی۔',
    te: 'మీ స్థానం నుండి 10 కి.మీ పరిధిలో మసీదులు కనుగొనబడలేదు.',
  },

  // Prayer times
  prayerTimes: {
    en: 'Prayer Times',
    ur: 'نماز کے اوقات',
    te: 'ప్రార్థన సమయాలు',
  },
  noPrayerTimes: {
    en: 'No prayer times available for this mosque yet.',
    ur: 'اس مسجد کے لیے ابھی تک نماز کے اوقات دستیاب نہیں ہیں۔',
    te: 'ఈ మసీదు కోసం ఇంకా ప్రార్థన సమయాలు అందుబాటులో లేవు.',
  },

  // Mosque info
  mosqueInformation: {
    en: 'Mosque Information',
    ur: 'مسجد کی معلومات',
    te: 'మసీదు సమాచారం',
  },
  announcements: {
    en: 'Announcements',
    ur: 'اعلانات',
    te: 'ప్రకటనలు',
  },
  noAnnouncements: {
    en: 'No announcements at this time.',
    ur: 'اس وقت کوئی اعلان نہیں۔',
    te: 'ఈ సమయంలో ప్రకటనలు లేవు.',
  },

  // Settings
  settingsTitle: {
    en: 'Settings',
    ur: 'ترتیبات',
    te: 'సెట్టింగ్స్',
  },
  notificationsMandatory: {
    en: 'Push Notifications (Mandatory)',
    ur: 'پش نوٹیفکیشنز (لازمی)',
    te: 'పుష్ నోటిఫికేషన్లు (తప్పనిసరి)',
  },
  notificationsMandatoryMessage: {
    en: 'Push notifications are mandatory for this app. You will receive prayer reminders 10 minutes before each prayer time.',
    ur: 'اس ایپ کے لیے پش نوٹیفکیشنز لازمی ہیں۔ آپ کو ہر نماز کے وقت سے 10 منٹ پہلے نماز کی یاد دہانی موصول ہوگی۔',
    te: 'ఈ యాప్ కోసం పుష్ నోటిఫికేషన్లు తప్పనిసరి. మీరు ప్రతి ప్రార్థన సమయానికి 10 నిమిషాల ముందు ప్రార్థన రిమైండర్‌లను అందుకుంటారు.',
  },
  timeFormat: {
    en: 'Time Format',
    ur: 'وقت کی شکل',
    te: 'సమయ ఆకృతి',
  },
  hour12: {
    en: '12-hour',
    ur: '12 گھنٹے',
    te: '12-గంటల',
  },
  hour24: {
    en: '24-hour',
    ur: '24 گھنٹے',
    te: '24-గంటల',
  },
  languageSelection: {
    en: 'Language',
    ur: 'زبان',
    te: 'భాష',
  },

  // Admin
  imamAdminPanel: {
    en: 'Imam Admin Panel',
    ur: 'امام ایڈمن پینل',
    te: 'ఇమామ్ అడ్మిన్ ప్యానెల్',
  },
  loginAsImam: {
    en: 'Login as Imam',
    ur: 'امام کے طور پر لاگ ان کریں',
    te: 'ఇమామ్‌గా లాగిన్ చేయండి',
  },
  pleaseLoginImam: {
    en: 'Please log in with Internet Identity to access the imam admin panel.',
    ur: 'امام ایڈمن پینل تک رسائی کے لیے براہ کرم انٹرنیٹ آئیڈینٹیٹی کے ساتھ لاگ ان کریں۔',
    te: 'ఇమామ్ అడ్మిన్ ప్యానెల్‌ను యాక్సెస్ చేయడానికి దయచేసి ఇంటర్నెట్ ఐడెంటిటీతో లాగిన్ చేయండి.',
  },
  save: {
    en: 'Save',
    ur: 'محفوظ کریں',
    te: 'సేవ్ చేయండి',
  },
  saving: {
    en: 'Saving...',
    ur: 'محفوظ ہو رہا ہے...',
    te: 'సేవ్ చేస్తోంది...',
  },
  adding: {
    en: 'Adding...',
    ur: 'شامل ہو رہا ہے...',
    te: 'జోడిస్తోంది...',
  },
};

export function getTranslation(key: string, language: Language): string {
  return translations[key]?.[language] || translations[key]?.en || key;
}

export function getPrayerName(name: string, language: Language): string {
  const key = name.toLowerCase();
  return getTranslation(key, language);
}
