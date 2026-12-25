export const SCHOOL = {
  name: 'Mateřská škola Plzeň - Křimice',
  street: 'Vochovská 428/25',
  city: 'Plzeň 5 - Křimice',
  zip: '322 00',
  hours: '6:00–16:30',
  phone: '724 723 126',
  phoneHref: 'tel:+420724723126',
  landline: '377 822 268',
  landlineHref: 'tel:+420377822268',
  email: 'skola@mskrimice.plzen-edu.cz',
  director: 'Marta Mauleová',
  directorPhone: '724 093 614',
  directorEmail: 'mauleovama@mskrimice.plzen-edu.cz',
  kitchenLead: 'Lucia Kučerková',
  kitchenEmail: 'kucerkovalu@mskrimice.plzen-edu.cz',
  kitchenHours: 'pondělí až čtvrtek, 7:30–13:00',
  dataBox: 'ra52d6',
  program: 'Čtyři roční období, více stromy napoví',
  mapUrl: 'https://mapy.cz/zakladni?q=Vochovsk%C3%A1%20428%2F25%2C%20Plze%C5%88',
  twigsee: 'https://app.twigsee.com',
  documents: [
    { label: 'Školní řád', href: 'https://mskrimice.plzen.eu/aktuality/skolni-rad-2024-2025-v1/' },
    { label: 'Řád školní jídelny', href: 'https://mskrimice.plzen.eu/stravovani/rad-skolni-jidelny/' },
    { label: 'Povinně zveřejňované informace', href: 'https://mskrimice.plzen.eu/aktuality/povinne-zverejnovane-informace/' },
    { label: 'Informace o stravování', href: 'https://mskrimice.plzen.eu/stravovani/' },
  ],
} as const

export const NAV_ITEMS = [
  { id: 'uvod', label: 'Úvod' },
  { id: 'o-nas', label: 'O nás' },
  { id: 'tridy', label: 'Naše třídy' },
  { id: 'aktivity', label: 'Naše aktivity' },
  { id: 'aktuality', label: 'Aktuality' },
  { id: 'stravovani', label: 'Stravování' },
  { id: 'foto', label: 'Foto' },
  { id: 'kontakt', label: 'Kontakt' },
] as const

export const NEWS = [
  {
    date: '15. 6. 2026',
    title: 'Informační schůzka pro rodiče nově příchozích dětí',
    text: 'Informace pro rodiny připravující příchod dítěte do školky.',
    image: 'https://mskrimice.plzen.eu/informacni-schuzka-pro-nbsp-rodice-nove-prichozich-deti-photo-pg-1528519-496-701-.jpg',
    imageAlt: 'Informační schůzka pro rodiče nově příchozích dětí',
    category: 'Pro nové rodiny',
    url: 'https://mskrimice.plzen.eu/aktuality/informacni-schuzka-pro-rodice-nove-prichozich-deti-v1/',
  },
  {
    date: '1. 4. 2026',
    title: 'Přijaté děti k předškolnímu vzdělávání 2026/2027',
    text: 'Zveřejněn seznam přijatých dětí pro nový školní rok.',
    image: 'https://mskrimice.plzen.eu/prijate-deti-k-nbsp-predskolnimu-vzdelavani-2026-2027-photo-pg-1528516-546-791-.jpg',
    imageAlt: 'Zahrada mateřské školy v Křimicích',
    category: 'Zápis a přijímání',
    url: 'https://mskrimice.plzen.eu/aktuality/prijate-deti-k-predskolnimu-vzdelavani-2026-2027-v1/',
  },
  {
    date: '5. 2. 2026',
    title: 'Přijímací řízení',
    text: 'Aktuální informace k přijímacímu řízení mateřské školy.',
    image: 'https://mskrimice.plzen.eu/prijimaci-rizeni-materska-skola-plzen-krimice-photo-pg-1528507-312-441-.jpg',
    imageAlt: 'Budova mateřské školy v Křimicích',
    category: 'Zápis a přijímání',
    url: 'https://mskrimice.plzen.eu/aktuality/prijimaci-rizeni-materska-skola-plzen-krimice-v1/',
  },
  {
    date: '11. 1. 2026',
    title: 'Den otevřených dveří 2026',
    text: 'Pozvánka k návštěvě naší mateřské školy.',
    image: 'https://mskrimice.plzen.eu/den-otevrenych-dveri-ms-photo-pg-1528504-595-744-.jpg',
    imageAlt: 'Zahrada a budova mateřské školy',
    category: 'Ze života školky',
    url: 'https://mskrimice.plzen.eu/aktuality/den-otevrenych-dveri-2026/',
  },
  {
    date: '21. 5. 2025',
    title: 'Školní řád',
    text: 'Školní řád Mateřské školy Plzeň - Křimice.',
    image: 'https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/1514854.jpg',
    imageAlt: 'Prostředí třídy v mateřské škole',
    category: 'Dokumenty pro rodiče',
    url: 'https://mskrimice.plzen.eu/aktuality/skolni-rad-2024-2025-v1/',
  },
]

export const MENU_NOTE = 'Ukázka jídelníčku z 14.–18. 12. Aktuální jídelní lístek je v aplikaci Twigsee.'

export const MENU = [
  { day: 'Pondělí 14. 12.', items: ['Přesnídávka: dalamánek, sýrová pomazánka, mléko', 'Polévka: kuřecí vývar s nudlemi', 'Oběd: krůtí na paprice, těstoviny', 'Svačina: jablko, bílý jogurt'] },
  { day: 'Úterý 15. 12.', items: ['Přesnídávka: chléb s máslem a vejcem, čaj', 'Polévka: zeleninová s kuskusem', 'Oběd: pečená ryba, bramborová kaše', 'Svačina: rohlík, pomazánka z červené řepy'] },
  { day: 'Středa 16. 12.', items: ['Přesnídávka: ovesná kaše s hruškou', 'Polévka: rajská s rýží', 'Oběd: hovězí maso, dušená mrkev, brambory', 'Svačina: domácí perník, mléko'] },
  { day: 'Čtvrtek 17. 12.', items: ['Přesnídávka: chléb s tvarohovou pomazánkou', 'Polévka: bramborová', 'Oběd: zeleninové rizoto se sýrem', 'Svačina: mandarinka, křehký chléb'] },
  { day: 'Pátek 18. 12.', items: ['Přesnídávka: vánočka, kakao', 'Polévka: čočková', 'Oběd: kuřecí plátek, šťouchané brambory', 'Svačina: ovocný salát'] },
]

export const PHOTOS = [
  ['1516363', 'Každý den vaříme speciality z písku'],
  ['1514854', 'Obýváček u Broučků'],
  ['1514860', 'Správné mytí rukou'],
  ['1514857', 'Kapří umývárna'],
  ['1524564', 'Hladoví ježci u Broučků'],
  ['1528463', 'Komety a vánoční kapři'],
] as const
