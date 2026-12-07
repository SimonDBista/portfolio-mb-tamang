import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://manbahadurtamang.com.np';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Chef MB Tamang (Chef Man Bahadur Tamang) | Master Sushi & Executive Chef',
    template: '%s | Chef MB Tamang (Man Bahadur Tamang)',
  },
  description:
    'Official portfolio of Chef MB Tamang — Chef Man Bahadur Tamang (Chef M.B. Tamang), Master Sushi Chef, Executive Chef, Culinary Arts Instructor, Nepalese Food Advocate, and Pan Asian Cuisine Specialist with 22+ years of experience across Nepal, India, Thailand, Bangladesh, and China.',
  applicationName: 'Chef MB Tamang — Chef Man Bahadur Tamang Portfolio',
  keywords: [
    'Chef MB Tamang',
    'Chef M.B. Tamang',
    'Chef Man Bahadur Tamang',
    'Man Bahadur Tamang',
    'MB Tamang',
    'Master Chef MB Tamang',
    'Master Chef Man Bahadur Tamang',
    'Master Sushi Chef Nepal',
    'Executive Chef Kathmandu',
    'Culinary Arts Instructor Nepal',
    'Pan Asian Cuisine Specialist',
    'Nepalese Food Advocate',
    'नेपाली खाद्य अभियन्ता',
    'Master Chef Award 2026 Nepal',
    'Chef Association of Nepal Master Chef',
    'MSV Global Hospitality Kitchen Director',
    'Sushi and Sashimi Chef Nepal',
    'Yin Yang Chinese Cuisine Chef',
    'Thai Cuisine Specialist Chef',
    'Dim Sum Specialist Nepal',
    'Seafood Specialist Chef',
  ],
  authors: [{ name: 'Chef M.B. Tamang', url: siteUrl }],
  creator: 'Chef M.B. Tamang',
  publisher: 'Chef M.B. Tamang',
  alternates: {
    canonical: siteUrl,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Chef MB Tamang (Chef Man Bahadur Tamang) | Master Sushi & Executive Chef',
    description:
      'Official portfolio of Chef MB Tamang (Chef Man Bahadur Tamang) — Master Sushi Chef, Executive Chef, Culinary Arts Instructor, and Nepalese Food Advocate with 22+ years of international culinary mastery.',
    url: siteUrl,
    siteName: 'Chef MB Tamang — Chef Man Bahadur Tamang',
    images: [
      {
        url: '/images/chef/mb-tamang.jpg',
        width: 1200,
        height: 1500,
        alt: 'Chef MB Tamang (Chef Man Bahadur Tamang) - Master Sushi Chef & Executive Chef Portrait',
      },
      {
        url: '/images/hero/hero-1.jpg',
        width: 1920,
        height: 1080,
        alt: 'Chef MB Tamang Master Omakase Sushi & Culinary Artistry',
      },
    ],
    locale: 'en_US',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chef MB Tamang (Chef Man Bahadur Tamang) | Master Sushi & Executive Chef',
    description:
      'Official portfolio of Chef MB Tamang (Chef Man Bahadur Tamang). Over 22 years of Pan Asian mastery, Japanese sushi artistry, culinary education, and Nepalese food advocacy.',
    images: ['/images/chef/mb-tamang.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'NP-BA',
    'geo.placename': 'Kathmandu, Bagmati Province, Nepal',
    'geo.position': '27.7172;85.3240',
    'ICBM': '27.7172, 85.3240',
    'subject': 'Master Chef Portfolio of M.B. Tamang (Man Bahadur Tamang)',
    'coverage': 'Worldwide',
    'distribution': 'Global',
    'rating': 'General',
  },
};

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredDataGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Man Bahadur Tamang',
        alternateName: [
          'Chef MB Tamang',
          'Chef M.B. Tamang',
          'Chef Man Bahadur Tamang',
          'MB Tamang',
          'M.B. Tamang',
          'Master Chef MB Tamang',
          'Master Chef Man Bahadur Tamang',
          'Master Sushi Chef M.B. Tamang',
        ],
        jobTitle: 'Master Sushi Chef, Executive Chef & Culinary Arts Instructor',
        description:
          'Chef M.B. Tamang (Man Bahadur Tamang) is a Master Sushi Chef, Executive Chef, Culinary Arts Instructor, Pan Asian Cuisine Specialist, and Nepalese Food Advocate with over 22 years of international culinary experience across Nepal, India, Thailand, Bangladesh, and China.',
        image: `${siteUrl}/images/chef/mb-tamang.jpg`,
        url: siteUrl,
        sameAs: [
          'https://manbahadurtamang.com.np',
          'https://github.com/SimonDBista/portfolio-mb-tamang',
        ],
        nationality: {
          '@type': 'Country',
          name: 'Nepal',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kathmandu',
          addressRegion: 'Bagmati Province',
          addressCountry: 'NP',
        },
        homeLocation: {
          '@type': 'Place',
          name: 'Kathmandu, Nepal',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 27.7172,
            longitude: 85.324,
          },
        },
        email: 'Cheftamang44@gmail.com',
        telephone: '+9779816941044',
        knowsLanguage: [
          { '@type': 'Language', name: 'Tamang' },
          { '@type': 'Language', name: 'Nepali' },
          { '@type': 'Language', name: 'English' },
          { '@type': 'Language', name: 'Hindi' },
        ],
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: 'Penguin School of Hotel Management (P.S.H.M), Bharat University',
        },
        knowsAbout: [
          'Japanese Cuisine – Sushi & Sashimi',
          'Pan Asian Cuisine',
          'Thai Cuisine',
          'Chinese & Yin Yang Cuisine',
          'Dim Sum',
          'Indian Cuisine & Tandoor',
          'Continental & Italian Cuisine',
          'Bakery & Pastry',
          'Nepalese Culinary Heritage & Food Advocacy',
          'Food Safety, HACCP & Quality Control',
          'Kitchen Operations & Menu Cost Management',
          'Culinary Arts Instruction',
        ],
        award: [
          'Master Chef Award 2026 (Chef Association of Nepal)',
          'Star Chef Award 2024',
          'International Chef Icon Award 2023',
          'Thai Food Festival Award 2018 (Kunming Xinghua International Resort & Hotel, China)',
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'CTEVT Level 2 Certificate',
            recognizedBy: {
              '@type': 'Organization',
              name: 'Council for Technical Education and Vocational Training (CTEVT)',
            },
            validIn: '2020',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: '3-Year Diploma in Hotel Management',
            recognizedBy: {
              '@type': 'Organization',
              name: 'Penguin School of Hotel Management (P.S.H.M), Bharat University',
            },
          },
        ],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: 'Chef MB Tamang (Chef Man Bahadur Tamang) | Master Sushi & Executive Chef Portfolio',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          name: 'Chef MB Tamang',
          alternateName: ['Chef Man Bahadur Tamang', 'Chef M.B. Tamang', 'Man Bahadur Tamang'],
          url: siteUrl,
        },
        about: { '@id': `${siteUrl}/#person` },
        mainEntity: { '@id': `${siteUrl}/#person` },
        description:
          'Official portfolio of Chef MB Tamang (Chef Man Bahadur Tamang) showcasing 22+ years of culinary mastery, Japanese sushi, Pan Asian cuisine, Nepalese food advocacy, awards, and teaching leadership.',
        inLanguage: 'en',
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Chef MB Tamang',
        alternateName: ['Chef Man Bahadur Tamang', 'Chef M.B. Tamang', 'Man Bahadur Tamang'],
        publisher: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who is Chef MB Tamang (Chef Man Bahadur Tamang)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Chef MB Tamang, also known as Chef Man Bahadur Tamang (Chef M.B. Tamang), is a Master Sushi Chef, Executive Chef, Culinary Arts Instructor, Pan Asian Cuisine Specialist, and Nepalese Food Advocate from Nepal with over 22 years of international culinary experience across Nepal, India, Thailand, Bangladesh, and China.',
            },
          },
          {
            '@type': 'Question',
            name: 'What awards has Chef M.B. Tamang received?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Chef M.B. Tamang has received the Master Chef Award 2026 from the Chef Association of Nepal, the Star Chef Award 2024, the International Chef Icon Award 2023, and the Thai Food Festival Award 2018 at Kunming Xinghua International Resort & Hotel in China.',
            },
          },
          {
            '@type': 'Question',
            name: 'What cuisines does Chef M.B. Tamang specialize in?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'He specializes in Japanese Sushi & Sashimi, Pan Asian Cuisine, Thai Cuisine, Chinese & Yin Yang Cuisine, Dim Sum, signature seafood dishes, Indian Tandoor, Continental & Italian cuisine, Bakery & Pastry, and authentic Nepalese heritage cuisine.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where does Chef M.B. Tamang currently teach and lead?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Since July 2025, Chef M.B. Tamang serves as Kitchen Director and Senior Culinary Instructor at MSV Global Hospitality and Hotel Training Center in Kathmandu, Nepal, following his tenure as Culinary Instructor at Radisson Consultancy Hotel Training Center.',
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="geo.region" content="NP-BA" />
        <meta name="geo.placename" content="Kathmandu, Bagmati Province, Nepal" />
        <meta name="geo.position" content="27.7172;85.3240" />
        <meta name="ICBM" content="27.7172, 85.3240" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
      </head>
      <body className="min-h-screen bg-[#09090b] text-[#f4efe6] antialiased selection:bg-[#c9a96e] selection:text-[#09090b]">
        {children}
      </body>
    </html>
  );
}
