export const TYPES = ['Thoughts', 'Breakdowns', 'Projects'];

export const tagsOf = posts => [...new Set([...TYPES, ...posts.map(p => p.tag).filter(Boolean)])];

export const tone = () => 'tone-blue';
