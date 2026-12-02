// Dr.Miller — джерело всіх фактів: dr.miller.vn.ua (головна, /doctors, /price, /cases, /reviews, /contacts, /gallery, /blog), станом на 01.12.2026.
// Великі тексти сторінок послуг, блогу, кейсів і прайсу — у app/content/*.json (зібрано з їхнього сайту).
import PRICES from './content/prices.json';

export const SAMPLE = false;

export const BRAND = {
  name: 'Dr.Miller',
  kind: 'Стоматологія',
  city: 'Вінниця',
  logo: '/img/logo-light.svg',
  mark: 'implant',
  skin: 'forest',
  colors: {
    dark: '#0c1f16', dark2: '#12291d', dark3: '#1c3b2a',
    accent: '#0f9a3e', accent2: '#3fc46b', accentSoft: '#dcf3e2',
    light: '#f5f8f4', light2: '#e7efe6', ink: '#13221a', muted: '#5f7166',
    onDark: '#eef5ef', onAccent: '#ffffff',
  },
  since: null,
  license: null,
  concept: 'Концепт нового сайту для Dr.Miller · Bridge Agency',
  meta: {
    title: 'Dr.Miller — сімейна стоматологія у Вінниці · онлайн-запис',
    description: 'Концепт нового сайту Dr.Miller: онлайн-запис до лікаря, прайс з пошуком, калькулятор імпланта.',
  },
};

export const CLINIC = {
  address: 'вул. Порика, 40, прим. 48, Вінниця',
  mapQuery: 'Dr.Miller Порика 40 Вінниця',
  phones: ['+38 (067) 525-88-55', '+38 (063) 525-88-55'],
  hours: [['Пн–Пт', '09:00–20:00'], ['Субота', '09:00–16:00'], ['Неділя', 'вихідний']],
  email: 'dr.miller8855@gmail.com',
  instagram: 'https://www.instagram.com/dr.miller.vn/',
  facebook: 'https://www.facebook.com/dr.miller.vn/',
};

export const SCHEDULE = { 0: null, 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [9, 16] };

export const RATING = { score: '4.6', source: 'оцінка в Google' };

export const DOCTORS = [
  { id: 'miller', name: 'Леонід Міллер', full: 'Міллер Леонід Самуїлович', role: 'Головний лікар, хірург-імплантолог, ортопед', bio: 'Член ITI. Практикує з 2002 року.', tags: ['implant', 'surgery', 'extraction', 'protez', 'consult'], photo: '/img/doc/miller.jpg', lead: true },
  { id: 'sorokopud', name: 'Олександр Сорокопуд', full: 'Сорокопуд Олександр Ігорович', role: 'Терапевт, ортопед', bio: 'Канали, пломби, коронки, вініри, чистка й відбілювання.', tags: ['therapy', 'micro', 'protez', 'aesthetic', 'cleaning', 'whitening', 'consult'], photo: '/img/doc/sorokopud.jpg' },
  { id: 'bogdan', name: 'Тетяна Богдан', full: 'Богдан Тетяна Миколаївна', role: 'Ортодонт', bio: 'Брекети й естетична стоматологія. Досвід понад 8 років.', tags: ['ortho', 'aesthetic', 'consult'], photo: '/img/doc/bogdan.jpg' },
  { id: 'kuchuhurna', name: 'Оксана Кучугурна', full: 'Кучугурна Оксана Валеріївна', role: 'Дитячий стоматолог', bio: 'Понад 12 років з дітьми: молочні й постійні зуби, ясна, герметизація фісур.', tags: ['kids'], photo: '/img/doc/kuchuhurna.jpg' },
];
export const LEAD_LABEL = 'Головний лікар';

// Послуги: slug — адреса в демо, key — розділ на їхньому сайті (/servises/<key>), tag — для запису й фільтрів.
export const SERVICES = [
  { slug: 'implantatsiya', lead: 'Повертаємо втрачені зуби на імплантах Osstem, ICX і Straumann — від одного зуба до всієї щелепи. Хірург-імплантолог з практикою з 2002 року.', key: 'imp_hir', tag: 'implant', title: 'Імплантація', short: 'Імплантація', from: 19600, kicker: 'Osstem · ICX · Straumann', photo: '/img/clinic/osstem.jpg' },
  { slug: 'ortodontiya', lead: 'Брекети й ортодонтичні апарати для дітей і дорослих: металеві, керамічні, сапфірові, самолігуючі. План лікування — після діагностики.', key: 'ortodont', tag: 'ortho', title: 'Брекети й прикус', short: 'Брекети', from: 16900, kicker: 'Діти й дорослі', photo: '/img/cases/case-7.jpg' },
  { slug: 'dytyacha-stomatolohiya', lead: 'Окремий дитячий кабінет і лікарка з 12-річним досвідом роботи з дітьми. Лікуємо молочні й постійні зуби — спокійно і без страху.', key: 'kids_dent', tag: 'kids', title: 'Дитяча стоматологія', short: 'Дітям', from: 400, kicker: 'Окрема дитяча кімната', photo: '/img/clinic/kids-room.jpg' },
  { slug: 'protezuvannya', lead: 'Цирконієві, керамічні й металокерамічні коронки, вкладки, мости, бюгельні та знімні протези. Відбитки можна зняти цифровим сканером 3Shape.', key: 'protez', tag: 'protez', title: 'Коронки й протези', short: 'Протезування', from: 5400, kicker: 'Цирконій, кераміка, бюгелі', photo: '/img/cases/case-23.jpg' },
  { slug: 'terapiya', lead: 'Лікуємо карієс, канали, ясна, стоматит — з анестезією, яку підбирають індивідуально.', key: 'terapevt', tag: 'therapy', title: 'Лікування зубів', short: 'Лікування', from: 1250, kicker: 'Карієс, канали, ясна', photo: '/img/clinic/room1.jpg' },
  { slug: 'mikroskop', lead: 'Канали, карієс і складні випадки під збільшенням мікроскопа: видно те, що не видно оком.', key: 'lechenie-zubov-pod-mikroskopom', tag: 'micro', title: 'Лікування під мікроскопом', short: 'Мікроскоп', from: 2300, kicker: 'Канали й складні випадки', photo: '/img/clinic/tools.jpg' },
  { slug: 'restavratsiya', lead: 'Вініри, художня реставрація і цифровий дизайн посмішки — щоб побачити результат ще до лікування.', key: 'hud_rest', tag: 'aesthetic', title: 'Вініри й реставрація', short: 'Естетика', from: 2750, kicker: 'Цифровий дизайн посмішки', photo: '/img/cases/case-1.jpg' },
  { slug: 'vidbilyuvannya', lead: 'Офісне відбілювання системою Magic Smile за один візит.', key: 'vidbil', tag: 'whitening', title: 'Відбілювання', short: 'Відбілювання', from: 6000, kicker: 'Magic Smile', photo: '/img/clinic/whitening.jpg' },
  { slug: 'chystka', lead: 'Ультразвук і Air Flow: знімаємо камінь і наліт, полірування — в тому ж візиті.', key: 'cleaning', tag: 'cleaning', title: 'Професійна чистка', short: 'Чистка', from: 1500, kicker: 'Ультразвук + Air Flow', photo: '/img/clinic/smile.jpg' },
  { slug: 'khirurhiya', lead: 'Синус-ліфтинг, кісткова пластика, пластика ясен і вуздечок, лікування кісти, резекція верхівки кореня.', key: 'surgery', tag: 'surgery', title: 'Хірургія', short: 'Хірургія', from: 2100, kicker: 'Синус-ліфтинг, кісткова пластика', photo: null },
  { slug: 'vydalennya', lead: 'Видаляємо зуби, зокрема зуби мудрості, — у складних випадках п’єзотомом.', key: 'tooth-extraction', tag: 'extraction', title: 'Видалення зубів', short: 'Видалення', from: 1400, kicker: 'Зуби мудрості, п’єзотом', photo: null },
  { slug: 'diahnostyka', lead: 'Панорамний знімок, прицільний рентген і КТ — на місці, без поїздок містом.', key: 'diagnostika', tag: 'diag', title: 'Рентген і КТ', short: 'Діагностика', from: 450, kicker: 'Знімок за кілька хвилин', photo: '/img/clinic/diagnosis.jpg', anyDoctor: true },
  { slug: 'konsultatsiya', lead: 'Огляд, знімок і план лікування з цінами. Також невідкладна допомога, коли болить.', key: 'konsultaciya', tag: 'consult', title: 'Консультація', short: 'Консультація', from: 400, kicker: 'І невідкладна допомога', photo: '/img/clinic/team2.jpg', anyDoctor: true },
];

// Які групи прайсу показувати на сторінці послуги (назви груп — як у їхньому прайсі)
export const PRICE_MAP = {
  implantatsiya: ['Імплантація зубів', 'Протезування на імплантах OSSTEM, ICX', 'Протезування на імплантах STRAUMANN'],
  ortodontiya: ['Брекет системи та елайнери', 'Ортодонтія', 'Ортодонтичні апарати', 'Ретенція та капи', 'Мікроімпланти'],
  'dytyacha-stomatolohiya': ['Молочні зуби', 'Герметизація фісур і фторування'],
  protezuvannya: ['Ортопедія', 'Протези'],
  terapiya: ['Лікування карієсу, реставрації', 'Ендодонтичне лікування зубів'],
  mikroskop: ['Лікування під мікроскопом'],
  restavratsiya: ['Лікування карієсу, реставрації'],
  vidbilyuvannya: ['Професійна гігієна та кюретаж'],
  chystka: ['Професійна гігієна та кюретаж'],
  khirurhiya: ['Хірургія'],
  vydalennya: ['Хірургія'],
  diahnostyka: ['Діагностика'],
  konsultatsiya: ['Загальні процедури'],
};
// Фільтр рядків для послуг, що ділять одну групу прайсу
export const PRICE_FILTER = {
  restavratsiya: /реставрац|вінір/i,
  vidbilyuvannya: /відбіл/i,
  chystka: /гігієн|чистка|Air|полірув/i,
  vydalennya: /видалення/i,
  khirurhiya: /^(?!Видалення зуба)/i,
  konsultatsiya: /консульт|огляд|план лікування|знімок/i,
};
export const pricesFor = (slug) => {
  const groups = (PRICE_MAP[slug] || []).map((g) => PRICES.find((p) => p.group === g)).filter(Boolean);
  const f = PRICE_FILTER[slug];
  return groups.map((g) => ({ group: g.group, items: f ? g.items.filter(([n]) => f.test(n)) : g.items })).filter((g) => g.items.length);
};
export { PRICES };

