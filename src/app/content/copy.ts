import type { ImageKey } from '../core/images.generated';

export const LANGS = ['en', 'ka', 'ru'] as const;
export type Lang = (typeof LANGS)[number];

type Pair = readonly [title: string, text: string];
type Section = readonly [heading: string, body: string];

export interface Copy {
  langName: string;
  brand: string;
  nav: { home: string; about: string; services: string; gallery: string; contact: string; menu: string; close: string; skip: string };
  call: string;
  social: string;
  hero: { title: string; lead: string; photos: string; book: string; place: string };
  intro: { title: string; text: string };
  features: readonly Pair[];
  services: { title: string; text: string; items: readonly Pair[] };
  gallery: { title: string; open: string; prev: string; next: string; close: string };
  getHere: { title: string; items: readonly Pair[]; tagline: string };
  contact: { title: string; lead: string; phone: string; address: string; addressText: string; maps: string };
  about: { title: string; text: string; listTitle: string; list: readonly string[]; seo: string };
  legal: { privacy: string; terms: string; updated: string; privacyBody: readonly Section[]; termsBody: readonly Section[] };
  notFound: { title: string; text: string; back: string };
  rights: string;
  reviews: { title: string; more: string; stars: string };
  quick: { call: string; label: string };
  metaDescription: string;
}

export const ALT: Record<ImageKey, string> = {
  pool: 'Indoor pool with back-lit onyx walls and a water spout',
  'indoor-jacuzzi': 'Round mosaic jacuzzi in front of a glowing onyx wall',
  billiards: 'Billiard table under a long pendant light, pool in the background',
  poker: 'Poker table with a chip case, jacuzzi and onyx columns behind',
  lounge: 'Lounge with grey sofas, dining table and bar shelf',
  sauna: 'Wood-lined sauna with a lit salt-stone panel',
  'sauna-plunge': 'Sauna door next to a blue mosaic plunge pool',
  spa: 'Massage room with white treatment tables and draped ceiling',
  bedroom: 'Bedroom with a lit marble bed base and grey blinds',
  'bedroom-marble': 'Double bed with marble headboard and wall lights',
  'room-detail': 'Room with towels, robes, TV and full-length mirror',
  terrace: 'Roof terrace with outdoor sofas and a swing seat',
  'terrace-seating': 'Outdoor lounge chairs among potted oleanders',
  'jacuzzi-view': 'Terrace hot tub overlooking green hills and a church',
  'jacuzzi-dusk': 'Terrace hot tub at dusk with city lights below',
  food: 'Party table with platters, canapés and roses',
};

const en: Copy = {
  langName: 'English',
  brand: 'Soho Rooms',
  nav: { home: 'Home', about: 'About', services: 'Services', gallery: 'Gallery', contact: 'Contact', menu: 'Menu', close: 'Close', skip: 'Skip to content' },
  call: 'Call us',
  social: 'Find us online',
  hero: {
    title: 'Soho Rooms',
    lead: 'A modern retreat on the Kojori road, with its own sauna, pool and games lounge.',
    photos: 'See the photos',
    book: 'Book on Airbnb',
    place: 'Tabakhmela · Tbilisi',
  },
  intro: {
    title: 'The place to party, stay and have a great time.',
    text: 'Soho Rooms sits on the Tbilisi–Kojori road, a short drive from the city. Enjoy beautifully designed interiors, a sauna, a pool, a poker table and modern comforts throughout. There is plenty to see, so come and look around.',
  },
  features: [
    ['Pool and jacuzzi', 'An indoor pool lit by glowing onyx walls, plus a terrace hot tub with views over the hills.'],
    ['Sauna and plunge pool', 'A wood-lined sauna and a cold plunge pool, finished in marble and mosaic.'],
    ['Poker and billiards', 'A full poker table and a billiard room for long evenings with friends.'],
    ['Refined rooms', 'Calm, stone-grey interiors with marble headboards, soft indirect light and private terraces.'],
  ],
  services: {
    title: 'The best in every service',
    text: 'Soho Rooms takes pride in being the best at what it does, from the first welcome to the last toast. Here is what we offer.',
    items: [
      ['Spa and massage', 'A calm treatment room with soft draping and warm light, made for massage and complete relaxation.'],
      ['Food, drinks and fruit', 'Platters, canapés, pizza, fresh fruit and drinks, served at the table or by the water.'],
      ['Birthdays, weddings and events', 'Celebrate your birthday, wedding or any special occasion with us. Call us to book.'],
    ],
  },
  gallery: { title: 'Take a look around', open: 'Open photo', prev: 'Previous photo', next: 'Next photo', close: 'Close' },
  getHere: {
    title: 'Getting here',
    items: [
      ['Tabakhmela', 'on the Tbilisi–Kojori road'],
      ['≈ 12 km', 'from Freedom Square'],
      ['Free parking', 'private, for guests'],
    ],
    tagline: 'Where Time Stops',
  },
  contact: {
    title: 'Get in touch',
    lead: 'Give us a call. We are happy to help with bookings and any questions.',
    phone: 'Phone',
    address: 'Address',
    addressText: 'Tbilisi-Kojori St, 0162 Tbilisi',
    maps: 'Open in Google Maps',
  },
  about: {
    title: 'About Soho Rooms',
    text: 'Soho Rooms is the best place to party, stay and have a great time. Find us on Tbilisi-Kojori St, where calm, stylish interiors come with everything you need to relax, from a sauna and a pool to a poker table. We pride ourselves on being the best at our services.',
    listTitle: 'What you will find here',
    list: ['Aesthetic interiors', 'Sauna and plunge pool', 'Indoor pool and jacuzzi', 'Poker table and billiards', 'Terraces with open views', 'Modern rooms and bathrooms', 'Spa and massage', 'Modern comforts throughout', 'And plenty more worth discovering'],
    seo: 'Sauna, indoor pool, terrace hot tub, spa, poker and billiards on the Tbilisi–Kojori road.',
  },
  legal: {
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    updated: 'Last updated: December 2026',
    privacyBody: [
      ['Who we are', 'This website belongs to Soho Rooms Tbilisi, Tbilisi-Kojori St, 0162 Tbilisi. You can reach us on +995 511 30 11 11.'],
      ['What we collect', 'This website does not ask for, collect or store your personal information, and it does not take payments. If you call us, we use your number only to answer your enquiry or handle your booking.'],
      ['Cookies and storage', 'The site stores your language choice in your browser. It does not use advertising or analytics cookies.'],
      ['How we use it', 'We use your details only to reply to your enquiry and handle your booking. We do not sell your data.'],
      ['Third-party services', 'Links to Instagram, Facebook, TikTok, Airbnb, Google Maps and Yandex Maps lead to services with their own privacy policies. Fonts and images are served from this website, not from third parties.'],
      ['Your rights', 'You can ask us to show, correct or delete the personal data we hold about you by calling us. This policy may be updated from time to time.'],
    ],
    termsBody: [
      ['Using this site', 'This website provides information about Soho Rooms Tbilisi. By using it you agree to these terms.'],
      ['Bookings and prices', 'The site is not a booking system. Bookings are arranged by phone or through our Airbnb listing and are subject to the terms agreed at the time of booking. Information on this site may change without notice.'],
      ['Content', 'Photos, logo and text on this site belong to Soho Rooms Tbilisi and may not be copied or reused without permission.'],
      ['Liability', 'We take care to keep the information accurate but cannot guarantee that it is always complete or up to date. We are not responsible for the content of external websites we link to.'],
      ['Contact', 'Questions about these terms? Call +995 511 30 11 11.'],
    ],
  },
  notFound: { title: 'Page not found', text: 'The page you are looking for does not exist or has moved.', back: 'Back to home' },
  rights: 'All rights reserved.',
  reviews: { title: 'What guests say', more: 'More reviews on Airbnb', stars: 'out of 5 stars' },
  quick: { call: 'Call', label: 'Quick contact' },
  metaDescription: 'Soho Rooms Tbilisi: a modern retreat on the Tbilisi–Kojori road with sauna, indoor pool, jacuzzi, spa, poker and billiards, and event hosting.',
};

const ka: Copy = {
  langName: 'ქართული',
  brand: 'სოჰო რუმსი',
  nav: { home: 'მთავარი', about: 'ჩვენ შესახებ', services: 'სერვისები', gallery: 'გალერეა', contact: 'კონტაქტი', menu: 'მენიუ', close: 'დახურვა', skip: 'შინაარსზე გადასვლა' },
  call: 'დაგვირეკეთ',
  social: 'სოციალური ქსელები',
  hero: {
    title: 'სოჰო რუმსი',
    lead: 'თანამედროვე სასტუმრო კოჯრის გზაზე — საკუთარი საუნით, აუზითა და გასართობი ზონით.',
    photos: 'ფოტოების ნახვა',
    book: 'დაჯავშნეთ Airbnb-ზე',
    place: 'ტაბახმელა · თბილისი',
  },
  intro: {
    title: 'საუკეთესო ადგილი წვეულებისთვის, დასასვენებლად და სასიამოვნო დროის გასატარებლად.',
    text: 'სოჰო რუმსი თბილისი–კოჯრის გზაზე მდებარეობს, ქალაქიდან ახლოს. აქ გელოდებათ ესთეტიური ინტერიერი, საუნა, აუზი, პოკერის მაგიდა და თანამედროვე კომფორტი. აქ ბევრი რამაა სანახავი — გვესტუმრეთ და თავად დარწმუნდით.',
  },
  features: [
    ['აუზი და ჯაკუზი', 'შიდა აუზი განათებული ონიქსის კედლებითა და ჯაკუზი ტერასაზე, საიდანაც ბორცვების ხედი იშლება.'],
    ['საუნა და ცივი აუზი', 'ხის საუნა და ცივი აუზი, მოპირკეთებული მარმარილოთი და მოზაიკით.'],
    ['პოკერი და ბილიარდი', 'სრულფასოვანი პოკერის მაგიდა და ბილიარდის ოთახი მეგობრებთან გატარებული გრძელი საღამოებისთვის.'],
    ['დახვეწილი ნომრები', 'მშვიდი ინტერიერი, მარმარილოს საწოლის თავები, რბილი განათება და კერძო ტერასები.'],
  ],
  services: {
    title: 'საუკეთესო ყველა სერვისში',
    text: '',
    items: [
      ['სპა და მასაჟი', 'მყუდრო საპროცედურო ოთახი რბილი ფარდებითა და თბილი განათებით — მასაჟისა და სრული განტვირთვისთვის.'],
      ['კერძები, სასმელები და ხილი', 'ასორტი, კანაპეები, პიცა, ახალი ხილი და სასმელები — მაგიდასთან ან აუზთან.'],
      ['დაბადების დღეები, ქორწილები და ღონისძიებები', 'იზეიმეთ დაბადების დღე, ქორწილი ან ნებისმიერი განსაკუთრებული შემთხვევა ჩვენთან. დაგვირეკეთ და დაჯავშნეთ.'],
    ],
  },
  gallery: { title: 'ნახეთ ახლოდან', open: 'ფოტოს გახსნა', prev: 'წინა ფოტო', next: 'შემდეგი ფოტო', close: 'დახურვა' },
  getHere: {
    title: 'გზა ჩვენამდე',
    items: [
      ['ტაბახმელა', 'თბილისი–კოჯრის გზაზე'],
      ['≈ 12 კმ', 'თავისუფლების მოედნიდან'],
      ['უფასო ავტოსადგომი', 'კერძო, სტუმრებისთვის'],
    ],
    tagline: 'სადაც დრო ჩერდება',
  },
  contact: {
    title: 'დაგვიკავშირდით',
    lead: 'დაგვირეკეთ — სიამოვნებით დაგეხმარებით ჯავშანთან და ნებისმიერ კითხვასთან დაკავშირებით.',
    phone: 'ტელეფონი',
    address: 'მისამართი',
    addressText: 'თბილისი–კოჯრის ქ., 0162 თბილისი',
    maps: 'გახსნა Google Maps-ში',
  },
  about: {
    title: 'სოჰო რუმსის შესახებ',
    text: 'სოჰო რუმსი საუკეთესო ადგილია წვეულებისთვის, დასასვენებლად და სასიამოვნო დროის გასატარებლად. ის თბილისი–კოჯრის ქუჩაზე მდებარეობს და გთავაზობთ მშვიდ, ესთეტიურ ინტერიერს და ყველაფერს, რაც დასასვენებლად გჭირდებათ.',
    listTitle: 'რას ნახავთ აქ',
    list: ['ესთეტიური ინტერიერი', 'საუნა და ცივი აუზი', 'შიდა აუზი და ჯაკუზი', 'პოკერის მაგიდა და ბილიარდი', 'ტერასები ღია ხედებით', 'თანამედროვე ნომრები და სააბაზანოები', 'სპა და მასაჟი', 'თანამედროვე კომფორტი ყველგან', 'და კიდევ ბევრი რამ, რაც ნამდვილად ღირს სანახავად'],
    seo: 'საუნა, შიდა აუზი, ჯაკუზი ტერასაზე, სპა, პოკერი და ბილიარდი თბილისი–კოჯრის გზაზე.',
  },
  legal: {
    privacy: 'კონფიდენციალურობის პოლიტიკა',
    terms: 'გამოყენების პირობები',
    updated: 'ბოლო განახლება: დეკემბერი 2026',
    privacyBody: [
      ['ვინ ვართ', 'ეს ვებგვერდი ეკუთვნის Soho Rooms Tbilisi-ს: თბილისი–კოჯრის ქ., 0162 თბილისი. დაგვიკავშირდით ტელეფონით: +995 511 30 11 11.'],
      ['რას ვაგროვებთ', 'ეს ვებგვერდი არ ითხოვს, არ აგროვებს და არ ინახავს თქვენს პერსონალურ მონაცემებს და არ იღებს გადახდებს. თუ დაგვირეკავთ, თქვენს ნომერს გამოვიყენებთ მხოლოდ შეკითხვაზე საპასუხოდ ან ჯავშნის გასაფორმებლად.'],
      ['Cookie-ები და შენახვა', 'საიტი თქვენს ბრაუზერში ინახავს მხოლოდ არჩეულ ენას. სარეკლამო ან ანალიტიკურ cookie-ებს არ ვიყენებთ.'],
      ['როგორ ვიყენებთ', 'თქვენს მონაცემებს ვიყენებთ მხოლოდ შეკითხვაზე პასუხის გასაცემად და ჯავშნის დასამუშავებლად. მონაცემებს არ ვყიდით.'],
      ['მესამე მხარის სერვისები', 'Instagram-ის, Facebook-ის, TikTok-ის, Airbnb-ის, Google Maps-ისა და Yandex Maps-ის ბმულები გადაგიყვანთ სერვისებზე, რომლებსაც საკუთარი კონფიდენციალურობის პოლიტიკა აქვთ. შრიფტები და ფოტოები ამ საიტიდან იტვირთება და არა მესამე მხარისგან.'],
      ['თქვენი უფლებები', 'შეგიძლიათ დაგვირეკოთ და მოითხოვოთ თქვენი პერსონალური მონაცემების ნახვა, შესწორება ან წაშლა. ეს პოლიტიკა დროდადრო შეიძლება განახლდეს.'],
    ],
    termsBody: [
      ['საიტის გამოყენება', 'ეს ვებგვერდი გთავაზობთ ინფორმაციას Soho Rooms Tbilisi-ს შესახებ. საიტით სარგებლობით თქვენ ეთანხმებით ამ პირობებს.'],
      ['ჯავშანი და ფასები', 'საიტი არ არის ჯავშნის სისტემა. ჯავშანი ხდება ტელეფონით ან Airbnb-ის განცხადების მეშვეობით და ექვემდებარება ჯავშნისას შეთანხმებულ პირობებს. ამ საიტზე არსებული ინფორმაცია შეიძლება გაფრთხილების გარეშე შეიცვალოს.'],
      ['შინაარსი', 'ამ საიტზე განთავსებული ფოტოები, ლოგო და ტექსტი ეკუთვნის Soho Rooms Tbilisi-ს და მისი ნებართვის გარეშე მათი კოპირება ან გამოყენება აკრძალულია.'],
      ['პასუხისმგებლობა', 'ვცდილობთ, ინფორმაცია იყოს ზუსტი, თუმცა ვერ ვიძლევით გარანტიას, რომ ის ყოველთვის სრული და განახლებულია. არ ვართ პასუხისმგებელი იმ გარე საიტების შინაარსზე, რომლებზეც ბმულები გვაქვს.'],
      ['კონტაქტი', 'კითხვები ამ პირობებთან დაკავშირებით? დაგვირეკეთ: +995 511 30 11 11.'],
    ],
  },
  notFound: { title: 'გვერდი ვერ მოიძებნა', text: 'გვერდი, რომელსაც ეძებთ, არ არსებობს ან გადატანილია.', back: 'მთავარ გვერდზე დაბრუნება' },
  rights: 'ყველა უფლება დაცულია.',
  reviews: { title: 'რას ამბობენ სტუმრები', more: 'მეტი შეფასება Airbnb-ზე', stars: '5 ვარსკვლავიდან' },
  quick: { call: 'დარეკვა', label: 'სწრაფი კონტაქტი' },
  metaDescription: 'სოჰო რუმსი: თანამედროვე სასტუმრო თბილისი–კოჯრის გზაზე — საუნა, შიდა აუზი, ჯაკუზი, სპა, პოკერი, ბილიარდი და ღონისძიებები.',
};

const ru: Copy = {
  langName: 'Русский',
  brand: 'Soho Rooms',
  nav: { home: 'Главная', about: 'О нас', services: 'Услуги', gallery: 'Галерея', contact: 'Контакты', menu: 'Меню', close: 'Закрыть', skip: 'Перейти к содержанию' },
  call: 'Позвоните нам',
  social: 'Мы в сети',
  hero: {
    title: 'Soho Rooms',
    lead: 'Современный отель на дороге в Коджори: собственная сауна, бассейн и игровая зона.',
    photos: 'Смотреть фото',
    book: 'Забронировать на Airbnb',
    place: 'Табахмела · Тбилиси',
  },
  intro: {
    title: 'Место, где можно отдохнуть, отпраздновать и отлично провести время.',
    text: 'Soho Rooms находится на дороге Тбилиси–Коджори, совсем рядом с городом. Эстетичные интерьеры, сауна, бассейн, покерный стол и современный комфорт во всём. Здесь многое стоит увидеть — приезжайте и убедитесь сами.',
  },
  features: [
    ['Бассейн и джакузи', 'Крытый бассейн со светящимися стенами из оникса и джакузи на террасе с видом на холмы.'],
    ['Сауна и купель', 'Деревянная сауна и прохладная купель, отделанные мрамором и мозаикой.'],
    ['Покер и бильярд', 'Настоящий покерный стол и бильярдная для долгих вечеров с друзьями.'],
    ['Изысканные номера', 'Спокойные интерьеры, мраморные изголовья кроватей, мягкий свет и собственные террасы.'],
  ],
  services: {
    title: 'Лучший сервис во всём',
    text: 'Soho Rooms гордится тем, что делает своё дело на высшем уровне: от первой встречи до последнего тоста. Вот что мы предлагаем.',
    items: [
      ['СПА и массаж', 'Спокойная процедурная с мягкими драпировками и тёплым светом для массажа и полного расслабления.'],
      ['Угощения, напитки и фрукты', 'Закуски, канапе, пицца, свежие фрукты и напитки: за столом или у воды.'],
      ['Дни рождения, свадьбы и события', 'Отпразднуйте день рождения, свадьбу или любое особое событие у нас. Позвоните и забронируйте.'],
    ],
  },
  gallery: { title: 'Посмотрите сами', open: 'Открыть фото', prev: 'Предыдущее фото', next: 'Следующее фото', close: 'Закрыть' },
  getHere: {
    title: 'Как добраться',
    items: [
      ['Табахмела', 'на дороге Тбилиси–Коджори'],
      ['≈ 12 км', 'от площади Свободы'],
      ['Бесплатная парковка', 'частная, для гостей'],
    ],
    tagline: 'Где время останавливается',
  },
  contact: {
    title: 'Свяжитесь с нами',
    lead: 'Позвоните нам — мы с радостью поможем с бронированием и ответим на любые вопросы.',
    phone: 'Телефон',
    address: 'Адрес',
    addressText: 'ул. Тбилиси–Коджори, 0162 Тбилиси',
    maps: 'Открыть в Google Maps',
  },
  about: {
    title: 'О Soho Rooms',
    text: 'Soho Rooms — лучшее место, чтобы отдохнуть, отпраздновать и отлично провести время. Отель расположен на улице Тбилиси–Коджори: спокойные, стильные интерьеры и всё необходимое для отдыха — от сауны и бассейна до покерного стола. Мы гордимся тем, что наши услуги — лучшие.',
    listTitle: 'Что вас ждёт',
    list: ['Эстетичные интерьеры', 'Сауна и купель', 'Крытый бассейн и джакузи', 'Покерный стол и бильярд', 'Террасы с открытым видом', 'Современные номера и ванные комнаты', 'СПА и массаж', 'Современный комфорт во всём', 'И многое другое, что стоит увидеть'],
    seo: 'Сауна, крытый бассейн, джакузи на террасе, СПА, покер и бильярд на дороге Тбилиси–Коджори.',
  },
  legal: {
    privacy: 'Политика конфиденциальности',
    terms: 'Условия использования',
    updated: 'Последнее обновление: декабрь 2026',
    privacyBody: [
      ['Кто мы', 'Этот сайт принадлежит Soho Rooms Tbilisi, ул. Тбилиси–Коджори, 0162 Тбилиси. Телефон: +995 511 30 11 11.'],
      ['Какие данные мы собираем', 'Этот сайт не запрашивает, не собирает и не хранит ваши персональные данные и не принимает платежи. Если вы нам позвоните, мы используем ваш номер только для ответа на вопрос или оформления бронирования.'],
      ['Cookie и хранение', 'Сайт сохраняет в вашем браузере только выбранный язык. Рекламные и аналитические cookie не используются.'],
      ['Как мы используем данные', 'Мы используем ваши данные только для ответа на запрос и обработки бронирования. Мы не продаём данные.'],
      ['Сторонние сервисы', 'Ссылки на Instagram, Facebook, TikTok, Airbnb, Google Maps и Yandex Maps ведут на сервисы со своей политикой конфиденциальности. Шрифты и фотографии загружаются с этого сайта, а не со сторонних серверов.'],
      ['Ваши права', 'Вы можете позвонить нам и попросить показать, исправить или удалить ваши персональные данные. Эта политика может время от времени обновляться.'],
    ],
    termsBody: [
      ['Использование сайта', 'Этот сайт содержит информацию о Soho Rooms Tbilisi. Пользуясь сайтом, вы принимаете эти условия.'],
      ['Бронирование и цены', 'Сайт не является системой бронирования. Бронирование оформляется по телефону или через наше объявление на Airbnb на условиях, согласованных при бронировании. Информация на сайте может изменяться без предупреждения.'],
      ['Контент', 'Фотографии, логотип и тексты на сайте принадлежат Soho Rooms Tbilisi и не могут копироваться или использоваться без разрешения.'],
      ['Ответственность', 'Мы стараемся поддерживать информацию точной, но не гарантируем её полноту и актуальность. Мы не отвечаем за содержание внешних сайтов, на которые даём ссылки.'],
      ['Контакты', 'Вопросы по условиям? Позвоните: +995 511 30 11 11.'],
    ],
  },
  notFound: { title: 'Страница не найдена', text: 'Страница, которую вы ищете, не существует или была перемещена.', back: 'Вернуться на главную' },
  rights: 'Все права защищены.',
  reviews: { title: 'Отзывы гостей', more: 'Больше отзывов на Airbnb', stars: 'из 5 звёзд' },
  quick: { call: 'Позвонить', label: 'Быстрая связь' },
  metaDescription: 'Soho Rooms Tbilisi: современный отель на дороге Тбилиси–Коджори — сауна, крытый бассейн, джакузи, СПА, покер, бильярд и проведение мероприятий.',
};

export const COPY: Record<Lang, Copy> = { en, ka, ru };
