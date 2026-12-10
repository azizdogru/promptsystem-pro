import React from 'react';

export function OrganizationSchema() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://promptsystem-pro.vercel.app/#organization',
    name: 'PromptSystem Pro',
    url: 'https://promptsystem-pro.vercel.app',
    founder: {
      '@type': 'Person',
      name: 'Aziz Dogru',
      jobTitle: 'Founder & AI Workflow Systems Architect',
      sameAs: ['https://www.linkedin.com/in/azizdogru/'],
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'support@legaldeliveryportal.com',
      url: 'https://promptsystem-pro.vercel.app/contact',
      availableLanguage: 'English',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
    />
  );
}
