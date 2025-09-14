import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HealthMonitoringPanel = ({ selectedTrain }) => {
  const [healthData, setHealthData] = useState({});
  const [isExpanded, setIsExpanded] = useState(true);

  // Mock health monitoring data
  const mockHealthData = {
    T001: {
      engine: { status: 'optimal', temperature: 72, efficiency: 94 },
      brakes: { status: 'good', wear: 15, pressure: 8.2 },
      doors: { status: 'optimal', cycles: 1247, faults: 0 },
      hvac: { status: 'good', temperature: 22, humidity: 45 },
      battery: { status: 'optimal', charge: 98, voltage: 750 }
    },
    T002: {
      engine: { status: 'good', temperature: 78, efficiency: 89 },
      brakes: { status: 'warning', wear: 35, pressure: 7.8 },
      doors: { status: 'good', cycles: 2156, faults: 1 },
      hvac: { status: 'optimal', temperature: 21, humidity: 42 },
      battery: { status: 'good', charge: 87, voltage: 745 }
    },
    T003: {
      engine: { status: 'maintenance', temperature: 85, efficiency: 76 },
      brakes: { status: 'critical', wear: 78, pressure: 6.5 },
      doors: { status: 'warning', cycles: 3421, faults: 3 },
      hvac: { status: 'maintenance', temperature: 28, humidity: 58 },
      battery: { status: 'warning', charge: 65, voltage: 720 }
    },
    T004: {
      engine: { status: 'optimal', temperature: 70, efficiency: 96 },
      brakes: { status: 'optimal', wear: 8, pressure: 8.5 },
      doors: { status: 'optimal', cycles: 892, faults: 0 },
      hvac: { status: 'optimal', temperature: 20, humidity: 40 },
      battery: { status: 'optimal', charge: 100, voltage: 755 }
    }
  };

  useEffect(() => {
    if (selectedTrain) {
      setHealthData(mockHealthData?.[selectedTrain] || {});
    }
  }, [selectedTrain]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'optimal': return 'text-success';
      case 'good': return 'text-primary';
      case 'warning': return 'text-warning';
      case 'critical': return 'text-error';
      case 'maintenance': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'optimal': return 'CheckCircle';
      case 'good': return 'Circle';
      case 'warning': return 'AlertTriangle';
      case 'critical': return 'AlertCircle';
      case 'maintenance': return 'Wrench';
      default: return 'Circle';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'optimal': return 'bg-success/10';
      case 'good': return 'bg-primary/10';
      case 'warning': return 'bg-warning/10';
      case 'critical': return 'bg-error/10';
      case 'maintenance': return 'bg-error/10';
      default: return 'bg-muted';
    }
  };

  if (!selectedTrain) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 h-full">
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <div className="text-center">
            <Icon name="Activity" size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Select a train to view health data</p>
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
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Activity" size={20} color="white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Health Monitoring</h3>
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
          {Object.entries(healthData)?.map(([component, data]) => (
            <div key={component} className={`p-4 rounded-lg border ${getStatusBg(data?.status)}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getStatusIcon(data?.status)} 
                    size={16} 
                    className={getStatusColor(data?.status)}
                  />
                  <span className="font-medium text-foreground capitalize">{component}</span>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(data?.status)} bg-current/10`}>
                  {data?.status?.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                {component === 'engine' && (
                  <>
                    <div>
                      <span className="text-muted-foreground">Temperature:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.temperature}°C</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Efficiency:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.efficiency}%</span>
                    </div>
                  </>
                )}

                {component === 'brakes' && (
                  <>
                    <div>
                      <span className="text-muted-foreground">Wear:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.wear}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Pressure:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.pressure} bar</span>
                    </div>
                  </>
                )}

                {component === 'doors' && (
                  <>
                    <div>
                      <span className="text-muted-foreground">Cycles:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.cycles?.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Faults:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.faults}</span>
                    </div>
                  </>
                )}

                {component === 'hvac' && (
                  <>
                    <div>
                      <span className="text-muted-foreground">Temperature:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.temperature}°C</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Humidity:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.humidity}%</span>
                    </div>
                  </>
                )}

                {component === 'battery' && (
                  <>
                    <div>
                      <span className="text-muted-foreground">Charge:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.charge}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Voltage:</span>
                      <span className="ml-2 font-medium text-foreground">{data?.voltage}V</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-border">
            <Button variant="outline" fullWidth iconName="RefreshCw" iconPosition="left">
              Refresh Data
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthMonitoringPanel;