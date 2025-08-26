import React from 'react';
import environmentIcon from '@/assets/icon-environment.jpg';
import socialIcon from '@/assets/icon-social.jpg';
import governanceIcon from '@/assets/icon-governance.jpg';

const AboutESGSection = () => {
  return (
    <section id="about" className="py-20 section-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            What is ESG & Why It Matters
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            ESG stands for Environmental, Social, and Governance - the three key factors that measure 
            a company's sustainability and ethical impact. Today's investors, customers, and regulators 
            demand transparent ESG reporting to combat greenwashing and ensure genuine sustainability efforts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Environment */}
          <div className="card-feature animate-fade-up text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-light flex items-center justify-center">
              <img src={environmentIcon} alt="Environment" className="w-12 h-12 object-cover rounded-full" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Environmental</h3>
            <p className="text-muted-foreground leading-relaxed">
              Measures your company's environmental impact including carbon emissions, 
              energy usage, waste management, water conservation, and renewable energy adoption.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Carbon Footprint</span>
                <span className="text-primary font-semibold">High Impact</span>
              </div>
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Energy Efficiency</span>
                <span className="text-primary font-semibold">Key Metric</span>
              </div>
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Waste Reduction</span>
                <span className="text-primary font-semibold">Critical</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="card-feature animate-fade-up text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-light flex items-center justify-center">
              <img src={socialIcon} alt="Social" className="w-12 h-12 object-cover rounded-full" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Social</h3>
            <p className="text-muted-foreground leading-relaxed">
              Evaluates how your company treats employees, customers, and communities. 
              Includes diversity, employee satisfaction, workplace safety, and community impact.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Employee Welfare</span>
                <span className="text-accent font-semibold">Essential</span>
              </div>
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Diversity & Inclusion</span>
                <span className="text-accent font-semibold">Priority</span>
              </div>
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Community Impact</span>
                <span className="text-accent font-semibold">Important</span>
              </div>
            </div>
          </div>

          {/* Governance */}
          <div className="card-feature animate-fade-up text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <img src={governanceIcon} alt="Governance" className="w-12 h-12 object-cover rounded-full" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Governance</h3>
            <p className="text-muted-foreground leading-relaxed">
              Assesses leadership, ethics, transparency, and accountability. 
              Covers executive compensation, board diversity, anti-corruption measures, and stakeholder rights.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Board Diversity</span>
                <span className="text-secondary-foreground font-semibold">Required</span>
              </div>
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Ethical Standards</span>
                <span className="text-secondary-foreground font-semibold">Mandatory</span>
              </div>
              <div className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2">
                <span>Transparency</span>
                <span className="text-secondary-foreground font-semibold">Crucial</span>
              </div>
            </div>
          </div>
        </div>

        {/* Why ESG Transparency Matters */}
        <div className="mt-20 text-center animate-fade-up">
          <div className="bg-gradient-card rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-foreground mb-6">
              Why ESG Transparency Matters
            </h3>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div>
                <h4 className="text-xl font-semibold text-foreground mb-4">For Businesses</h4>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Attract sustainable investors and funding</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Build customer trust and brand loyalty</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Meet regulatory compliance requirements</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <span>Reduce operational risks and costs</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-foreground mb-4">For Investors</h4>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                    <span>Make informed investment decisions</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                    <span>Assess long-term sustainability risks</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                    <span>Support responsible business practices</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                    <span>Avoid greenwashing and false claims</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutESGSection;