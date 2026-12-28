export type HomeLang = 'ru' | 'en' | 'kg';

const ru = {
  nav: { cars: 'Автомобили', tours: 'Туры', foreigners: 'Для иностранцев', contacts: 'Контакты', catalog: 'Каталог', about: 'О компании', rules: 'Условия и оплата' },
  book: 'Забронировать',
  kicker: 'Аренда авто и туры по Кыргызстану',
  title: 'Кыргызстан открывается за рулём',
  lead: 'Надёжные автомобили для путешествий по горам, озёрам и степям. Работаем с иностранными гостями и организуем туры по стране.',
  pickCar: 'Подобрать автомобиль',
  viewTours: 'Смотреть туры',
  servicesTitle: 'Чем мы занимаемся',
  services: [
    { id: 'rent', title: 'Аренда автомобилей', text: 'Легковые авто и внедорожники для города и горных дорог. Пробег не ограничен, помощь на связи 24/7.' },
    { id: 'tours', title: 'Туры по Кыргызстану', text: 'Маршруты к озёрам, ущельям и юртовым стоянкам. Раздел с турами скоро появится.' },
    { id: 'foreigners', title: 'Для иностранных гостей', text: 'Поддержка на английском и помощь с оформлением. Доставим автомобиль по Кыргызстану, Казахстану и Узбекистану.' },
  ],
  carsTitle: 'Наши автомобили',
  noPhoto: 'Фото скоро появится',
  from: 'от',
  perDay: 'сутки',
  viewAll: 'Смотреть все',
  address: 'Бишкек, ул. Бакаева 140/1, офис 305, БЦ Sky Plaza',
  writeUs: 'Написать нам',
};

export type HomeNavId = keyof typeof ru.nav;

export const HOME_TEXTS: Record<HomeLang, typeof ru> = {
  ru,
  en: {
    nav: { cars: 'Cars', tours: 'Tours', foreigners: 'For visitors', contacts: 'Contacts', catalog: 'Catalog', about: 'About us', rules: 'Terms and payment' },
    book: 'Book now',
    kicker: 'Car rental and tours in Kyrgyzstan',
    title: 'Discover Kyrgyzstan from behind the wheel',
    lead: 'Reliable cars for trips across mountains, lakes and steppes. We welcome international guests and organise tours around the country.',
    pickCar: 'Choose a car',
    viewTours: 'View tours',
    servicesTitle: 'What we do',
    services: [
      { id: 'rent', title: 'Car rental', text: 'Cars and SUVs for the city and mountain roads. Unlimited mileage and 24/7 support.' },
      { id: 'tours', title: 'Tours in Kyrgyzstan', text: 'Routes to lakes, gorges and yurt camps. The tours section is coming soon.' },
      { id: 'foreigners', title: 'For international guests', text: 'Support in English and help with paperwork. We deliver cars across Kyrgyzstan, Kazakhstan and Uzbekistan.' },
    ],
    carsTitle: 'Our cars',
    noPhoto: 'Photo coming soon',
    from: 'from',
    perDay: 'day',
    viewAll: 'View all',
    address: 'Office 305, Sky Plaza, 140/1 Bakaev St, Bishkek',
    writeUs: 'Message us',
  },
  kg: {
    nav: { cars: 'Унаалар', tours: 'Турлар', foreigners: 'Чет элдиктерге', contacts: 'Байланыш', catalog: 'Каталог', about: 'Компания жөнүндө', rules: 'Шарттары жана төлөм' },
    book: 'Брондоо',
    kicker: 'Кыргызстан боюнча унаа ижарасы жана турлар',
    title: 'Кыргызстанды рулда отуруп ачыңыз',
    lead: 'Тоолорго, көлдөргө жана талааларга саякаттоо үчүн ишенимдүү унаалар. Чет элдик конокторду тейлеп, өлкө боюнча турларды уюштурабыз.',
    pickCar: 'Унаа тандоо',
    viewTours: 'Турларды көрүү',
    servicesTitle: 'Биз эмне кылабыз',
    services: [
      { id: 'rent', title: 'Унаа ижарасы', text: 'Шаарга жана тоо жолдоруна жеңил унаалар жана жол тандабастар. Жүрүү аралыгы чексиз, 24/7 байланыштабыз.' },
      { id: 'tours', title: 'Кыргызстан боюнча турлар', text: 'Көлдөргө, капчыгайларга жана боз үй конуштарына маршруттар. Турлар бөлүмү жакында ачылат.' },
      { id: 'foreigners', title: 'Чет элдик конокторго', text: 'Англис тилинде колдоо жана документтерге жардам. Унааны Кыргызстан, Казакстан жана Өзбекстан боюнча жеткиребиз.' },
    ],
    carsTitle: 'Биздин унаалар',
    noPhoto: 'Сүрөт жакында кошулат',
    from: '',
    perDay: 'сутка',
    viewAll: 'Баарын көрүү',
    address: 'Бишкек, Бакаев көчөсү 140/1, 305-офис, Sky Plaza',
    writeUs: 'Бизге жазыңыз',
  },
};
