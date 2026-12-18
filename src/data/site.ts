// Tot conținutul site-ului stă aici, ca să se schimbe fără să atingi componentele.
// Sursele datelor reale: profilul Google Business „Restart Your Body” (adresă, program, telefon, recenzii)
// și Instagramul @restartyourbody.ro (terapiile). Ce e pus de noi e marcat cu TODO(real).
import type { ImageMetadata } from 'astro';

import fotoTriggerPoint from '../assets/foto/trigger-point.jpg';
import fotoMasajSportiv from '../assets/foto/masaj-sportiv.jpg';
import fotoManevre from '../assets/foto/manevre-cervical.jpg';
import fotoKinesio from '../assets/foto/kinesio-tape.jpg';
import fotoCompex from '../assets/foto/compex.jpg';
import fotoVentuze from '../assets/foto/ventuze.jpg';
import fotoSpalier from '../assets/foto/spalier.jpg';
import fotoDomiciliu from '../assets/foto/domiciliu.jpg';

export const firma = {
  nume: 'Restart Your Body',
  terapeut: 'Răzvan Iosif',
  telefon: '0727 252 639',
  telefonHref: 'tel:+40727252639',
  whatsapp: '40727252639',
  strada: 'Str. Nerva Traian 19A, bloc M71',
  zona: 'Sector 3, București',
  adresaScurta: 'Str. Nerva Traian 19A, Sector 3',
  // Numele și adresa din Google Business, ca pinul să cadă pe cabinet.
  locHarta: 'Restart Your Body, Strada Nerva Traian 19-25A, București',
  google: 'https://www.google.com/maps?cid=4626599867363480848',
  instagram: 'https://www.instagram.com/restartyourbody.ro/',
  nota: '5,0',
  recenzii: 77,
  program: [
    { zile: 'Luni – Vineri', ore: '08:00 – 20:00' },
    { zile: 'Sâmbătă', ore: '08:00 – 14:00' },
    { zile: 'Duminică', ore: 'închis' },
  ],
  programScurt: 'L–V 8–20, S 8–14',
};

export function linkWhatsApp(text: string): string {
  return `https://wa.me/${firma.whatsapp}?text=${encodeURIComponent(text)}`;
}

export interface Recenzie {
  nume: string;
  data: string;
  text: string;
}

export interface Zona {
  id: string;
  /** Ce apare în selectorul din hero, după „Mă doare”. */
  optiune: string;
  eticheta: string;
  titlu: string;
  text: string;
  terapii: string[];
  recenzie: Recenzie;
}

// Recenziile sunt copiate de pe Google așa cum le-au scris pacienții (fără emoji). „…” marchează părțile scoase.
export const zone: Zona[] = [
  {
    id: 'spate',
    optiune: 'spatele',
    eticheta: 'Spate',
    titlu: 'Spate și hernie de disc',
    text: 'Durerea de spate vine de multe ori din mușchi contractați care trag de coloană și apasă pe nervi. Răzvan verifică postura și mobilitatea, caută punctele trigger și lucrează direct pe ele, cu dry needling, masaj profund și tehnici osteopatice. Pleci acasă cu 2–3 exerciții care țin spatele liber între ședințe.',
    terapii: ['Dry needling', 'Masaj terapeutic', 'Tehnici osteopatice', 'Exerciții pentru acasă'],
    recenzie: {
      nume: 'Oxana Storoj',
      data: 'noiembrie 2023',
      text: 'De 4,5 ani m-am chinuit cu spatele (hernie de disc), aveam dureri permanente. Mereu faceam tot felul de manipulatii, exercitii, masaje, acupunctura si altele. Nimic nu ajuta. Pana nu am ajuns la Razvan. Dupa prima sedinta durerea a scazut, dupa a 4 a disparut.',
    },
  },
  {
    id: 'cervical',
    optiune: 'cervicala',
    eticheta: 'Cervical',
    titlu: 'Cervicală și dureri de cap',
    text: 'Gâtul încordat și umerii ridicați de la birou dau des dureri de cap și migrene. Răzvan eliberează mușchii din ceafă, de la baza craniului și dintre omoplați, cu dry needling și masaj, apoi lucrează pe mobilitatea gâtului. Primești și câteva exerciții de făcut la birou.',
    terapii: ['Dry needling', 'Masaj terapeutic', 'Mobilizări cervicale', 'Exerciții de postură'],
    recenzie: {
      nume: 'Ivașcu Anda',
      data: 'aprilie 2025',
      text: 'am venit cu o durere insuportabila de umeri si spate si migrene … iar dupa 5 sedinte de dry needling am aflat dupa ani de zile cum e sa dormi fara durere',
    },
  },
  {
    id: 'umar',
    optiune: 'umărul',
    eticheta: 'Umăr',
    titlu: 'Umăr blocat sau dureros',
    text: 'Umărul care nu se mai ridică peste cap sau doare noaptea are de obicei mușchi scurtați în jurul omoplatului și în piept. Răzvan îi lucrează cu masaj, dry needling și Compex, apoi reface mișcarea pas cu pas, cu benzi elastice și exerciții la spalier.',
    terapii: ['Dry needling', 'Masaj', 'Electrostimulare Compex', 'Exerciții cu benzi'],
    recenzie: {
      nume: 'Anca Chira',
      data: 'noiembrie 2026',
      text: 'Am mers la el cu o durere de umăr, ce persista deja de 1 luna de zile. Am inceput cu masaj, dry needling, si alte tehnici ce mi-au redat capacitatea de a continua cu inotul … Dupa primele 2 sedinte, umarul mi-a permis sa revin la inot fara probleme.',
    },
  },
  {
    id: 'cot',
    optiune: 'cotul',
    eticheta: 'Cot',
    titlu: 'Cot (epicondilită)',
    text: 'Epicondilita, „cotul tenismenului”, vine din mușchii antebrațului suprasolicitați: tenis, mouse, unelte, copilul ținut în brațe. Răzvan lucrează pe mușchii antebrațului cu dry needling și masaj și verifică și umărul, care de multe ori încarcă cotul.',
    terapii: ['Dry needling', 'Masaj', 'Kinesio taping', 'Exerciții de încărcare'],
    recenzie: {
      nume: 'Alex Alex',
      data: 'septembrie 2025',
      text: 'Dupa multe incercari cu tratamente cu laser, curenti si infiltratii, am ajuns la Razvan. Dupa 4-5 sedinte am scapat complet de durerile de cot cauzate de epicondilita. Au trecut vreo 5 luni de atunci, am jucat tenis si durerile nu au revenit.',
    },
  },
  {
    id: 'genunchi',
    optiune: 'genunchiul',
    eticheta: 'Genunchi',
    titlu: 'Genunchi și recuperare după fracturi',
    text: 'După o fractură, o entorsă sau o operație, mușchii slăbesc și articulația se rigidizează. Recuperarea merge pas cu pas: întâi masaj și mobilizări pentru durere, apoi exerciții de forță și echilibru, până la mers normal și înapoi la sport.',
    terapii: ['Mobilizări', 'Electrostimulare Compex', 'Exerciții de forță', 'Kinesio taping'],
    recenzie: {
      nume: 'Mihaela Pepenel',
      data: 'iulie 2024',
      text: 'Am suferit in primavara anului 2023 un accident la ski, fractura de condil femural drept. Recuperarea am inceput-o in situatia in care ma deplasam cu foarte mare greutate pe distante scurte. Rezultatul muncii depuse de catre Dl. Razvan Iosif este deosebit, in primavara acestui an, 2024, am putut sa skiez din nou.',
    },
  },
  {
    id: 'contracturi',
    optiune: 'un mușchi (contractură)',
    eticheta: 'Contracturi',
    titlu: 'Contracturi și dureri după sport',
    text: 'Contracturile apar după antrenamente grele, după o mișcare bruscă sau după ore în aceeași poziție. Răzvan le tratează cu masaj sportiv, dry needling, ventuze și kinesio taping, ca să revii la antrenament fără să forțezi zona.',
    terapii: ['Masaj sportiv', 'Dry needling', 'Ventuze', 'Kinesio taping'],
    recenzie: {
      nume: 'Nicoleta Catrinescu',
      data: 'octombrie 2024',
      text: 'tratament impecabil pentru o contractura musculara, am reusit sa scap de dureri incredibile cu ajutorul tratamentului primit la Restart Your Body',
    },
  },
];

