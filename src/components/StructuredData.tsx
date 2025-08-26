import React from 'react';

const StructuredData = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "GreenChain ESG Tracker",
    "description": "Blockchain-powered ESG reporting platform that enables transparent Environmental, Social, and Governance tracking for companies and investors.",
    "url": "https://greenchainesg.com",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Blockchain-verified ESG data storage",
      "Real-time ESG score calculation", 
      "Investor transparency tools",
      "Regulatory compliance tracking",
      "Automated ESG reporting",
      "Industry benchmarking"
    ],
    "provider": {
      "@type": "Organization",
      "name": "GreenChain ESG Tracker",
      "url": "https://greenchainesg.com",
      "sameAs": [
        "https://twitter.com/greenchainesg",
        "https://linkedin.com/company/greenchainesg"
      ]
    },
    "audience": {
      "@type": "Audience",
      "audienceType": ["Companies", "Investors", "Sustainability Managers", "ESG Consultants"]
    },
    "keywords": "ESG, blockchain, sustainability, environmental reporting, social governance, transparency, greenwashing, ESG score, carbon tracking"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default StructuredData;