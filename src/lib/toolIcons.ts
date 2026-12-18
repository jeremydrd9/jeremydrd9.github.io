import type { ToolKey } from '../i18n/toolnav';
/* Une petite illustration et une teinte par outil, partagées par le menu, la page Outils et le haut de chaque outil.
   La teinte de fond est dans site.css (.tic-<outil>). */
const svg = (d: string) => `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">${d}</svg>`;
const ART: Record<ToolKey, string> = {
  // Peau en coupe, un pore bouché
  comedogenic: svg('<path d="M4 17h9c3 0 3 4 3 8a4 4 0 0 0 8 0c0-4 0-8 3-8h9v15a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#FFB27A"/><path d="M4 17h9c1.6 0 2.4 1.1 2.7 2.8V22H4zM36 17h-9c-1.6 0-2.4 1.1-2.7 2.8V22H36z" fill="#FF8A3D"/><circle cx="20" cy="18.5" r="4.6" fill="#7A3A12"/><path d="M20 4.500c2 2.600 3 4 3 5.400a3 3 0 0 1-6 0c0-1.400 1-2.800 3-5.400z" fill="#FFC23D"/>'),
  // Levure qui bourgeonne sous une loupe
  fungal: svg('<circle cx="17.500" cy="17.500" r="12.500" fill="#BFE6CF"/><circle cx="17.500" cy="17.500" r="12.500" stroke="#1F7A4C" stroke-width="3"/><path d="M27 27l8 8" stroke="#1F7A4C" stroke-width="4.500" stroke-linecap="round"/><ellipse cx="15.500" cy="18.500" rx="5" ry="6" fill="#2F9E63"/><circle cx="21.500" cy="12.800" r="3.400" fill="#2F9E63"/><circle cx="14" cy="16.500" r="1.500" fill="#E4F6EB"/>'),
  // Trois flacons en ordre, du jour à la nuit
  routine: svg('<rect x="3.500" y="18" width="9.500" height="17" rx="3" fill="#8FB8F5"/><rect x="5.750" y="13" width="5" height="6" rx="1.500" fill="#2F62B8"/><rect x="15.250" y="14" width="9.500" height="21" rx="3" fill="#5C92E6"/><rect x="17.500" y="9" width="5" height="6" rx="1.500" fill="#2F62B8"/><rect x="27" y="20" width="9.500" height="15" rx="3" fill="#8FB8F5"/><rect x="27" y="17" width="9.500" height="5" rx="1.800" fill="#2F62B8"/><circle cx="7.500" cy="6.500" r="3.500" fill="#FFC23D"/><path d="M35.500 9.200A4.600 4.600 0 1 1 31 3.500a3.800 3.800 0 0 0 4.500 5.700z" fill="#2F62B8"/>'),
  // Deux gouttes qui se mélangent
  mix: svg('<path d="M15 5c5.500 7 9 11.700 9 17a9.500 9.500 0 0 1-19 0C5 16.700 9.500 12 15 5z" fill="#B79BF0"/><path d="M26 12c4.800 6 8.500 10.300 8.500 15a8.500 8.500 0 0 1-17 0c0-4.700 3.700-9 8.500-15z" fill="#FF9248"/><path d="M23.600 15.200c.3 2.300.4 4.500.4 6.800a9.500 9.500 0 0 1-6.200 8.900 8.600 8.600 0 0 1-.3-3.900c0-4 2.800-7.700 6.100-11.800z" fill="#7A3FA8"/>'),
};
export const toolIcon = (k: ToolKey) => `<span class="tic tic-${k}">${ART[k]}</span>`;
