export type GalleryPhoto = {
    /** Path inside public/images/, for example "galeria/2026-06-kornyezetvedelmi-vilagnap/01.jpg". */
    image: string
    alt: string
    /** Pixel size of the file, so the page does not jump while it loads. */
    width: number
    height: number
}

export type GalleryEvent = {
    title: string
    /** "2026-06", or "2026-01-22" when the day is known. */
    date: string
    photos: GalleryPhoto[]
}

// Az Eseményeink képekben oldal tartalma, a legfrissebb eseménnyel kezdve.
//
// Új fénykép:
// 1. Csak olyan kép kerülhet fel, amelyhez megvan a szülői hozzájárulás az új honlapra is.
// 2. A fájl a public/images/galeria/<esemény>/ mappába kerül, például
//    public/images/galeria/2026-06-kornyezetvedelmi-vilagnap/01.jpg (legfeljebb kb. 1600 képpont széles).
// 3. Az esemény photos listájába kerül egy sor, a kép valódi méretével:
//    { image: "galeria/2026-06-kornyezetvedelmi-vilagnap/01.jpg", alt: "Gyerekek virágot ültetnek az udvaron", width: 1600, height: 1067 },
// Az alt röviden leírja, mi látszik a képen. Gyermek neve SOHA nem szerepelhet benne, a fájlnévben sem.
// Kép levétele: a sorát és a fájlt is törölni kell, majd újra közzétenni az oldalt.
export const galleryEvents: GalleryEvent[] = [
    { title: 'Környezetvédelmi világnap', date: '2026-06', photos: [] },
    { title: 'Nemzeti Összetartozás Napja', date: '2026-06', photos: [] },
    { title: 'Biztonságos Óvoda hete', date: '2026-05', photos: [] },
    { title: 'Kihívás Napja', date: '2026-05', photos: [] },
    { title: 'Hangszersimogató – Kodály Zoltán Alapfokú Művészeti Iskola', date: '2026-05', photos: [] },
    { title: 'Kézilabda fesztivál', date: '2026-05', photos: [] },
    { title: 'Tulipán Nap – Családi Nap', date: '2026-05', photos: [] },
    { title: 'Madarak és fák napja', date: '2026-05', photos: [] },
    { title: 'Utazó Planetárium az óvodánkban', date: '2026-04', photos: [] },
    { title: 'Föld hete projektünk', date: '2026-04', photos: [] },
    { title: 'Tavasz köszöntése kiszézéssel, villőzéssel', date: '2026-04', photos: [] },
    { title: 'Az autizmus világnapja', date: '2026-04', photos: [] },
    { title: 'Húsvétra való készülődés – tojásfestés, locsolkodás', date: '2026-04', photos: [] },
    { title: '„Kipp-kopp a fűben” – bábszínházi előadás', date: '2026-03', photos: [] },
    { title: '„Na Szia Mentő” program a Csillag csoportban', date: '2026-03', photos: [] },
    { title: 'Nemzeti ünnepünk, március 15-e, kokárdakiállítással egybekötve', date: '2026-03', photos: [] },
    { title: 'Így ünnepeltük a víz világnapját', date: '2026-03', photos: [] },
    { title: 'Víz világnapja kiállítás óvodánkban', date: '2026-03', photos: [] },
    { title: 'Legók varázslatos világa a Halacska csoportban', date: '2026-02', photos: [] },
    { title: 'Legók varázslatos világa a Virág csoportban', date: '2026-02', photos: [] },
    { title: 'Legók varázslatos világa a Delfin csoportban', date: '2026-02', photos: [] },
    { title: 'Tulipános farsangunk, II. felvonás', date: '2026-02', photos: [] },
    { title: 'Tulipános farsangunk, I. felvonás', date: '2026-02', photos: [] },
    { title: 'Az én mackóm kiállítás', date: '2026-02', photos: [] },
    { title: 'Egészséghónap az oviban', date: '2026-01', photos: [] },
    { title: 'A magyar kultúra napja', date: '2026-01-22', photos: [] },
    { title: 'Játék a hóban', date: '2026-01-21', photos: [] },
    { title: 'Bozsik', date: '2026-01-19', photos: [] },
    { title: 'Karácsony', date: '2025-12-16', photos: [] },
    { title: 'Kertbarátok Köre – karácsonyi műsor', date: '2025-12-15', photos: [] },
    { title: 'Advent, 3. gyertyagyújtás', date: '2025-12', photos: [] },
]
