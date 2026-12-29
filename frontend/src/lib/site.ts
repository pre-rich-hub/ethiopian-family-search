export const site = {
  name: 'Ethiopian Family Search',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ethiopianfamilysearch.com',
  email: 'info@ethiopianfamilysearch.com',
  emailAlt: 'ethiopianorigins@gmail.com',
  phone: '+251 913 481317',
  phoneHref: 'tel:+251913481317',
  whatsapp: 'https://wa.me/251913481317',
  facebook: 'https://www.facebook.com/ethiopianfamilysearch/',
  instagram: 'https://www.instagram.com/ethiopianfamilysearch/',
};

/** Sections in menu order. Their names are in messages/<language>.json; their pages come from content/. */
export const sectionKeys = ['about', 'services', 'how-it-works', 'for-families', 'our-standards', 'partnerships'] as const;
export type SectionKey = (typeof sectionKeys)[number];

/*
 * Published testimonials are in messages/<language>.json. These three were excerpts on the previous website and
 * need the full text from the client before they are added there.
 */
export const testimonialDrafts = [
  { quote: 'Hello, we’re a French family who adopted two daughters in Ethiopia…', name: 'Céline', country: 'France' },
  { quote: 'Our family lives in the United States and our daughter — adopted from Ethiopia as a baby — is now seven…', name: 'Rachel D.', country: 'USA' },
  { quote: 'When we received the report we still had some concerns…', name: 'Jose Luis and Maria', country: 'Spain' },
];

/** First letter for a testimonial's round badge, skipping "An", "Une", "Eine"… */
export const initial = (name: string) => name.replace(/^(An?|Une?|Eine?|Una?) /, '').charAt(0).toUpperCase();
