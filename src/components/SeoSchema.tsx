import React from 'react';

export function SeoSchema() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'PromptSystem Pro',
    description:
      'Production-grade multi-step Chain-of-Thought AI operating systems, Claude Project configurations, and role-specific workflows in Microsoft Word (.docx), Markdown (.md), JSON, and PDF.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Claude, ChatGPT, Microsoft Word, Markdown',
    url: 'https://promptsystem-pro.vercel.app',
    offers: {
      '@type': 'Offer',
      price: '19.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: 'https://promptsystem-pro.vercel.app/#pricing',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What AI models are these prompt systems designed for?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'All workflows are tested and formatted with XML directives and Markdown variants for Anthropic Claude 3.5 Sonnet, OpenAI GPT-4o, and Gemini Pro.',
        },
      },
      {
        '@type': 'Question',
        name: 'What formats are delivered after purchase?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Every single-role or bundle download delivers unlocked .docx Word manuals, .md playbooks, Claude/GPT .json configs, 2-page PDF cheat sheets, and a complete .zip archive.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
