const FORMAT = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const SHORT = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' });

const at = iso => new Date(`${iso}T12:00:00`);

export const longDate = iso => (iso ? FORMAT.format(at(iso)) : 'Undated');

export const shortDate = iso => (iso ? SHORT.format(at(iso)) : '--');

export const yearOf = iso => (iso ? iso.slice(0, 4) : 'Undated');

export const readTime = body => `${Math.max(1, Math.round(body.split(/\s+/).length / 220))} min read`;
