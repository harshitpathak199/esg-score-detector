import React from 'react';
import { Shield, Eye, Lock, Zap, CheckCircle, AlertTriangle } from 'lucide-react';
import blockchainImage from '@/assets/blockchain-network.jpg';

const WhyBlockchainSection = () => {
  const blockchainBenefits = [
    {
      icon: Shield,
      title: 'Immutable Records',
      description: 'Once ESG data is recorded on the blockchain, it cannot be altered or deleted, ensuring permanent transparency.',
      color: 'text-primary'
    },
    {
      icon: Eye,
      title: 'Full Transparency',
      description: 'All stakeholders can independently verify ESG claims and data without relying on third-party audits.',
      color: 'text-accent'
    },
    {
      icon: Lock,
      title: 'Cryptographic Security',
      description: 'Advanced encryption protects data integrity while maintaining accessibility for authorized parties.',
      color: 'text-success'
    },
    {
      icon: Zap,
      title: 'Real-time Verification',
      description: 'Instant verification of ESG claims eliminates waiting periods and reduces audit costs significantly.',
      color: 'text-warning'
    }
  ];

  const traditionalVsBlockchain = [
    {
      aspect: 'Data Integrity',
      traditional: { status: 'Limited', icon: AlertTriangle, color: 'text-warning' },
      blockchain: { status: 'Guaranteed', icon: CheckCircle, color: 'text-success' }
    },
    {
      aspect: 'Verification Time',
      traditional: { status: 'Weeks/Months', icon: AlertTriangle, color: 'text-warning' },
      blockchain: { status: 'Instant', icon: CheckCircle, color: 'text-success' }
    },
    {
      aspect: 'Audit Costs',
      traditional: { status: 'High', icon: AlertTriangle, color: 'text-destructive' },
      blockchain: { status: 'Minimal', icon: CheckCircle, color: 'text-success' }
    },
    {
      aspect: 'Trust Required',
      traditional: { status: 'High', icon: AlertTriangle, color: 'text-warning' },
      blockchain: { status: 'Trustless', icon: CheckCircle, color: 'text-success' }
    },
    {
      aspect: 'Data Tampering Risk',
      traditional: { status: 'Possible', icon: AlertTriangle, color: 'text-destructive' },
      blockchain: { status: 'Impossible', icon: CheckCircle, color: 'text-success' }
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Blockchain for ESG?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Blockchain technology eliminates greenwashing by creating an immutable, transparent, 
            and verifiable record of your ESG performance that stakeholders can trust.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Hero Visual */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-fade-up">
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Trust Through Technology
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Traditional ESG reporting relies on trust and third-party verification. Blockchain 
                eliminates the need for trust by creating mathematically verifiable proof of your 
                sustainability claims. Every data point is cryptographically secured and publicly verifiable.
              </p>
              
              <div className="space-y-6">
                {blockchainBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0`}>
                      <benefit.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h4>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-scale-in">
              <div className="relative">
                <img 
                  src={blockchainImage} 
                  alt="Blockchain network visualization"
                  className="w-full h-96 object-cover rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-3xl"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                    <div className="text-sm font-semibold text-foreground mb-2">Blockchain Network Status</div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                        <span className="text-xs text-success font-semibold">Active</span>
                      </div>
                      <div className="text-xs text-muted-foreground">1,247 verified transactions</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Traditional vs Blockchain Comparison */}
          <div className="bg-gradient-card rounded-3xl p-8 mb-12 animate-fade-up">
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              Traditional ESG Reporting vs Blockchain-Based Reporting
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-6 text-muted-foreground font-semibold">Aspect</th>
                    <th className="text-center py-4 px-6 text-muted-foreground font-semibold">Traditional Reporting</th>
                    <th className="text-center py-4 px-6 text-muted-foreground font-semibold">Blockchain Reporting</th>
                  </tr>
                </thead>
                <tbody>
                  {traditionalVsBlockchain.map((row, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-4 px-6 font-semibold text-foreground">{row.aspect}</td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <row.traditional.icon className={`w-4 h-4 ${row.traditional.color}`} />
                          <span className={`font-semibold ${row.traditional.color}`}>
                            {row.traditional.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <row.blockchain.icon className={`w-4 h-4 ${row.blockchain.color}`} />
                          <span className={`font-semibold ${row.blockchain.color}`}>
                            {row.blockchain.status}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* How Blockchain Prevents Greenwashing */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-feature animate-fade-up">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-destructive/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-destructive" />
                </div>
                <h4 className="text-xl font-bold text-foreground">The Greenwashing Problem</h4>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                  <span>Companies exaggerate environmental benefits</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                  <span>Selective data reporting and cherry-picking</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                  <span>Lack of independent verification</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                  <span>Delayed and infrequent reporting</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                  <span>Investors lose trust in ESG claims</span>
                </li>
              </ul>
            </div>

            <div className="card-feature animate-fade-up">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-success" />
                </div>
                <h4 className="text-xl font-bold text-foreground">The Blockchain Solution</h4>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
                  <span>Immutable data prevents manipulation</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
                  <span>Complete transparency for all stakeholders</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
                  <span>Cryptographic proof of authenticity</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
                  <span>Real-time data updates and verification</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
                  <span>Builds genuine trust with stakeholders</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center bg-gradient-primary rounded-3xl p-12 animate-fade-up">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Build Trust Through Transparency?
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Join the companies leading the ESG transparency revolution with blockchain-verified reporting.
            </p>
            <button 
              onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-white/90 transition-colors inline-flex items-center space-x-2"
            >
              <span>Start Your ESG Journey</span>
              <Shield className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyBlockchainSection;