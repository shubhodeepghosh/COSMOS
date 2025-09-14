import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScenarioTemplates = ({ onLoadTemplate }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templates = [
    {
      id: 'breakdown-peak',
      name: 'Peak Hour Breakdown',
      description: 'Simulate unscheduled breakdown during peak hours with high passenger load',
      icon: 'AlertTriangle',
      color: 'error',
      parameters: {
        scenarioType: 'breakdown',
        duration: '2',
        passengerLoad: '120',
        weatherCondition: 'normal',
        peakHourOperation: true
      },
      estimatedImpact: 'High',
      lastUsed: '2 days ago'
    },
    {
      id: 'weather-disruption',
      name: 'Weather Disruption',
      description: 'Heavy rain impact on service reliability and passenger safety',
      icon: 'CloudRain',
      color: 'warning',
      parameters: {
        scenarioType: 'weather',
        duration: '6',
        passengerLoad: '80',
        weatherCondition: 'rain',
        emergencyProtocol: true
      },
      estimatedImpact: 'Medium',
      lastUsed: '1 week ago'
    },
    {
      id: 'maintenance-window',
      name: 'Maintenance Impact',
      description: 'Planned maintenance during off-peak hours with service adjustments',
      icon: 'Wrench',
      color: 'primary',
      parameters: {
        scenarioType: 'maintenance',
        duration: '4',
        passengerLoad: '60',
        weatherCondition: 'normal',
        maintenanceSchedule: true
      },
      estimatedImpact: 'Low',
      lastUsed: '3 days ago'
    },
    {
      id: 'capacity-optimization',
      name: 'Capacity Optimization',
      description: 'Test optimal train frequency and capacity during various load conditions',
      icon: 'Users',
      color: 'success',
      parameters: {
        scenarioType: 'capacity',
        duration: '8',
        passengerLoad: '100',
        weatherCondition: 'normal',
        peakHourOperation: true
      },
      estimatedImpact: 'Medium',
      lastUsed: '5 days ago'
    },
    {
      id: 'emergency-response',
      name: 'Emergency Response',
      description: 'Emergency evacuation procedures and response time analysis',
      icon: 'Shield',
      color: 'error',
      parameters: {
        scenarioType: 'emergency',
        duration: '1',
        passengerLoad: '90',
        weatherCondition: 'normal',
        emergencyProtocol: true
      },
      estimatedImpact: 'High',
      lastUsed: '1 day ago'
    },
    {
      id: 'service-delay',
      name: 'Service Delay Analysis',
      description: 'Cascading effects of minor delays on overall network performance',
      icon: 'Clock',
      color: 'warning',
      parameters: {
        scenarioType: 'delay',
        duration: '3',
        passengerLoad: '85',
        weatherCondition: 'fog',
        peakHourOperation: false
      },
      estimatedImpact: 'Medium',
      lastUsed: '4 days ago'
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'error': return 'bg-error/10 text-error border-error/20';
      case 'warning': return 'bg-warning/10 text-warning border-warning/20';
      case 'success': return 'bg-success/10 text-success border-success/20';
      case 'primary': return 'bg-primary/10 text-primary border-primary/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-error';
      case 'Medium': return 'text-warning';
      case 'Low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template?.id === selectedTemplate?.id ? null : template);
  };

  const handleLoadTemplate = (template) => {
    onLoadTemplate(template?.parameters);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <Icon name="BookOpen" size={20} className="text-accent-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Scenario Templates</h2>
            <p className="text-sm text-muted-foreground">Pre-configured simulation scenarios for common use cases</p>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
        >
          Create Template
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates?.map((template) => (
          <div
            key={template?.id}
            className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:elevation-2 ${
              selectedTemplate?.id === template?.id 
                ? 'border-primary bg-primary/5' :'border-border bg-card hover:border-primary/50'
            }`}
            onClick={() => handleTemplateSelect(template)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getColorClasses(template?.color)}`}>
                <Icon name={template?.icon} size={20} />
              </div>
              <div className="text-right">
                <span className={`text-xs px-2 py-1 rounded-full bg-muted ${getImpactColor(template?.estimatedImpact)}`}>
                  {template?.estimatedImpact} Impact
                </span>
              </div>
            </div>

            <h3 className="font-medium text-foreground mb-2">{template?.name}</h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{template?.description}</p>

            <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
              <span>Last used: {template?.lastUsed}</span>
              <Icon name="Clock" size={12} />
            </div>

            {selectedTemplate?.id === template?.id && (
              <div className="mt-4 pt-4 border-t border-border animate-slide-down">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="text-foreground">{template?.parameters?.duration} hours</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Load:</span>
                    <span className="text-foreground">{template?.parameters?.passengerLoad}%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Weather:</span>
                    <span className="text-foreground capitalize">{template?.parameters?.weatherCondition}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Eye"
                    iconPosition="left"
                  >
                    Preview
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    fullWidth
                    iconName="Play"
                    iconPosition="left"
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleLoadTemplate(template);
                    }}
                  >
                    Load
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Lightbulb" size={20} className="text-accent" />
          <div>
            <p className="text-sm font-medium text-foreground">Pro Tip</p>
            <p className="text-xs text-muted-foreground">
              Templates can be customized after loading. Save your modifications as new templates for future use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenarioTemplates;