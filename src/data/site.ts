// Everything personal lives here. Leave a link empty ('') to hide it on the site.
export const site = {
  name: 'Abdul Muzammil',
  role: 'AI automation & internal tools',
  location: 'Hyderabad, India',
  url: 'https://portfolio.abdulmuzammil134.workers.dev',
  email: 'abdulmuzammil134@gmail.com',
  // A Cal.com or Calendly link for a 20-minute intro call. Until it's set, the button opens email.
  booking: '',
  // Cloudflare Web Analytics site token (dashboard → Web Analytics → Add a site). Cookie-free
  // visitor counts. Leave empty to load no analytics at all.
  analyticsToken: '',
  resume: '/Abdul-Muzammil-Resume.pdf',
  studio: 'MAHD Labs',
  description:
    'I build AI assistants, workflow automations and internal tools for small businesses and SaaS teams. Five years in B2B SaaS customer success before that.',
  links: {
    github: 'https://github.com/abdulmuzammil134',
    linkedin: '',
    fiverr: '',
    upwork: '',
  },
};

export const bookingHref =
  site.booking ||
  `mailto:${site.email}?subject=${encodeURIComponent('Intro call')}&body=${encodeURIComponent(
    "Hi Abdul,\n\nHere's what we do by hand today:\n\n\nA good time for a 20-minute call:\n",
  )}`;
