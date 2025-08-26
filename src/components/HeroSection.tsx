import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import heroImage from '@/assets/hero-sustainability.jpg';

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-hero relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Sustainability and technology"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/10"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-up">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white to-primary-light bg-clip-text text-transparent">
                GreenChain
              </span>
              <br />
              <span className="text-4xl md:text-5xl font-semibold">ESG Tracker</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-white/90 mb-4 font-semibold">
              Transparent ESG Reporting with Blockchain
            </p>
            
            <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              Fight greenwashing with real, verifiable ESG data. Track your Environmental, Social, and Governance performance with blockchain-powered transparency.
            </p>
          </div>

          <div className="animate-scale-in flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => scrollToSection('calculator')}
              className="btn-hero-primary flex items-center space-x-2 text-lg"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <button 
              onClick={() => scrollToSection('demo')}
              className="btn-hero-secondary flex items-center space-x-2 text-lg"
            >
              <Play className="w-5 h-5" />
              <span>View Demo</span>
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-up">
            <div className="glass rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">99.9%</div>
              <div className="text-white/80">Data Transparency</div>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-white/80">Companies Tracked</div>
            </div>
            <div className="glass rounded-2xl p-6">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-white/80">Blockchain Verified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;