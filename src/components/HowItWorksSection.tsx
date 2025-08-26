import React from 'react';
import { Upload, Shield, BarChart3, Share2 } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Upload,
      title: 'Enter Data',
      description: 'Input your company\'s ESG metrics through our secure, user-friendly dashboard.',
      details: ['Carbon emissions data', 'Energy consumption', 'Employee satisfaction', 'Governance policies']
    },
    {
      icon: Shield,
      title: 'Blockchain Verification',
      description: 'Your data is cryptographically secured and stored on the blockchain for immutable transparency.',
      details: ['Tamper-proof storage', 'Cryptographic hashing', 'Distributed ledger', 'Smart contract validation']
    },
    {
      icon: BarChart3,
      title: 'ESG Score Generation',
      description: 'Our AI-powered algorithms calculate your comprehensive ESG score based on industry standards.',
      details: ['Real-time calculations', 'Industry benchmarking', 'Weighted scoring', 'Trend analysis']
    },
    {
      icon: Share2,
      title: 'Public Reports',
      description: 'Generate and share verified ESG reports with stakeholders, investors, and regulatory bodies.',
      details: ['Investor dashboards', 'Regulatory compliance', 'Public transparency', 'Custom reports']
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our blockchain-powered platform makes ESG reporting transparent, secure, and trustworthy. 
            Follow these simple steps to transform your sustainability reporting.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                {/* Connection line for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-8 h-0.5 bg-gradient-to-r from-primary to-primary/20 transform translate-x-4"></div>
                )}
                
                <div className="card-feature text-center h-full">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-2xl flex items-center justify-center mb-4">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-4">{step.title}</h3>
                  <p className="text-muted-foreground mb-6">{step.description}</p>
                  
                  <div className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Process Flow Visualization */}
          <div className="mt-20 p-8 bg-gradient-card rounded-3xl">
            <h3 className="text-2xl font-bold text-center text-foreground mb-8">End-to-End Process</h3>
            <div className="flex items-center justify-center space-x-4 overflow-x-auto">
              <div className="flex items-center space-x-4 min-w-max">
                <div className="px-4 py-2 bg-primary text-white rounded-lg font-semibold whitespace-nowrap">
                  Raw ESG Data
                </div>
                <div className="text-primary">→</div>
                <div className="px-4 py-2 bg-accent text-white rounded-lg font-semibold whitespace-nowrap">
                  Blockchain Storage
                </div>
                <div className="text-primary">→</div>
                <div className="px-4 py-2 bg-success text-white rounded-lg font-semibold whitespace-nowrap">
                  Score Calculation
                </div>
                <div className="text-primary">→</div>
                <div className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-semibold whitespace-nowrap">
                  Verified Reports
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;