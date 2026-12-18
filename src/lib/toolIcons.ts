import type { ToolKey } from '../i18n/toolnav';
/* Une petite illustration et une teinte par outil, partagées par le menu, la page Outils et le haut de chaque outil.
   La teinte de fond est dans site.css (.tic-<outil>). */
const svg = (d: string) => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">${d}</svg>`;
const ETOILE = '<path transform="translate(34 6.5) scale(1)" d="M0-4.500c.5 3 1.500 4 4.500 4.500-3 .5-4 1.500-4.500 4.500-.5-3-1.500-4-4.500-4.500 3-.5 4-1.500 4.500-4.500z" fill="#FFC23D"/>';
const ART: Record<ToolKey, string> = {
  // Peau en coupe, un pore bouché
  comedogenic: svg('<path d="M2 16h11.500v6.500a6.500 6.500 0 0 0 13 0V16H38v15a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5z" fill="#FFB585"/><path d="M2 29h36v2a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5z" fill="#FF8A3D"/><circle cx="20" cy="20.500" r="5" fill="#7A3A12"/><path d="M20 2.500c2.700 3.300 4 5.300 4 7.200a4 4 0 0 1-8 0c0-1.900 1.300-3.900 4-7.200z" fill="#FF8A3D"/>' + ETOILE),
  // Un grand et un petit champignon
  fungal: svg('<path d="M13 19h9l1.500 14a3 3 0 0 1-3 3.500h-6a3 3 0 0 1-3-3.500z" fill="#CDEBDA"/><path d="M2 19.500C2 11 8.500 5.500 17.500 5.500S33 11 33 19.500c0 1.700-1.300 2.500-3 2.500H5c-1.700 0-3-.8-3-2.500z" fill="#2F9E63"/><circle cx="12" cy="14" r="2.600" fill="#fff"/><circle cx="21.500" cy="11.500" r="2" fill="#fff"/><circle cx="25.500" cy="17" r="1.700" fill="#fff"/><path d="M29.500 29h4l.7 5.500a1.800 1.800 0 0 1-1.800 2h-1.800a1.800 1.800 0 0 1-1.800-2z" fill="#CDEBDA"/><path d="M24.500 29c0-3.600 3-6 7-6s7 2.400 7 6c0 1-.7 1.500-1.600 1.500H26.100c-.9 0-1.600-.5-1.600-1.500z" fill="#57BE87"/>' + ETOILE),
  // Un flacon pompe et un pot, du matin au soir
  routine: svg('<path d="M9 3.500h8a2 2 0 0 1 2 2V7h-4.500v5h-4V7H9a1.750 1.750 0 0 1 0-3.500z" fill="#2F62B8"/><rect x="4" y="11" width="17" height="25.500" rx="5" fill="#5C92E6"/><rect x="7.500" y="19" width="10" height="9" rx="2.500" fill="#fff" opacity=".85"/><rect x="23" y="19" width="15" height="6" rx="2.500" fill="#2F62B8"/><path d="M24 25h13v7.500a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4z" fill="#A9C8F7"/>' + ETOILE),
  // Deux gouttes qui se recouvrent
  mix: svg('<path d="M14.500 3.500C21 11.500 25 17 25 23.500a11 11 0 0 1-22 0C3 17 8 11.500 14.500 3.500z" fill="#A98BEB"/><path d="M27 14c5 6 9.500 10.300 9.500 15.500a8.500 8.500 0 0 1-17 0C19.500 24.300 22 20 27 14z" fill="#FF9248"/><path d="M24.200 17.700c.5 1.900.8 3.800.8 5.800 0 4-2.100 7.500-5.300 9.400a9 9 0 0 1-.2-2.900c.2-4.400 1.700-8 4.700-12.300z" fill="#6B3FA8"/>' + ETOILE),
};
export const toolIcon = (k: ToolKey) => `<span class="tic tic-${k}">${ART[k]}</span>`;
