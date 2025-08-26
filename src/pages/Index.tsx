import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutESGSection from '@/components/AboutESGSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import ESGCalculator from '@/components/ESGCalculator';
import FeaturesSection from '@/components/FeaturesSection';
import DemoDashboard from '@/components/DemoDashboard';
import WhyBlockchainSection from '@/components/WhyBlockchainSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';

const Index = () => {
  return (
    <>
      <StructuredData />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <AboutESGSection />
          <HowItWorksSection />
          <ESGCalculator />
          <FeaturesSection />
          <DemoDashboard />
          <WhyBlockchainSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
