export type Job = {
    /** Munkakör, például "Óvodapedagógus" */
    title: string
    /** Munkaidő, például "Teljes munkaidő, heti 40 óra" */
    hours: string
    /** Feltételek, soronként egy */
    requirements: string[]
    /** Jelentkezési határidő, például "2027. március 31." */
    deadline: string
    /** A jelentkezés módja, egy-két mondatban */
    howToApply: string
    /** Kapcsolattartó, lehetőleg beosztás, például "Óvodatitkár". A titkárság telefonszáma és e-mail-címe magától megjelenik. */
    contact: string
}

// Az Állásajánlataink oldal listája. Új állás: vegyen fel ide egy bejegyzést a fenti mezőkkel,
// majd telepítse újra az oldalt (npm run deploy). A betöltött vagy lejárt állást törölje.
// Üres listánál az oldal magától azt írja ki, hogy nincs meghirdetett állás.
// FONTOS: önéletrajzot csak akkor kérjen e-mailben, ha az adatvédelmi oldal már kitér a jelentkezők adataira.
export const jobs: Job[] = []
