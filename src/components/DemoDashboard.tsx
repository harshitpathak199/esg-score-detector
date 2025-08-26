import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import { TrendingUp, Award, Users, Leaf, Shield } from 'lucide-react';

const DemoDashboard = () => {
  // Sample data for charts
  const esgTrendData = [
    { month: 'Jan', environmental: 65, social: 70, governance: 75 },
    { month: 'Feb', environmental: 68, social: 72, governance: 76 },
    { month: 'Mar', environmental: 72, social: 75, governance: 78 },
    { month: 'Apr', environmental: 75, social: 78, governance: 80 },
    { month: 'May', environmental: 78, social: 80, governance: 82 },
    { month: 'Jun', environmental: 82, social: 83, governance: 85 }
  ];

  const industryComparison = [
    { name: 'Your Company', score: 82, color: '#22c55e' },
    { name: 'Industry Average', score: 68, color: '#3b82f6' },
    { name: 'Top Performer', score: 94, color: '#f59e0b' }
  ];

  const esgBreakdown = [
    { name: 'Environmental', value: 82, color: '#22c55e' },
    { name: 'Social', value: 83, color: '#3b82f6' },
    { name: 'Governance', value: 85, color: '#8b5cf6' }
  ];

  const companyRankings = [
    { rank: 1, company: 'GreenTech Solutions', score: 94, badge: 'ESG Leader' },
    { rank: 2, company: 'Sustainable Corp', score: 89, badge: 'ESG Excellence' },
    { rank: 3, company: 'Your Company', score: 83, badge: 'ESG Champion' },
    { rank: 4, company: 'EcoFriendly Inc', score: 78, badge: 'ESG Achiever' },
    { rank: 5, company: 'CleanEnergy Co', score: 75, badge: 'ESG Progress' }
  ];

  return (
    <section id="demo" className="py-20 section-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Demo Dashboard Preview
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience the power of our ESG tracking platform. See how companies monitor their 
            sustainability performance with real-time analytics and comprehensive reporting.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Dashboard Header */}
          <div className="bg-gradient-card rounded-3xl p-8 mb-8 animate-fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground">ESG Performance Dashboard</h3>
                <p className="text-muted-foreground">Real-time sustainability metrics and insights</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="px-4 py-2 bg-success/10 text-success rounded-lg border border-success/20 font-semibold">
                  Score: 83/100
                </div>
                <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg border border-primary/20 font-semibold">
                  ESG Champion
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white/50 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3 mb-2">
                  <Leaf className="w-5 h-5 text-success" />
                  <span className="text-sm font-semibold text-muted-foreground">Environmental</span>
                </div>
                <div className="text-2xl font-bold text-success">82/100</div>
                <div className="text-xs text-muted-foreground">+5 this month</div>
              </div>

              <div className="bg-white/50 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3 mb-2">
                  <Users className="w-5 h-5 text-accent" />
                  <span className="text-sm font-semibold text-muted-foreground">Social</span>
                </div>
                <div className="text-2xl font-bold text-accent">83/100</div>
                <div className="text-xs text-muted-foreground">+3 this month</div>
              </div>

              <div className="bg-white/50 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3 mb-2">
                  <Shield className="w-5 h-5 text-secondary-foreground" />
                  <span className="text-sm font-semibold text-muted-foreground">Governance</span>
                </div>
                <div className="text-2xl font-bold text-secondary-foreground">85/100</div>
                <div className="text-xs text-muted-foreground">+2 this month</div>
              </div>

              <div className="bg-white/50 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3 mb-2">
                  <Award className="w-5 h-5 text-warning" />
                  <span className="text-sm font-semibold text-muted-foreground">Rank</span>
                </div>
                <div className="text-2xl font-bold text-warning">#3</div>
                <div className="text-xs text-muted-foreground">in industry</div>
              </div>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* ESG Trend Chart */}
            <div className="card-gradient rounded-3xl p-8 animate-fade-up">
              <h4 className="text-xl font-bold text-foreground mb-6 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span>ESG Score Trends</span>
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={esgTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Line 
                      type="monotone" 
                      dataKey="environmental" 
                      stroke="#22c55e" 
                      strokeWidth={3}
                      dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="social" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="governance" 
                      stroke="#8b5cf6" 
                      strokeWidth={3}
                      dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Industry Comparison */}
            <div className="card-gradient rounded-3xl p-8 animate-fade-up">
              <h4 className="text-xl font-bold text-foreground mb-6">Industry Comparison</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={industryComparison}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Bar dataKey="score" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* ESG Breakdown Pie Chart */}
            <div className="card-gradient rounded-3xl p-8 animate-fade-up">
              <h4 className="text-xl font-bold text-foreground mb-6">ESG Score Breakdown</h4>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={esgBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {esgBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                {esgBreakdown.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Company Rankings */}
            <div className="card-gradient rounded-3xl p-8 animate-fade-up">
              <h4 className="text-xl font-bold text-foreground mb-6">Industry Rankings</h4>
              <div className="space-y-4">
                {companyRankings.map((company, index) => (
                  <div 
                    key={index} 
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      company.company === 'Your Company' 
                        ? 'bg-primary/5 border-primary/20' 
                        : 'bg-muted/30 border-border'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0 ? 'bg-warning text-white' :
                        index === 1 ? 'bg-accent text-white' :
                        index === 2 ? 'bg-success text-white' : 'bg-muted text-muted-foreground'
                      }`}>
                        {company.rank}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{company.company}</div>
                        <div className="text-xs text-muted-foreground">{company.badge}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-foreground">{company.score}</div>
                      <div className="text-xs text-muted-foreground">ESG Score</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Blockchain Verification Status */}
          <div className="mt-8 bg-gradient-primary rounded-3xl p-8 text-white animate-fade-up">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-2xl font-bold mb-2">Blockchain Verification Status</h4>
                <p className="opacity-90">All data points are cryptographically secured and verified on the blockchain</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">✓ Verified</div>
                <div className="text-sm opacity-90">Last updated: 2 min ago</div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-sm opacity-90">Data Points Verified</div>
                <div className="text-2xl font-bold">1,247</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-sm opacity-90">Blockchain Transactions</div>
                <div className="text-2xl font-bold">89</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-sm opacity-90">Verification Hash</div>
                <div className="text-xs font-mono break-all">0x7b4f...a8c2</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoDashboard;