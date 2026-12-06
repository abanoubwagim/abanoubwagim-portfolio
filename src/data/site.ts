const name = 'Abanoub Wagim';
const role = 'Junior Java Backend Developer';
const email = 'abanoubwagim@gmail.com';
const canonicalUrl = 'https://abanoubwagim.vercel.app/';

export const site = {
  name,
  role,
  pageTitle: `${name} | ${role} (Spring Boot)`,
  socialTitle: `${name} – ${role}`,
  heroHeadline: `${role} building reliable Spring Boot APIs.`,
  description:
    'Junior Java backend developer in Giza, Egypt. Spring Boot, REST APIs and microservices. Open to Egypt-based and remote roles.',
  siteName: `${name} Portfolio`,
  location: {
    city: 'Giza',
    country: 'Egypt',
    countryCode: 'EG',
  },
  locationAvailability: 'Giza, Egypt · Open to Egypt-based and remote roles',
  email,
  urls: {
    canonical: canonicalUrl,
    avatar: '/images/avatar.webp',
    openGraphImage: '/images/og-image.jpg',
    cv: '/cv/Abanoub_Wagim.pdf',
    email: `mailto:${email}`,
    github: 'https://github.com/abanoubwagim',
    linkedin: 'https://www.linkedin.com/in/abanoubwagim',
  },
} as const;

const absoluteUrl = (path: string) => `${site.urls.canonical.replace(/\/$/, '')}${path}`;

export const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.location.city,
    addressCountry: site.location.countryCode,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Higher Institute for Specific Studies',
  },
  url: site.urls.canonical,
  image: absoluteUrl(site.urls.avatar),
  sameAs: [site.urls.github, site.urls.linkedin],
  knowsAbout: [
    'Java',
    'Spring Boot',
    'REST APIs',
    'Docker',
    'RabbitMQ',
    'Redis',
    'PostgreSQL',
    'Backend Architecture',
    'Microservices',
  ],
};

export const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.siteName,
  url: site.urls.canonical,
};
