import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = "Alen Saji Skariah - Software Developer",
  description = "Alen Saji Skariah is a computer science student and software developer in Kerala working on full-stack development, cybersecurity and ML-integrated systems.",
  keywords = "Alen Saji Skariah, software developer, full-stack, cybersecurity, Python, React, portfolio",
  author = "Alen Saji Skariah",
  url = "https://alen-saji-05.github.io/portv2",
  image = "https://alen-saji-05.github.io/portv2/profile.jpeg",
  type = "website",
  publishedAt = "2026-01-01",
  modifiedAt = "2026-12-11"
}) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Alen Saji Skariah",
    "jobTitle": "Software Developer",
    "description": description,
    "url": url,
    "image": image,
    "sameAs": ["https://github.com/Alen-Saji-05", "https://linkedin.com/in/alen-saji-skariah"],
        "knowsAbout": ["Full-Stack Development", "Python", "React", "Cybersecurity", "Active Directory"],
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN",
      "addressRegion": "Kerala"
    }
  };

  return (
    <Helmet>
      {/* Dynamic Meta Tags - These will override static ones when needed */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />

      {/* Dynamic Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_US" />

      {/* Dynamic Twitter Card Meta Tags */}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Preconnect to external domains for performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Additional SEO Meta Tags */}
      <meta name="application-name" content="Alen Saji Skariah Portfolio" />
      <meta name="apple-mobile-web-app-title" content="Alen Saji Skariah" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />

      {/* Mobile Meta Tags */}
      <meta name="format-detection" content="telephone=no" />
      <meta name="mobile-web-app-capable" content="yes" />

      {/* Security Meta Tags */}
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="DENY" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />

      {/* Performance Meta Tags */}
      <meta name="msapplication-navbutton-color" content="#000000" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    </Helmet>
  );
};

export default SEO;
