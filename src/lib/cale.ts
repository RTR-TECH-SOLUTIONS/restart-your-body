// Pe demo.mrwebsites.ro site-ul stă în subfolderul /restart-your-body/, pe domeniul clientului stă la rădăcină.
// Linkurile interne trec prin u(), ca să primească prefixul corect în ambele cazuri.
const baza = import.meta.env.BASE_URL.replace(/\/$/, '');

export function u(cale: string): string {
  return cale.startsWith('/') ? `${baza}${cale}` : cale;
}
