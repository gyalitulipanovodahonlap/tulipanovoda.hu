import { documents, type SiteDocument } from './documents-data'

export const contact = {
    address: '2360 Gyál, Tulipán utca 23.',
    phone: '29/341-544',
    phoneHref: 'tel:+3629341544',
    hours: 'Nyitva 6 és 18 óra között',
    emails: [
        ['Titkárság', 'tulipan.titkarsag@tulipanovoda.hu'],
        ['Gazdasági ügyek', 'tulipan.gazdasagi@tulipanovoda.hu'],
        ['Óvodavezető', 'tulipan.vezeto@tulipanovoda.hu'],
        ['Óvodavezető-helyettes', 'tulipan.helyettes@tulipanovoda.hu'],
    ],
}

// Az 1%-os felajánlás adatai: a főoldalon, a hírekben és a Támogatóink oldalon is innen jelennek meg.
export const foundation = {
    name: 'Alapítvány A Tulipán Utcai Óvodáért',
    taxNumber: '18720222-1-13',
}

export const parentLinks: SiteDocument[] = [
    documents.etkezesiDij,
    documents.ingyenes,
    documents.atutalasos,
    documents.specialis,
    documents.korzethatar,
    { href: '/havi-hireink/', title: 'Tulipán Hírmondó', note: 'Havi híreink' },
]

// Stem heights follow the design; the flowers grow at different levels.
export const facts = [
    { value: '2006', label: 'szeptemberében nyitottuk meg kapuinkat', petal: '#fad232', text: '#1b1b1b', stem: 56 },
    { value: '10+1', label: 'csoport: tíz óvodai és egy gyógypedagógiai', petal: '#fff', text: '#1b1b1b', stem: 110 },
    { value: '308', label: 'férőhely, nagy aulával és tornaszobával', petal: '#c20a4d', text: '#fff', stem: 72 },
    { value: '6–18', label: 'óráig vagyunk nyitva', petal: '#c6e9da', text: '#1b1b1b', stem: 128 },
]

export type Activity = { title: string; note?: string; color: string; circles?: number[][]; paths: string[] }

// Térítésmentes foglalkozások: a főoldalon és a Szolgáltatásaink oldalon is megjelennek.
export const activities: Activity[] = [
    {
        title: 'Fejlesztő- és gyógy\u00adpedagógia',
        color: 'bg-brand-green text-white',
        paths: ['M10 24H24C18 10 40 10 34 24H50V38C64 32 64 54 50 48V62H10Z'],
    },
    { title: 'Logopédia', color: 'bg-brand-yellow', paths: ['M10 14H60V48H34L20 62V48H10Z', 'M22 27H48M22 37H40'] },
    { title: 'Pszichológus', color: 'bg-brand text-white', paths: ['M36 62L14 38C2 22 24 6 36 22C48 6 70 22 58 38Z'] },
    {
        title: 'Hittan',
        note: 'katolikus és református',
        color: 'bg-white',
        paths: ['M36 20C28 12 16 12 8 14V56C16 54 28 54 36 62C44 54 56 54 64 56V14C56 12 44 12 36 20V62'],
    },
    {
        title: 'Zene-ovi',
        color: 'bg-brand-yellow',
        circles: [
            [20, 54, 8],
            [52, 48, 8],
        ],
        paths: ['M28 54V18L60 10V48'],
    },
    {
        title: 'Néphagyo\u00admány\u00adőrzés',
        note: 'és néptánc',
        color: 'bg-brand text-white',
        paths: [
            'M36 64V44M36 44C14 42 12 26 14 12C24 16 32 22 36 30C40 22 48 16 58 12C60 26 58 42 36 44ZM36 64C26 64 20 58 18 52M36 64C46 64 52 58 54 52',
        ],
    },
    {
        title: 'Ügyes kezek',
        note: 'tehetséggondozó műhely',
        color: 'bg-white',
        circles: [
            [18, 54, 8],
            [54, 54, 8],
        ],
        paths: ['M23 47L52 10M49 47L20 10'],
    },
    {
        title: 'Bozsik Program',
        note: 'labdarúgás',
        color: 'bg-brand-green text-white',
        circles: [[36, 36, 27]],
        paths: ['M36 24L47 32L43 45H29L25 32ZM36 24V9M47 32L61 27M43 45L52 57M29 45L20 57M25 32L11 27'],
    },
]

