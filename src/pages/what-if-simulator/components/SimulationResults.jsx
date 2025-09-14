import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SimulationResults = ({ results, isVisible }) => {
  const [animatedResults, setAnimatedResults] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (isVisible && results) {
      // Animate results appearance
      const timer = setTimeout(() => {
        setAnimatedResults(results?.risks || []);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, results]);

  if (!isVisible || !results) {
    return null;
  }

  const getRiskIcon = (severity) => {
    switch (severity) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'AlertTriangle';
    }
  };

  const getRiskColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-error';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Main Results Panel */}
      <div className="bg-error/5 border-2 border-error/20 rounded-lg p-6 relative overflow-hidden">
        {/* Glowing effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-error/5 to-transparent opacity-50 animate-pulse"></div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-error rounded-lg flex items-center justify-center status-glow">
              <Icon name="AlertTriangle" size={24} color="white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-error">Simulation Results</h2>
              <p className="text-sm text-muted-foreground">
                Analysis completed at {new Date()?.toLocaleTimeString('en-IN')}
              </p>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-card rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Risk Level</p>
                  <p className="text-2xl font-bold text-error">{results?.riskLevel || 'High'}</p>
                </div>
                <Icon name="TrendingUp" size={24} className="text-error" />
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Penalty</p>
                  <p className="text-2xl font-bold text-error">
                    {formatCurrency(results?.estimatedPenalty || 250000)}
                  </p>
                </div>
                <Icon name="IndianRupee" size={24} className="text-error" />
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Impact Duration</p>
                  <p className="text-2xl font-bold text-error">{results?.impactDuration || '4.5'} hrs</p>
                </div>
                <Icon name="Clock" size={24} className="text-error" />
              </div>
            </div>
          </div>

          {/* Risk Analysis */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground flex items-center">
              <Icon name="AlertCircle" size={18} className="mr-2 text-error" />
              Identified Risks & Impacts
            </h3>

            {animatedResults?.map((risk, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-4 bg-card rounded-lg border border-border animate-slide-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex-shrink-0 mt-1">
                  <Icon 
                    name={getRiskIcon(risk?.severity)} 
                    size={16} 
                    className={`${getRiskColor(risk?.severity)} status-glow`}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{risk?.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{risk?.description}</p>
                  {risk?.impact && (
                    <p className="text-sm text-error mt-2 font-medium">
                      Impact: {risk?.impact}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    risk?.severity === 'high' ? 'bg-error/10 text-error' :
                    risk?.severity === 'medium'? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                  }`}>
                    {risk?.severity?.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Detailed Analysis */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-foreground flex items-center">
            <Icon name="BarChart3" size={18} className="mr-2" />
            Detailed Analysis
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
            iconName={showDetails ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {showDetails ? 'Hide Details' : 'Show Details'}
          </Button>
        </div>

        {showDetails && (
          <div className="space-y-4 animate-slide-down">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-foreground mb-3">Operational Impact</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <Icon name="Minus" size={12} className="mr-2" />
                    Service disruption: 4.5 hours
                  </li>
                  <li className="flex items-center">
                    <Icon name="Minus" size={12} className="mr-2" />
                    Affected passengers: ~15,000
                  </li>
                  <li className="flex items-center">
                    <Icon name="Minus" size={12} className="mr-2" />
                    Alternative transport required
                  </li>
                  <li className="flex items-center">
                    <Icon name="Minus" size={12} className="mr-2" />
                    Revenue loss: {formatCurrency(180000)}
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-3">Mitigation Strategies</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <Icon name="CheckCircle" size={12} className="mr-2 text-success" />
                    Deploy backup train within 15 minutes
                  </li>
                  <li className="flex items-center">
                    <Icon name="CheckCircle" size={12} className="mr-2 text-success" />
                    Activate emergency bus services
                  </li>
                  <li className="flex items-center">
                    <Icon name="CheckCircle" size={12} className="mr-2 text-success" />
                    Implement crowd control measures
                  </li>
                  <li className="flex items-center">
                    <Icon name="CheckCircle" size={12} className="mr-2 text-success" />
                    Real-time passenger communication
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
          >
            Export Report
          </Button>
          <Button
            variant="ghost"
            iconName="Share"
            iconPosition="left"
          >
            Share Results
          </Button>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            iconName="RefreshCw"
            iconPosition="left"
          >
            Run Again
          </Button>
          <Button
            variant="default"
            iconName="ArrowRight"
            iconPosition="right"
          >
            Implement Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SimulationResults;