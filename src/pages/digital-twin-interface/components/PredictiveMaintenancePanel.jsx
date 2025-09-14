import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PredictiveMaintenancePanel = ({ selectedTrain }) => {
  const [maintenanceData, setMaintenanceData] = useState([]);
  const [isExpanded, setIsExpanded] = useState(true);

  // Mock predictive maintenance data
  const mockMaintenanceData = {
    T001: [
      {
        id: 1,
        component: 'Brake Pads',
        priority: 'medium',
        predictedDate: '2025-01-15',
        confidence: 87,
        daysRemaining: 32,
        estimatedCost: 15000,
        description: 'Brake pad wear approaching threshold based on usage patterns'
      },
      {
        id: 2,
        component: 'Air Filter',
        priority: 'low',
        predictedDate: '2025-02-20',
        confidence: 92,
        daysRemaining: 68,
        estimatedCost: 3500,
        description: 'Scheduled replacement based on operational hours'
      }
    ],
    T002: [
      {
        id: 3,
        component: 'Brake System',
        priority: 'high',
        predictedDate: '2025-01-05',
        confidence: 94,
        daysRemaining: 22,
        estimatedCost: 45000,
        description: 'Critical brake system maintenance required based on sensor data'
      },
      {
        id: 4,
        component: 'Door Mechanism',
        priority: 'medium',
        predictedDate: '2025-01-25',
        confidence: 78,
        daysRemaining: 42,
        estimatedCost: 12000,
        description: 'Door cycle count indicates upcoming maintenance need'
      }
    ],
    T003: [
      {
        id: 5,
        component: 'Engine Overhaul',
        priority: 'critical',
        predictedDate: '2024-12-20',
        confidence: 98,
        daysRemaining: 7,
        estimatedCost: 125000,
        description: 'Immediate engine maintenance required - performance degradation detected'
      },
      {
        id: 6,
        component: 'HVAC System',
        priority: 'high',
        predictedDate: '2024-12-25',
        confidence: 89,
        daysRemaining: 12,
        estimatedCost: 28000,
        description: 'HVAC efficiency below optimal - maintenance recommended'
      }
    ],
    T004: [
      {
        id: 7,
        component: 'Routine Inspection',
        priority: 'low',
        predictedDate: '2025-03-01',
        confidence: 95,
        daysRemaining: 78,
        estimatedCost: 8000,
        description: 'Scheduled routine maintenance and inspection'
      }
    ]
  };

  useEffect(() => {
    if (selectedTrain) {
      setMaintenanceData(mockMaintenanceData?.[selectedTrain] || []);
    }
  }, [selectedTrain]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'text-error';
      case 'high': return 'text-warning';
      case 'medium': return 'text-primary';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getPriorityBg = (priority) => {
    switch (priority) {
      case 'critical': return 'bg-error/10 border-error/20';
      case 'high': return 'bg-warning/10 border-warning/20';
      case 'medium': return 'bg-primary/10 border-primary/20';
      case 'low': return 'bg-success/10 border-success/20';
      default: return 'bg-muted border-border';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'critical': return 'AlertCircle';
      case 'high': return 'AlertTriangle';
      case 'medium': return 'Clock';
      case 'low': return 'CheckCircle';
      default: return 'Circle';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  if (!selectedTrain) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 h-full">
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <div className="text-center">
            <Icon name="Wrench" size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Select a train for maintenance data</p>
            <p className="text-sm mt-2">Click on any train in the 3D view</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden h-full">
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
              <Icon name="Wrench" size={20} color="white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Predictive Maintenance</h3>
              <p className="text-sm text-muted-foreground">Train {selectedTrain}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 space-y-4 max-h-96 overflow-y-auto scrollbar-thin">
          {maintenanceData?.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Icon name="CheckCircle" size={32} className="mx-auto mb-3 text-success" />
              <p className="font-medium">No maintenance required</p>
              <p className="text-sm mt-1">All systems operating optimally</p>
            </div>
          ) : (
            maintenanceData?.map((item) => (
              <div key={item?.id} className={`p-4 rounded-lg border ${getPriorityBg(item?.priority)}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={getPriorityIcon(item?.priority)} 
                      size={16} 
                      className={getPriorityColor(item?.priority)}
                    />
                    <span className="font-medium text-foreground">{item?.component}</span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getPriorityColor(item?.priority)} bg-current/10`}>
                    {item?.priority?.toUpperCase()}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-3">{item?.description}</p>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Due Date:</span>
                    <span className="ml-2 font-medium text-foreground">
                      {new Date(item.predictedDate)?.toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Days Left:</span>
                    <span className={`ml-2 font-medium ${item?.daysRemaining <= 14 ? 'text-error' : 'text-foreground'}`}>
                      {item?.daysRemaining}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Confidence:</span>
                    <span className="ml-2 font-medium text-foreground">{item?.confidence}%</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Est. Cost:</span>
                    <span className="ml-2 font-medium text-foreground">{formatCurrency(item?.estimatedCost)}</span>
                  </div>
                </div>

                {item?.priority === 'critical' && (
                  <div className="mt-3 pt-3 border-t border-current/20">
                    <Button variant="destructive" size="sm" fullWidth iconName="AlertCircle" iconPosition="left">
                      Schedule Immediate Maintenance
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}

          <div className="pt-4 border-t border-border">
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" iconName="Calendar" iconPosition="left">
                Schedule
              </Button>
              <Button variant="outline" size="sm" iconName="FileText" iconPosition="left">
                Report
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictiveMaintenancePanel;