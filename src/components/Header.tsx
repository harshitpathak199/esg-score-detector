import React, { useState } from 'react';
import { Menu, X, Leaf } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-border z-50">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">GreenChain</h1>
              <p className="text-sm text-muted-foreground">ESG Tracker</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-foreground hover:text-primary transition-colors">
              About ESG
            </button>
            <button onClick={() => scrollToSection('calculator')} className="text-foreground hover:text-primary transition-colors">
              ESG Score
            </button>
            <button onClick={() => scrollToSection('features')} className="text-foreground hover:text-primary transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors">
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('calculator')} 
              className="btn-hero-primary text-sm px-6 py-2"
            >
              Get ESG Score
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b border-border">
            <div className="container mx-auto px-6 py-4 space-y-4">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left text-foreground hover:text-primary transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left text-foreground hover:text-primary transition-colors">
                About ESG
              </button>
              <button onClick={() => scrollToSection('calculator')} className="block w-full text-left text-foreground hover:text-primary transition-colors">
                ESG Score
              </button>
              <button onClick={() => scrollToSection('features')} className="block w-full text-left text-foreground hover:text-primary transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-foreground hover:text-primary transition-colors">
                Contact
              </button>
              <button 
                onClick={() => scrollToSection('calculator')} 
                className="btn-hero-primary text-sm px-6 py-2 w-full mt-4"
              >
                Get ESG Score
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;