export interface Terapie {
  id: string;
  titlu: string;
  text: string;
  foto: ImageMetadata;
  alt: string;
}

// TODO(real): pozele de stoc (Unsplash) se înlocuiesc cu poze făcute de Răzvan în cabinet, la fiecare terapie.
export const terapii: Terapie[] = [
  {
    id: 'dry-needling',
    titlu: 'Dry needling',
    text: 'Ace foarte fine, sterile, de unică folosință, introduse direct în punctul trigger, nodul din mușchi care întreține durerea. Mușchiul se relaxează, circulația revine și durerea scade, de multe ori chiar din prima ședință.',
    foto: fotoTriggerPoint,
    alt: 'Terapeut care apasă un punct trigger pe antebrațul unui pacient',
  },
  {
    id: 'masaj',
    titlu: 'Masaj sportiv și terapeutic',
    text: 'Masaj profund pe mușchii încărcați, cu presiunea adaptată pe zona care doare. Pentru sportivi, înainte de competiții sau după antrenamente grele. Pentru ceilalți, după zile lungi la birou sau în picioare.',
    foto: fotoMasajSportiv,
    alt: 'Mâini care lucrează cu presiune pe spatele unui pacient',
  },
  {
    id: 'osteopatie',
    titlu: 'Tehnici osteopatice și chiropractice',
    text: 'Mobilizări și manevre blânde pe coloană, bazin și articulații, ca să își recapete mișcarea normală. Se fac doar după evaluare și numai acolo unde au sens.',
    foto: fotoManevre,
    alt: 'Terapeut care face o manevră pe gâtul și umărul unui pacient',
  },
  {
    id: 'kinesio',
    titlu: 'Kinesio taping',
    text: 'Benzi elastice lipite pe piele, care susțin mușchiul sau articulația între ședințe. Le porți 3–5 zile, inclusiv la sport și la duș.',
    foto: fotoKinesio,
    alt: 'Benzi de kinesio tape aplicate pe umerii și gâtul unei paciente',
  },
  {
    id: 'compex',
    titlu: 'Electrostimulare Compex',
    text: 'Aparatele Compex lucrează pe mușchi prin impulsuri electrice: relaxează contracturile, scad durerea și ajută la refacerea forței după accidentări. Pe grupele mari de mușchi folosim și pistolul de masaj Compex.',
    foto: fotoCompex,
    alt: 'Răzvan lucrează cu pistolul de masaj Compex pe spatele unui pacient',
  },
  {
    id: 'ventuze',
    titlu: 'Ventuze (cupping)',
    text: 'Ventuzele trag pielea și fascia în sus și iau presiunea de pe mușchi. Lasă urme rotunde care dispar în câteva zile și merg bine pe spate, umeri și coapse.',
    foto: fotoVentuze,
    alt: 'Ventuze aplicate pe spatele unui pacient',
  },
  {
    id: 'antrenament',
    titlu: 'Antrenament personal și recuperare',
    text: 'Exerciții la spalier, cu TRX și benzi elastice, ca mușchii să rămână puternici după ce durerea a trecut. Pleci și cu un program scurt pentru acasă.',
    foto: fotoSpalier,
    alt: 'Spalierul din cabinet, cu benzi elastice și TRX agățate',
  },
  {
    id: 'domiciliu',
    titlu: 'Terapie la domiciliu',
    text: 'Dacă nu te poți deplasa sau nu ai timp, Răzvan vine la tine acasă cu tot ce trebuie pentru ședință. Spune-ne zona și ziua care îți convine.',
    foto: fotoDomiciliu,
    alt: 'Terapeut care lucrează pe spatele unui pacient, pe un prosop întins pe jos',
  },
];

// TODO(real): prețurile sunt puse de noi după piața din București (dec. 2026). Se înlocuiesc cu tarifele lui Răzvan.
export const preturi = {
  sedinte: [
    { nume: 'Prima ședință', detaliu: 'evaluare și tratament, 60 min', pret: '200 lei' },
    { nume: 'Ședință de terapie', detaliu: 'dry needling, masaj, tehnici osteopatice, 50 min', pret: '200 lei' },
    { nume: 'Masaj sportiv', detaliu: '60 min', pret: '180 lei' },
    { nume: 'Kinesio taping', detaliu: 'o zonă, în afara ședinței', pret: '50 lei' },
    { nume: 'Ședință la domiciliu', detaliu: 'în București', pret: 'de la 300 lei' },
  ],
  abonamente: [
    { nume: '5 ședințe', pret: '900 lei', pe: '180 lei / ședință', valabil: 'valabil 6 săptămâni', pentru: 'Pentru o durere clară: un umăr, un cot, o contractură.' },
    { nume: '10 ședințe', pret: '1.700 lei', pe: '170 lei / ședință', valabil: 'valabil 3 luni', pentru: 'Pentru dureri vechi de spate sau gât și pentru recuperare după accidentări.' },
  ],
};

// Recenzii reale de pe Google, așa cum au fost scrise (fără emoji).
export const recenzii: Recenzie[] = [
  {
    nume: 'Gabriel-Adrian Eremia',
    data: 'iunie 2025',
    text: 'Am ajuns la Răzvan cu dureri groaznice de cervicală și cu umărul complet blocat, abia puteam să mă mișc. Încă de la prima ședință, am simțit că sunt pe mâini bune. Răzvan are o abordare extrem de profesionistă și știe exact ce face – mi-a explicat fiecare pas, a lucrat cu răbdare și precizie, iar rezultatele au fost peste așteptări. După câteva ședințe, mobilitatea a revenit aproape complet și durerile s-au diminuat considerabil.',
  },
  {
    nume: 'Gabriela Mureșan',
    data: 'iulie 2025',
    text: 'Am ajuns la Razvan cu mana dreapta complet imobila, cu dureri crunte generate de o epicondilita si o bursita (zona cotului), care abia cedau la antiinflamatoare. Dupa o singura sedinta am indreptat aproape complet mana si durerea a disparut ca prin minune. Am revenit la a doua sedinta de dry needling si acum pot sa fac orice miscari faceam si inainte!',
  },
  {
    nume: 'Georgia Mihalcut',
    data: 'octombrie 2024',
    text: 'După un an in care am incercat fel și fel de terapii pentru durerea de spate, am trecut pragul cabinetului Restart your body. Medicii mi-au recomandat să fac RMN + tratament cu antiinflamatoare, insă am refuzat acest lucru deoarece am simțit că durerea mea poate fi tratată diferit. După câteva ședințe cu Răzvan, pot spune că sunt alt om. Nu mă mai doare nimic, mă odihnesc noaptea și mă simt extraordinar de bine.',
  },
  {
    nume: 'Vlad Hâncu',
    data: 'februarie 2025',
    text: 'Am ajuns la Razvan dupa ani de dureri de cap si tratamente multiple cu antiinflamatoare. Dupa doar cateva sedinta mi-a redat “linistea”. Un profesionist desăvârșit si un om foarte linistit si placut.',
  },
  {
    nume: 'Agatha Peptea',
    data: 'august 2024',
    text: 'Excelent! Am ajuns aici total intepenita de spate si gat. Dupa 4 sedinte rezultatele sunt spectaculoase - mobilitate buna si nicio durere. Recomand cu tot entuziasmul',
  },
  {
    nume: 'Dumitrița',
    data: 'noiembrie 2024',
    text: 'E "medicul nostru de urgenta" pentru durerile de spate si nu doar. Il recomand cu caldura pe Razvan si prietenilor si familiei. E unicul specialist care mi-a explicat punctat cauza migrenelor mele. Mi-a scos durerile de spate de multe ori, si continui sa apelez la el de fiecare data cand imi apar durerile.',
  },
  {
    nume: 'Neagu Ioana',
    data: 'octombrie 2024',
    text: 'După luni de dureri de spate, am ajuns la Razvan. Abordarea sa practică și concentrarea pe rezolvarea cauzei problemei, nu doar a simptomelor, m-au ajutat să mă recuperez. Îl recomand oricui are nevoie de rezultate reale!',
  },
  {
    nume: 'Ioana Ciudin',
    data: 'iunie 2023',
    text: 'Tot ce gasesti la un centru mare de kinetoterapie si fizioterapie poti face la Restart Your Body. E genul de loc in care ajungi pentru ca ai o problema si ramai pe termen lung pentru "mentenanță".',
  },
  {
    nume: 'Iuliana Dumitru',
    data: 'octombrie 2024',
    text: 'Am ajuns printr-o recomandare si am gasit un spatiu prietenos si un profesionist care nu doar trateaza, dar te invata cum sa si previi. Excelenta experienta!',
  },
];

