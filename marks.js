// Compact typographic company identifiers for the demonstration interface.
const marks={
 britannia:'<ellipse cx="24" cy="16" rx="21" ry="10" fill="#c92338"/><text x="24" y="19" text-anchor="middle" fill="white" font-size="8.2" font-weight="700" font-style="italic">Britannia</text>',
 itc:'<text x="24" y="23" text-anchor="middle" fill="#205d98" font-family="Georgia,serif" font-size="22" font-weight="700">ITC</text>',
 hul:'<text x="24" y="25" text-anchor="middle" fill="#2458a9" font-family="Georgia,serif" font-size="30" font-weight="700">U</text><path d="M15 13l5 2m8 0 5-3M18 19l5 2m5-3 4-2" stroke="#91b5e0" stroke-width="1.5"/>',
 nestle:'<text x="24" y="20" text-anchor="middle" fill="#455c50" font-family="Georgia,serif" font-size="13" font-weight="700">Nestlé</text><path d="M13 24h22" stroke="#718a79" stroke-width="1.5"/>'
};
export const companyMark=c=>`<span class="company-mark" style="--mark:${c.color}" aria-hidden="true"><svg viewBox="0 0 48 32" width="100%" height="100%">${marks[c.id]||''}</svg></span>`;
