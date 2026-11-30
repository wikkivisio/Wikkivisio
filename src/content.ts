export const navItems = [
  { href: '#toiminta', label: 'Miten se toimii' },
  { href: '#hyodyt', label: 'Hyödyt' },
  { href: '#esimerkki', label: 'Esimerkki' },
  { href: '#hinnat', label: 'Hinnat' },
  { href: '#lisapalvelut', label: 'Lisäpalvelut' },
  { href: '#kysymykset', label: 'Kysymykset' },
  { href: '#yhteys', label: 'Yhteys' },
] as const

export const audiences = [
  {
    title: 'Pienyrityksille',
    body: 'Sivu on tehty vuosia sitten, eikä sitä enää ehdi tai osaa uudistaa itse.',
  },
  {
    title: 'Yhdistyksille',
    body: 'Talkoilla kasattu sivu, josta kävijän on vaikea löytää oleellinen.',
  },
  {
    title: 'Yksinyrittäjille',
    body: 'Työaika menee asiakkaisiin. Sivuston pitäisi silti näyttää hereillä olevalta.',
  },
] as const

export const steps = [
  {
    n: '01',
    title: 'Lähetä nykyinen sivusi',
    body: 'Osoite riittää. Katsomme rakenteen, tekstit ja sen, mikä kannattaa säilyttää.',
  },
  {
    n: '02',
    title: 'Kerro toiveesi',
    body: 'Mikä saa muuttua ja mikä pysyä: ilme, järjestys, tekstit tai kaikki. Kerro myös, mikä on tuntunut hankalalta.',
  },
  {
    n: '03',
    title: 'Tekoäly ja ihminen uudistavat',
    body: 'Tekoäly luonnostelee ilmeen ja rakenteen nopeasti. Ihminen tarkistaa työn ja pitää sen toiveidesi mukaisena.',
  },
  {
    n: '04',
    title: 'Hyväksy ja julkaise',
    body: 'Näet ehdotuksen ennen julkaisua. Kommentoit rauhassa. Sivu julkaistaan vasta, kun hyväksyt sen.',
  },
] as const

export const benefits = [
  {
    id: 'edullinen',
    title: 'Edullinen',
    body: 'Uudistus tehdään nykyisen sivusi päälle, joten et maksa koko sivuston rakentamisesta uudelleen. Työ on mitoitettu pienelle yritykselle, yhdistykselle ja yksinyrittäjälle.',
  },
  {
    id: 'nopea',
    title: 'Nopea',
    body: 'Tekoäly lyhentää luonnostelua. Tavoitteena on tiivis työ, ei kuukausien avoin projekti. Tarkan aikataulun saat, kun olemme nähneet sivusi.',
  },
  {
    id: 'toiveet',
    title: 'Asiakkaan toiveiden mukaan',
    body: 'Kerrot, mikä muuttuu ja mikä säilyy. Emme arvaa, miltä haluat näyttää, emmekä julkaise uutta ilmettä sinulta kysymättä.',
  },
  {
    id: 'mobiili',
    title: 'Mobiiliystävällinen',
    body: 'Sivu mukautuu puhelimeen, tablettiin ja tietokoneeseen. Teksti pysyy luettavana ja painikkeet sellaisina, että niihin osuu sormella.',
  },
  {
    id: 'haku',
    title: 'Hakukoneoptimoitu',
    body: 'Selkeät otsikot, kuvaavat sivujen nimet ja johdonmukainen rakenne auttavat kävijää ja hakukonetta. Kyse on perusasioista, ei erillisestä mainoskampanjasta.',
  },
] as const

export const campaignNote =
  'Kampanja: verkkosivupaketit −50 %, kun tilaat viimeistään 31.1.2027. Hinnat sis. ALV:n. −50 % koskee verkkosivupaketteja (Perus, Perus + yhteydenotto, Laaja). Lisäpalvelut eivät sisälly kampanjaan.'

export const packages = [
  {
    name: 'Perus',
    price: '295 €',
    prefix: '',
    compareAt: '590 €',
    badge: '−50 %',
    fit: 'Vanhan sivun uudistus samalla sisällöllä.',
    points: [
      'Vanhan sivun uudistus samalla sisällöllä',
      'Ei sisältömuutoksia',
      'Mobiiliystävällinen',
      'Perus-SEO',
    ],
  },
  {
    name: 'Perus + yhteydenotto',
    price: '495 €',
    prefix: '',
    compareAt: '990 €',
    badge: '−50 %',
    fit: 'Peruspaketti ja lomake, joka vie viestit suoraan sähköpostiisi.',
    points: [
      'Kaikki Perus-paketista',
      'Yhteydenotto- tai tilauslomake suoraan sähköpostiisi',
      'Kaksi muutoskierrosta',
    ],
  },
  {
    name: 'Laaja',
    price: '950 €',
    prefix: 'alkaen',
    compareAt: 'alkaen 1\u00a0900 €',
    badge: '−50 %',
    fit: 'Sisältö mukaan, etusija jonossa ja nopein toimitus.',
    points: [
      'Edellisten pakettien lisäksi',
      'Sisällön suunnittelu, avustus ja muokkaus toiveidesi mukaan',
      'Etusija työjonossa',
      'Nopein toimitus',
    ],
  },
] as const

export const extraHourly = '75 €/h'

export const addons = [
  {
    name: 'Google-näkyvyyden optimointi',
    price: '30 €',
    priceNote: 'kertamaksu',
    note: 'Hakusijoituksia ei voi taata, mutta yrityksesi löytyy oikeista hauista ja kartoilta.',
    points: [
      'Google-yritysprofiilin luonti tai täydennys',
      'Kategoriat, aukioloajat, kuvat ja kuvaus',
      'Sivujen otsikot ja metakuvaukset',
      'Search Console -rekisteröinti',
      'Sivukartta',
      'LocalBusiness-rakenteinen data',
    ],
  },
  {
    name: 'Ylläpitopaketti',
    price: '30 €/kk',
    priceNote: '',
    note: 'Ei määräaikaa, irtisanottavissa kuun loppuun.',
    points: [
      'Enintään 3 pientä teksti- tai kuvamuutosta kuukaudessa',
      'Aukioloaikojen/hintojen/yhteystietojen päivitys',
      'Kuukausittainen kävijäraportti',
      'Toimivuustarkistus ja rikkinäisten linkkien korjaus',
      'Kuukausittainen varmuuskopio',
      'Google-yritysprofiilin pienet päivitykset',
    ],
  },
] as const

export const faqs = [
  {
    q: 'Kenelle Wikkivisio on tarkoitettu?',
    a: 'Suomalaisille pienille yrityksille, yhdistyksille ja yksinyrittäjille, joilla on jo verkkosivut. Tyypillinen lähtökohta on sivu, joka näyttää vanhentuneelta, toimii huonosti puhelimella tai jota kukaan ei enää päivitä.',
  },
  {
    q: 'Pitääkö minun osata koodata tai suunnitella?',
    a: 'Ei. Lähetät nykyisen sivusi osoitteen ja kerrot omin sanoin, mitä toivot. Me vastaamme suunnittelusta ja toteutuksesta.',
  },
  {
    q: 'Mitä tekoäly tekee ja mitä ihminen?',
    a: 'Tekoäly nopeuttaa ilmeen, rakenteen ja tekstiehdotusten luonnostelua. Ihminen tarkistaa työn, sovittaa sen toiveisiisi ja vastaa siitä, että sivu on julkaisukelpoinen. Mitään ei julkaista ilman hyväksyntääsi.',
  },
  {
    q: 'Voinko säilyttää osoitteeni ja nykyiset tekstit?',
    a: 'Kyllä. Uudistus lähtee sivusta, joka sinulla jo on. Kerro, mitkä tekstit, kuvat ja osiot haluat pitää ennallaan.',
  },
  {
    q: 'Kauanko työ kestää?',
    a: 'Tavoitteena on napakka työ, ei kuukausien projekti. Aikataulu riippuu sivun laajuudesta ja siitä, kuinka nopeasti toiveet ja kommentit ehditään käydä läpi. Saat arvion, kun olemme nähneet nykyisen sivusi.',
  },
  {
    q: 'Mitä ilmainen arvio tarkoittaa?',
    a: 'Katsomme nykyisen sivusi ja kuulemme toiveesi. Saat sen jälkeen ehdotuksen laajuudesta sekä suuntaa antavan hinnan ja aikataulun. Arvio ei maksa eikä sido sinua.',
  },
  {
    q: 'Entä jos ehdotus ei tunnu omalta?',
    a: 'Sitä varten on kommenttikierros. Kerrot, mikä ei toimi, ja muokkaamme ehdotusta. Sivu julkaistaan vasta, kun hyväksyt sen.',
  },
  {
    q: 'Ovatko sivulla näkyvät hinnat voimassa?',
    a: 'Kyllä. Hinnat sisältävät arvonlisäveron. Kun tilaat viimeistään 31.1.2027, verkkosivupaketit ovat −50 %: Perus 295 € (normaalisti 590 €), Perus + yhteydenotto 495 € (normaalisti 990 €) ja Laaja alkaen 950 € (normaalisti alkaen 1 900 €). Lisäpalvelut eivät sisälly kampanjaan. Sen jälkeen hinnat ovat Perus 590 €, Perus + yhteydenotto 990 € ja Laaja alkaen 1 900 €. Laajan hinta tarkentuu sivun mukaan. Lisätyö on 75 €/h. Kaikki hinnat sis. ALV:n.',
  },
  {
    q: 'Mistä päin palvelette?',
    a: 'Porista koko Suomeen. Työ hoituu etänä, joten sijaintisi ei rajoita uudistusta.',
  },
] as const

export const contactEmail = 'wikkivisio@gmail.com'

/** Palvelu lähtee Porista ja hoituu etänä koko Suomessa. */
export const serviceArea = 'Porista koko Suomeen'
