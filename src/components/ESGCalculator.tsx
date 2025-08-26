import React, { useState } from 'react';
import { Calculator, Building2, Leaf, Users, Shield } from 'lucide-react';

interface ESGFormData {
  companyName: string;
  industry: string;
  revenue: string;
  energyUsage: string;
  carbonEmissions: string;
  wasteReduction: string;
  employeeSatisfaction: string;
  diversityScore: string;
  communityInvestment: string;
  boardDiversity: string;
  ethicalPolicies: string;
  transparency: string;
}

interface ESGScores {
  environmental: number;
  social: number;
  governance: number;
  overall: number;
}

const ESGCalculator = () => {
  const [formData, setFormData] = useState<ESGFormData>({
    companyName: '',
    industry: '',
    revenue: '',
    energyUsage: '',
    carbonEmissions: '',
    wasteReduction: '',
    employeeSatisfaction: '',
    diversityScore: '',
    communityInvestment: '',
    boardDiversity: '',
    ethicalPolicies: '',
    transparency: ''
  });

  const [scores, setScores] = useState<ESGScores | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleInputChange = (field: keyof ESGFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateESGScore = () => {
    setIsCalculating(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      // Simple ESG scoring algorithm (0-100 scale)
      const environmental = Math.round(
        (parseFloat(formData.energyUsage) * 0.4 + 
         parseFloat(formData.carbonEmissions) * 0.4 + 
         parseFloat(formData.wasteReduction) * 0.2) || 0
      );
      
      const social = Math.round(
        (parseFloat(formData.employeeSatisfaction) * 0.4 + 
         parseFloat(formData.diversityScore) * 0.3 + 
         parseFloat(formData.communityInvestment) * 0.3) || 0
      );
      
      const governance = Math.round(
        (parseFloat(formData.boardDiversity) * 0.33 + 
         parseFloat(formData.ethicalPolicies) * 0.33 + 
         parseFloat(formData.transparency) * 0.34) || 0
      );
      
      const overall = Math.round((environmental + social + governance) / 3);
      
      setScores({ environmental, social, governance, overall });
      setIsCalculating(false);
    }, 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'esg-score-high';
    if (score >= 60) return 'esg-score-medium';
    return 'esg-score-low';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <section id="calculator" className="py-20 section-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Calculate Your ESG Score
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get an instant assessment of your company's Environmental, Social, and Governance performance. 
            Our algorithm evaluates your data against industry standards and best practices.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="card-gradient rounded-3xl p-8">
              <div className="flex items-center space-x-3 mb-8">
                <Calculator className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Company Information</h3>
              </div>

              <div className="space-y-6">
                {/* Basic Info */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Company Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                    placeholder="Enter your company name"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Industry</label>
                  <select
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                    value={formData.industry}
                    onChange={(e) => handleInputChange('industry', e.target.value)}
                  >
                    <option value="">Select industry</option>
                    <option value="technology">Technology</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="retail">Retail</option>
                    <option value="finance">Finance</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="energy">Energy</option>
                  </select>
                </div>

                {/* Environmental Factors */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mt-8 mb-4">
                    <Leaf className="w-5 h-5 text-primary" />
                    <h4 className="text-lg font-semibold text-foreground">Environmental (E)</h4>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Energy Efficiency Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Rate your energy efficiency"
                      value={formData.energyUsage}
                      onChange={(e) => handleInputChange('energyUsage', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Carbon Reduction Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Rate your carbon reduction efforts"
                      value={formData.carbonEmissions}
                      onChange={(e) => handleInputChange('carbonEmissions', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Waste Management Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Rate your waste reduction programs"
                      value={formData.wasteReduction}
                      onChange={(e) => handleInputChange('wasteReduction', e.target.value)}
                    />
                  </div>
                </div>

                {/* Social Factors */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mt-8 mb-4">
                    <Users className="w-5 h-5 text-accent" />
                    <h4 className="text-lg font-semibold text-foreground">Social (S)</h4>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Employee Satisfaction (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Employee satisfaction rating"
                      value={formData.employeeSatisfaction}
                      onChange={(e) => handleInputChange('employeeSatisfaction', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Diversity & Inclusion Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Diversity and inclusion rating"
                      value={formData.diversityScore}
                      onChange={(e) => handleInputChange('diversityScore', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Community Impact Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Community investment rating"
                      value={formData.communityInvestment}
                      onChange={(e) => handleInputChange('communityInvestment', e.target.value)}
                    />
                  </div>
                </div>

                {/* Governance Factors */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mt-8 mb-4">
                    <Shield className="w-5 h-5 text-secondary-foreground" />
                    <h4 className="text-lg font-semibold text-foreground">Governance (G)</h4>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Board Diversity Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Board diversity rating"
                      value={formData.boardDiversity}
                      onChange={(e) => handleInputChange('boardDiversity', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Ethical Policies Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Ethical policies rating"
                      value={formData.ethicalPolicies}
                      onChange={(e) => handleInputChange('ethicalPolicies', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Transparency Score (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
                      placeholder="Transparency rating"
                      value={formData.transparency}
                      onChange={(e) => handleInputChange('transparency', e.target.value)}
                    />
                  </div>
                </div>

                <button
                  onClick={calculateESGScore}
                  disabled={isCalculating || !formData.companyName}
                  className="w-full btn-hero-primary mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCalculating ? 'Calculating ESG Score...' : 'Calculate ESG Score'}
                </button>
              </div>
            </div>

            {/* Results Display */}
            <div className="card-gradient rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center">ESG Score Results</h3>
              
              {!scores && !isCalculating && (
                <div className="text-center text-muted-foreground py-20">
                  <Building2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Fill out the form to calculate your ESG score</p>
                </div>
              )}

              {isCalculating && (
                <div className="text-center py-20">
                  <div className="animate-pulse-glow w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calculator className="w-10 h-10 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Calculating your ESG score...</p>
                </div>
              )}

              {scores && (
                <div className="space-y-6 animate-scale-in">
                  {/* Overall Score */}
                  <div className={`text-center p-6 rounded-2xl border-2 ${getScoreColor(scores.overall)}`}>
                    <div className="text-4xl font-bold mb-2">{scores.overall}/100</div>
                    <div className="text-lg font-semibold">Overall ESG Score</div>
                    <div className="text-sm mt-2">{getScoreLabel(scores.overall)}</div>
                  </div>

                  {/* Individual Scores */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <div className="flex items-center space-x-3">
                        <Leaf className="w-5 h-5 text-primary" />
                        <span className="font-semibold">Environmental</span>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary">{scores.environmental}/100</div>
                        <div className="text-sm text-muted-foreground">{getScoreLabel(scores.environmental)}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-accent/5 rounded-lg border border-accent/20">
                      <div className="flex items-center space-x-3">
                        <Users className="w-5 h-5 text-accent" />
                        <span className="font-semibold">Social</span>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-accent">{scores.social}/100</div>
                        <div className="text-sm text-muted-foreground">{getScoreLabel(scores.social)}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-secondary rounded-lg border border-secondary">
                      <div className="flex items-center space-x-3">
                        <Shield className="w-5 h-5 text-secondary-foreground" />
                        <span className="font-semibold">Governance</span>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-secondary-foreground">{scores.governance}/100</div>
                        <div className="text-sm text-muted-foreground">{getScoreLabel(scores.governance)}</div>
                      </div>
                    </div>
                  </div>

                  {/* Formula Display */}
                  <div className="mt-8 p-6 bg-muted/30 rounded-2xl">
                    <h4 className="font-semibold text-foreground mb-4 text-center">ESG Scoring Formula</h4>
                    <div className="text-center text-muted-foreground">
                      <div className="text-lg font-mono">
                        ESG Score = (E + S + G) ÷ 3
                      </div>
                      <div className="text-sm mt-2">
                        ({scores.environmental} + {scores.social} + {scores.governance}) ÷ 3 = <span className="font-bold text-primary">{scores.overall}</span>
                      </div>
                    </div>
                  </div>

                  {/* Next Steps */}
                  <div className="mt-8 p-6 bg-gradient-primary rounded-2xl text-white text-center">
                    <h4 className="font-bold mb-4">Ready to verify your score on blockchain?</h4>
                    <p className="text-sm mb-4 opacity-90">
                      Store your ESG data securely and share verified reports with stakeholders
                    </p>
                    <button className="bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-white/90 transition-colors">
                      Start Blockchain Verification
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ESGCalculator;