const paths={
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 upload:'M12 16V3 M7 8l5-5 5 5 M4 16v5h16v-5',
 ratios:'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
 compare:'M4 7h15l-4-4 M19 7l-4 4 M20 17H5l4-4 M5 17l4 4',
 spark:'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z',
 report:'M6 2h9l5 5v15H6z M14 2v6h6 M9 12h8 M9 16h8',
 building:'M3 21h18 M5 21V5l9-3v19 M14 8h5v13 M8 8h3 M8 12h3 M8 16h3',
 down:'M6 9l6 6 6-6', calendar:'M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18',
 trend:'M3 17l6-6 4 4 8-10 M15 5h6v6',
 profit:'M12 2v20 M17 6H9a4 4 0 0 0 0 8h6a3 3 0 0 1 0 6H6',
 pie:'M12 3v9h9 M9 3a9 9 0 1 0 12 12 M15 3a9 9 0 0 1 6 6h-6z',
 layers:'M12 3l10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',
 arrow:'M5 12h14 M13 6l6 6-6 6', download:'M12 3v13 M7 11l5 5 5-5 M4 18v3h16v-3',
 info:'M12 11v6 M12 7h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0'
}; export const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.info}"/></svg>`;