// Térítéses foglalkozások (2025/2026): csak a Szolgáltatásaink oldalon jelennek meg.
export const paidActivities: Activity[] = [
    {
        title: 'Kézilabda',
        color: 'bg-white',
        circles: [[36, 36, 27]],
        paths: ['M12 24C28 26 44 42 48 60', 'M24 12C28 28 44 44 60 48'],
    },
    { title: 'Ovifoci', note: 'Gyáli BKSE', color: 'bg-brand text-white', circles: [[36, 50, 9]], paths: ['M8 60V14H64V60'] },
    {
        title: '„Így Tedd Rá!”',
        color: 'bg-brand-green text-white',
        circles: [
            [22, 16, 7],
            [50, 16, 7],
        ],
        paths: ['M22 32V60M50 32V60M8 42L22 32L36 42L50 32L64 42'],
    },
    {
        title: 'Szenzoros integrációs terápia',
        color: 'bg-white',
        circles: [[36, 13, 7]],
        paths: ['M36 27V42M14 32H58M36 42L26 56M36 42L46 56M10 63H62'],
    },
    {
        title: 'Úszás',
        note: 'Magyar Úszó Szövetség',
        color: 'bg-brand text-white',
        circles: [[52, 24, 7]],
        paths: ['M12 34L28 18L42 34', 'M8 48Q17 40 26 48T44 48T62 48M8 62Q17 54 26 62T44 62T62 62'],
    },
]

// A Bemutatkozunk oldal rendezvénylistájából az évszakhoz köthető programok.
export const seasons = [
    {
        title: 'Ősz',
        color: 'bg-brand-yellow',
        events: ['Őszi családi nap', 'Takarítási világnap', 'Népmese világnapja', 'Zene világnapja', 'Állatok világnapja'],
    },
    { title: 'Tél', color: 'bg-mint', events: ['Adventi munkadélután', 'Télapó', 'Advent és karácsony', 'Farsang'] },
    {
        title: 'Tavasz',
        color: 'bg-brand text-white',
        events: [
            'Víz világnapja',
            'Húsvétozás',
            'Föld napja',
            'Anyák napja',
            'Madarak és fák napja',
            'Biztonságos Óvoda hete',
            'Tavaszi Tulipánnap',
            'Pünkösdölés',
        ],
    },
    {
        title: 'Nyár eleje',
        color: 'bg-brand-green text-white',
        events: ['Gyereknap', 'Nemzeti összetartozás napja', 'Környezetvédelmi világnap', 'Évzáró, óvodai búcsúk'],
    },
]

// Fénykép hozzáadása: tegye a képet a public/images mappába, és vegyen fel ide egy új sort.
// Gyerekekről készült kép csak szülői hozzájárulással kerülhet ki.
export const photos: { image: string; alt: string; wide?: boolean }[] = [
    { image: 'fobejarat.jpg', alt: 'A Tulipán Óvoda főbejárata', wide: true },
]

export const awards = [
    ['orokos-zold-ovoda', 'Örökös Zöld Óvoda'],
    ['madarbarat-ovoda', 'Madárbarát Óvoda'],
    ['gondolkodj-egeszsegesen', 'Gondolkodj Egészségesen! Program'],
    ['allatbarat-ovoda', 'Állatbarát Óvoda'],
    ['boldog-ovoda', 'Boldog Óvoda'],
    ['biztonsagos-ovoda', 'Biztonságos Óvoda'],
]
