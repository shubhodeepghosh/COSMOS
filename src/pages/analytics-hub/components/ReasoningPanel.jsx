import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReasoningPanel = ({ selectedData }) => {
  const [animatedItems, setAnimatedItems] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const reasoningData = [
    {
      id: 1,
      title: "Route Optimization Analysis",
      status: "completed",
      description: "AI has analyzed current mileage distribution across all three metro lines and identified optimal balancing opportunities.",
      impact: "Cost reduction: ₹6,100/day",
      confidence: 94.5,
      details: [
        "Red Line showing 8% higher utilization than optimal",
        "Blue Line has capacity for additional 150km daily",
        "Green Line efficiency improved by 12% with current routing"
      ]
    },
    {
      id: 2,
      title: "Predictive Maintenance Scheduling",
      status: "in-progress",
      description: "Machine learning models predict optimal maintenance windows based on current mileage patterns and historical data.",
      impact: "Downtime reduction: 23%",
      confidence: 89.2,
      details: [
        "Train T-15 requires maintenance in 3 days based on mileage",
        "Optimal maintenance window: 02:00-05:00 AM",
        "Predicted cost savings: ₹45,000 per maintenance cycle"
      ]
    },
    {
      id: 3,
      title: "Energy Consumption Optimization",
      status: "completed",
      description: "AI-driven analysis of energy consumption patterns reveals opportunities for 15% reduction through smart routing.",
      impact: "Energy savings: 15%",
      confidence: 96.8,
      details: [
        "Peak hour routing optimization reduces energy by 12%",
        "Regenerative braking efficiency increased to 87%",
        "Smart scheduling saves ₹28,000 monthly in energy costs"
      ]
    },
    {
      id: 4,
      title: "Passenger Flow Prediction",
      status: "monitoring",
      description: "Real-time passenger flow analysis enables dynamic mileage allocation for optimal service delivery.",
      impact: "Service efficiency: +18%",
      confidence: 91.7,
      details: [
        "Morning rush hour patterns analyzed for optimal frequency",
        "Weekend service adjustments reduce operational costs by 8%",
        "Dynamic routing improves passenger satisfaction by 22%"
      ]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => {
        const next = (prev + 1) % reasoningData?.length;
        if (next === 0) {
          setAnimatedItems([]);
        }
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentStep < reasoningData?.length) {
      const timer = setTimeout(() => {
        setAnimatedItems(prev => [...prev, reasoningData?.[currentStep]?.id]);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return { icon: 'CheckCircle', color: 'text-success', bgColor: 'bg-success/10' };
      case 'in-progress':
        return { icon: 'Clock', color: 'text-warning', bgColor: 'bg-warning/10' };
      case 'monitoring':
        return { icon: 'Eye', color: 'text-primary', bgColor: 'bg-primary/10' };
      default:
        return { icon: 'Circle', color: 'text-muted-foreground', bgColor: 'bg-muted' };
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 95) return 'text-success';
    if (confidence >= 85) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-2 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-card-foreground flex items-center space-x-2">
            <Icon name="Brain" size={24} className="text-primary" />
            <span>AI Reasoning & Insights</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time analysis and recommendations
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full status-glow"></div>
          <span className="text-xs text-success font-medium">Live Analysis</span>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin">
        {reasoningData?.map((item, index) => {
          const statusConfig = getStatusIcon(item?.status);
          const isAnimated = animatedItems?.includes(item?.id);
          const isActive = currentStep === index;
          
          return (
            <div
              key={item?.id}
              className={`border border-border rounded-lg p-4 transition-all duration-500 ${
                isActive ? 'bg-primary/5 border-primary/20 elevation-1' : 'bg-muted/30'
              } ${isAnimated ? 'animate-slide-in-right' : ''}`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${statusConfig?.bgColor} ${
                  isActive ? 'status-glow' : ''
                }`}>
                  <Icon 
                    name={statusConfig?.icon} 
                    size={16} 
                    className={statusConfig?.color}
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-card-foreground">{item?.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-medium ${getConfidenceColor(item?.confidence)}`}>
                        {item?.confidence}%
                      </span>
                      <Icon name="Zap" size={12} className="text-primary" />
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {item?.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-success">
                      {item?.impact}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${statusConfig?.bgColor} ${statusConfig?.color}`}>
                      {item?.status?.replace('-', ' ')}
                    </span>
                  </div>
                  
                  {isActive && (
                    <div className="space-y-2 animate-fade-in">
                      {item?.details?.map((detail, detailIndex) => (
                        <div 
                          key={detailIndex}
                          className="flex items-start space-x-2 text-xs text-muted-foreground"
                          style={{ animationDelay: `${detailIndex * 200}ms` }}
                        >
                          <Icon name="ArrowRight" size={12} className="text-primary mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">4.2s</div>
            <div className="text-xs text-muted-foreground">Avg Analysis Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">₹2.3L</div>
            <div className="text-xs text-muted-foreground">Monthly Savings</div>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          fullWidth
          className="mt-4"
          iconName="Download"
          iconPosition="left"
          iconSize={14}
        >
          Export Analysis Report
        </Button>
      </div>
    </div>
  );
};

export default ReasoningPanel;