// TODO(real): răspunsurile se confirmă cu Răzvan (durate, ce aduci, domiciliu).
export const intrebari = [
  {
    q: 'Doare dry needling-ul?',
    a: 'Înțepătura abia se simte, acul e mult mai subțire decât cel de la injecții. Când atinge punctul trigger, mușchiul face o mică tresărire și poți simți o durere scurtă, ca o crampă. După ședință, zona poate fi sensibilă o zi sau două, ca după un antrenament.',
  },
  {
    q: 'Câte ședințe o să-mi trebuiască?',
    a: 'Depinde de problemă și de cât de veche e. La o contractură recentă ajung de multe ori 1–2 ședințe. La dureri vechi de spate sau de gât, diferența clară apare de obicei după 3–5 ședințe. După prima ședință afli cam de câte mai e nevoie.',
  },
  {
    q: 'Am nevoie de trimitere de la medic sau de RMN?',
    a: 'Nu. Dacă ai RMN, radiografii sau scrisori medicale, adu-le la prima ședință, ajută la evaluare. Dacă la evaluare apare ceva ce ține de medic, îți spunem și te îndrumăm spre specialist.',
  },
  {
    q: 'Cât durează o ședință?',
    a: 'Prima ședință durează în jur de 60 de minute, cu evaluarea inclusă. Ședințele următoare durează 45–50 de minute.',
  },
  {
    q: 'Cum să vin îmbrăcat?',
    a: 'Cu haine comode, în care te poți mișca. Pentru masaj și dry needling zona tratată trebuie să fie descoperită. În cabinet ai prosoape curate.',
  },
  {
    q: 'Veniți și la domiciliu?',
    a: 'Da. Scrie-ne pe WhatsApp zona în care stai și ziua care îți convine, iar Răzvan îți spune când poate ajunge.',
  },
];

export const meniu = [
  { href: '#afectiuni', text: 'Afecțiuni' },
  { href: '#terapii', text: 'Terapii' },
  { href: '#despre', text: 'Despre' },
  { href: '#cabinet', text: 'Cabinet' },
  { href: '#preturi', text: 'Prețuri' },
  { href: '#recenzii', text: 'Recenzii' },
  { href: '#contact', text: 'Contact' },
];