export const REVIEWS = [
  { name: 'Ника Тузбайя', doc: 'kuchuhurna', date: '22.11.2026', text: 'Хочу щиро подякувати клініці Dr. Miller та особливо лікарці Оксані Валеріївні, за уважність, детальне пояснення про проблеми та як їх вирішити, високий професіоналізм, спокій та відчуття безпеки за дитину та здоров\'я його зубів. Син із радістю, легкістю та без страху йде на прийом до своєї лікарки.' },
  { name: 'Yuliia Kaduk', doc: 'sorokopud', date: '24.10.2026', text: 'Мені ще ніколи в житті не лікували зуби настільки швидко, якісно, чітко й водночас впевнено. Усе продумано до дрібниць: спочатку грамотна діагностика, потім чіткий план лікування, де кожен етап має своє обґрунтування.' },
  { name: 'Анастасія Нарбут', doc: 'bogdan', date: '15.10.2026', text: 'Я встановлювала тут брекети, і нещодавно вже зняла систему з верхньої щелепи. Результатом я просто неймовірно задоволена, він однозначно перевершив мої очікування!' },
  { name: 'Tamara Karmalita', doc: 'miller', date: '30.09.2026', text: 'Дуже вдячна Міллеру Леонід Самуіловичу за індивідуальний підхід , швидкість , впевненість в тому що він робить і звичайно за результат . І взагалі команда працює злагоджено і професійно.' },
  { name: 'Юлия Николаева', doc: 'kuchuhurna', date: '24.09.2026', text: 'Не кожен лікар здатен заспокоїти дитину, зацікавити її та вилікувати зубчик без жодної сльозинки, без знеболення ! Ви — професіонал своєї справи і лікар від Бога.' },
  { name: 'Татьяна Осадчая', doc: 'sorokopud', date: '09.10.2026', text: 'Крім імплантації, мені паралельно лікували, ставили коронки на інші, не імплантовані, зуби, зробили гігієнічну чистку... В цій клініці все: професіоналізм, інноваційні підходи, чутливе ставлення, гарантія якості.' },
  { name: 'Мария Самоброд', doc: 'bogdan', date: '02.10.2026', text: 'За рік носіння брекет-системи ми отримали результат, якого дуже хотіли: виправлений прикус і неймовірно гарну, рівну посмішку. Але найцінніше — разом із красивою посмішкою у дитини з’явилося ще більше впевненості в собі!' },
  { name: 'Tanya Olutska', doc: 'sorokopud', date: '14.09.2026', text: 'Лікувались у лікаря Сорокопуд Олександр Ігорович. Чудовий лікар який знайшов підхід до моєї доньки яка дуже боїться стоматологів, дуже вдячні за лікування усіх зубчиків.' },
  { name: 'Pavlo Havrasiienko', doc: 'miller', date: '30.10.2026', text: 'Хороша клініка. Лікував зуби і ставив імплант. Робота виконана якісно.' },
  { name: 'Светлана Липинская', doc: null, date: '06.10.2026', text: 'Задоволена і самим процесом, і результатом. Усе пройшло абсолютно безболісно, лікарі уважні, професійні та дуже делікатні. Окремо хочу відзначити ставлення адміністрації — привітні, уважні та завжди готові допомогти.' },
];

// FAQ головної — з їхньої головної сторінки (скорочено)
export const HOME_FAQ = [
  ['Скільки коштує лікування?', 'Точну суму лікар назве після огляду. Повний прайс — на сайті, з пошуком по кожній послузі.'],
  ['Чи боляче лікувати зуби?', 'Анестезію підбирають індивідуально — щоб не було боляче навіть при лікуванні каналів чи імплантації.'],
  ['Чи бувають знижки?', 'Так, регулярно діють знижки на окремі послуги, наприклад лікування карієсу, брекети чи вініри.'],
  ['Можна зробити рентген у клініці?', 'Так: цифровий рентген Gendex і комп’ютерна томографія — на місці, без поїздок містом.'],
];

// ─── нижче нічого міняти не треба ───
export const CONSULT = null;
export const ANY_DOCTOR = { id: 'any', name: 'Будь-який лікар', role: 'Найближчий вільний час', tags: [], photo: null };
export const BOOKABLE = SERVICES;
export const doctorsFor = (tag) => {
  const s = SERVICES.find((x) => x.tag === tag);
  if (!tag || s?.anyDoctor) return DOCTORS;
  const list = DOCTORS.filter((d) => d.tags.includes(tag));
  return list.length ? list : DOCTORS;
};
export const phoneHref = (p = CLINIC.phones[0]) => `tel:${p.replace(/[^\d+]/g, '').replace(/^\+?38/, '+38')}`;
export const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('');
