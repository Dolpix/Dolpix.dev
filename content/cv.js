export const cv = {
  name: 'Kieran',
  handle: 'Velez',
  titles: ['Game Programmer', 'Game Designer'],
  contact: [
    { label: 'Reading, UK · Right to work in UK + US', href: '' },
    { label: 'kieranavelez@gmail.com', href: 'mailto:kieranavelez@gmail.com' },
    { label: 'dolpix.dev', href: 'https://dolpix.dev' },
    { label: 'github.com/Dolpix', href: 'https://github.com/Dolpix' },
    { label: 'linkedin.com/in/dolpix', href: 'https://linkedin.com/in/dolpix' },
  ],
  profile: 'Self-taught game programmer with three years at Code Wizards. I was the original programmer on HexWar’s military training wargames, used by the US Marine Corps, and architected the engine they run on, from networked multiplayer to a data-driven content pipeline. I’ve also brought Supabase’s C# libraries to Unity. Outside work I’m programming and designing my own survival game in Bevy and Rust.',
  experience: [
    {
      role: 'Game Programmer',
      org: 'Code Wizards',
      place: 'Reading, England',
      dates: 'Aug 2023 – Present',
      points: [
        'Bringing Supabase’s C# libraries to Unity: integrating and testing the codebase and new vendor services so Unity developers can use Supabase directly',
        'Original programmer on HexWar’s Littoral Commander and Division Commander, Unity wargames used by the US Marine Corps for military training',
        'Architected the core systems of the in-house hex wargame engine shared across the games',
        'Built a custom networking and multiplayer solution in Unity, meeting the security requirements of handling US military data',
        'Designed and built the card game system at the heart of Littoral Commander',
        'Made the content pipeline modular and data-driven, so designers could add units and tune values, and ship content packs for different forces such as the US Marine Corps and Royal Marines',
        'Worked closely with designers to refine mechanics and move ideas into the game',
        'Grew with the team from two programmers to eight and back, keeping the games updated over three years while new products were built',
        'Represented the games at military wargaming conventions: ran championships, gave talks and demoed to officers',
      ],
    },
  ],
  earlier: [
    { role: 'Sushi Chef', org: 'YO! Sushi', dates: '2022' },
    { role: 'Sales + Warehouse Assistant', org: 'Currys', dates: '2021' },
  ],
  projects: [
    {
      name: 'Trail Warden',
      meta: 'Bevy / Rust · Solo · In development',
      text: 'Multiplayer colony survival game in a large voxel world, with custom water physics, a sky and weather system, and a low poly pixel texture art style.',
    },
    {
      name: 'Echo Terminal',
      meta: 'Unity 6 / C# · Open source',
      text: 'Drop-in in-game developer console for Unity. Add one attribute to make any method a command, with tab autocomplete, live syntax highlighting and full docs.',
      href: 'https://github.com/Dolpix/EchoTerminal-Unity',
    },
  ],
  community: [
    { name: 'Null Jam', text: 'Founded in March 2023. A game jam team that grew into a Discord community of nearly 100 programmers, artists, modellers and designers, now run by another early member.' },
  ],
  jams: [
    { name: 'RotHeart', event: 'Spooktober VN Jam 2026', role: 'Programmer, rhythm minigame', note: 'Honourable mention' },
    { name: 'Tides of Time', event: 'Metroidvania Month 21', role: 'Animation and character controller' },
    { name: 'Get the HELL Out of My Office', event: 'RPG Mania V', role: 'Programmer' },
  ],
  skills: [
    { group: 'Languages', items: ['C#', 'Rust', 'C++'] },
    { group: 'Engines', items: ['Unity', 'Bevy'] },
    { group: 'Backend + cloud', items: ['AWS', 'Supabase'] },
    { group: 'Focus', items: ['Gameplay programming', 'Game design', 'Systems architecture', 'Networking + multiplayer', 'Data-driven content pipelines'] },
    { group: 'Exploring', items: ['Vulkan', 'OpenGL', 'Engine + graphics programming'] },
  ],
  certifications: [
    { title: 'AWS Certified Developer – Associate', dates: 'Dec 2026' },
  ],
  education: [
    { title: 'Mastered, games industry placement programme', dates: '2022', place: 'UK government funded' },
    { title: 'A-levels: Maths, Computer Science', dates: '2021', place: 'Abbeygate Sixth Form' },
  ],
};
