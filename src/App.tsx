/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Language } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuGrid from './components/MenuGrid';
import SocialProof from './components/SocialProof';
import LateNightTimer from './components/LateNightTimer';
import Footer from './components/Footer';
import StickyFooter from './components/StickyFooter';

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  // Schema.org Markup
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Burger King - Mass Avenue",
    "image": "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
    "@id": "",
    "url": window.location.href,
    "telephone": "+9647511100555",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Mass Avenue, Erbil",
      "addressLocality": "Erbil",
      "addressRegion": "Kurdistan",
      "addressCountry": "IQ"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 36.1911,
      "longitude": 44.0091
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Sunday"],
        "opens": "10:00",
        "closes": "01:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Friday", "Saturday"],
        "opens": "10:00",
        "closes": "02:00"
      }
    ],
    "priceRange": "$$",
    "servesCuisine": "Fast Food, Burger",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.6",
      "reviewCount": "417"
    }
  };

  useEffect(() => {
    // Set document direction based on language
    const isRtl = lang === 'ku' || lang === 'ar';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#F5EBDC] font-sans selection:bg-[#D62300] selection:text-white">
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
      
      <Navbar lang={lang} setLang={setLang} />
      
      <main>
        <Hero lang={lang} />
        <LateNightTimer lang={lang} />
        <MenuGrid lang={lang} />
        <SocialProof lang={lang} />
      </main>

      <Footer lang={lang} />
      <StickyFooter lang={lang} />
    </div>
  );
}
