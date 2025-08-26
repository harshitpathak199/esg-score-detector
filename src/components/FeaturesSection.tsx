import React from 'react';
import { Shield, BarChart3, Users, TrendingUp, Lock, Zap, Award, Globe } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: 'Secure Blockchain Storage',
      description: 'All ESG data is cryptographically secured and stored on an immutable blockchain ledger for maximum transparency and trust.',
      benefits: ['Tamper-proof records', 'Cryptographic verification', 'Distributed storage', 'Audit trail']
    },
    {
      icon: BarChart3,
      title: 'Real-time ESG Scoring',
      description: 'Advanced algorithms calculate comprehensive ESG scores instantly, with real-time updates and industry benchmarking.',
      benefits: ['Instant calculations', 'Industry comparison', 'Trend analysis', 'Custom metrics']
    },
    {
      icon: Users,
      title: 'Company Dashboard',
      description: 'Intuitive dashboard with ESG trends, performance metrics, and actionable insights for continuous improvement.',
      benefits: ['Performance tracking', 'Visual analytics', 'Progress reports', 'Goal setting']
    },
    {
      icon: TrendingUp,
      title: 'Investor Transparency',
      description: 'Provide investors with verified, real-time access to your ESG performance data and sustainability initiatives.',
      benefits: ['Investor portals', 'Verified reports', 'Performance metrics', 'Compliance tracking']
    },
    {
      icon: Lock,
      title: 'Data Privacy & Security',
      description: 'Enterprise-grade security with granular access controls, ensuring sensitive data remains protected while maintaining transparency.',
      benefits: ['Role-based access', 'Data encryption', 'Privacy controls', 'GDPR compliant']
    },
    {
      icon: Zap,
      title: 'Automated Reporting',
      description: 'Generate comprehensive ESG reports automatically, meeting regulatory requirements and stakeholder expectations.',
      benefits: ['One-click reports', 'Regulatory compliance', 'Custom formats', 'Scheduled delivery']
    },
    {
      icon: Award,
      title: 'ESG Certification',
      description: 'Earn blockchain-verified ESG certifications and badges that can be shared publicly to demonstrate your commitment.',
      benefits: ['Verified badges', 'Public certificates', 'Trust indicators', 'Brand enhancement']
    },
    {
      icon: Globe,
      title: 'Global Standards Compliance',
      description: 'Aligned with international ESG frameworks including GRI, SASB, TCFD, and UN Global Compact standards.',
      benefits: ['International standards', 'Framework alignment', 'Regulatory compliance', 'Best practices']
    }
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Powerful Features for ESG Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Everything you need to measure, verify, and report your ESG performance with 
            blockchain-powered transparency and industry-leading security.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="card-feature group animate-fade-up" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>

              <div className="space-y-2">
                {feature.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0"></div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Feature Highlights */}
        <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center p-8 bg-gradient-card rounded-3xl animate-fade-up">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">99.9% Uptime</h3>
            <p className="text-muted-foreground">
              Enterprise-grade reliability ensures your ESG data is always accessible when you need it most.
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-card rounded-3xl animate-fade-up">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Real-time Updates</h3>
            <p className="text-muted-foreground">
              Get instant ESG score updates and alerts as your sustainability metrics improve over time.
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-card rounded-3xl animate-fade-up">
            <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8 text-success" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Global Compliance</h3>
            <p className="text-muted-foreground">
              Meet international ESG standards and regulatory requirements across all major markets.
            </p>
          </div>
        </div>

        {/* Integration Partners */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-8">Trusted by Industry Leaders</h3>
          <div className="flex items-center justify-center space-x-8 opacity-60">
            <div className="px-6 py-3 bg-muted/30 rounded-lg font-semibold text-muted-foreground">
              Fortune 500
            </div>
            <div className="px-6 py-3 bg-muted/30 rounded-lg font-semibold text-muted-foreground">
              Startups
            </div>
            <div className="px-6 py-3 bg-muted/30 rounded-lg font-semibold text-muted-foreground">
              NGOs
            </div>
            <div className="px-6 py-3 bg-muted/30 rounded-lg font-semibold text-muted-foreground">
              Government
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;