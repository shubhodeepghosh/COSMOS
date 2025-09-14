import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatus = () => {
  const [systemData, setSystemData] = useState({});

  const mockSystemStatus = {
    powerGrid: {
      status: 'operational',
      load: 87,
      efficiency: 94.2,
      lastUpdate: new Date()
    },
    communication: {
      status: 'operational', 
      signalStrength: 98,
      activeChannels: 24,
      lastUpdate: new Date()
    },
    safety: {
      status: 'operational',
      sensors: 156,
      activeSensors: 154,
      lastUpdate: new Date()
    },
    ticketing: {
      status: 'warning',
      activeGates: 89,
      totalGates: 92,
      lastUpdate: new Date()
    }
  };

  useEffect(() => {
    setSystemData(mockSystemStatus);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'operational':
        return `${baseClasses} bg-success/10 text-success`;
      case 'warning':
        return `${baseClasses} bg-warning/10 text-warning`;
      case 'error':
        return `${baseClasses} bg-error/10 text-error`;
      default:
        return `${baseClasses} bg-muted text-muted-foreground`;
    }
  };

  const systemItems = [
    {
      key: 'powerGrid',
      title: 'Power Grid',
      icon: 'Zap',
      metric: `${systemData?.powerGrid?.load}% Load`,
      detail: `${systemData?.powerGrid?.efficiency}% Efficiency`
    },
    {
      key: 'communication',
      title: 'Communication',
      icon: 'Radio',
      metric: `${systemData?.communication?.signalStrength}% Signal`,
      detail: `${systemData?.communication?.activeChannels} Channels`
    },
    {
      key: 'safety',
      title: 'Safety Systems',
      icon: 'Shield',
      metric: `${systemData?.safety?.activeSensors}/${systemData?.safety?.sensors} Sensors`,
      detail: 'All Critical Online'
    },
    {
      key: 'ticketing',
      title: 'Ticketing',
      icon: 'CreditCard',
      metric: `${systemData?.ticketing?.activeGates}/${systemData?.ticketing?.totalGates} Gates`,
      detail: '3 Gates Offline'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 elevation-2">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">System Status</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full status-glow"></div>
          <span className="text-sm text-success">All Systems Operational</span>
        </div>
      </div>
      <div className="space-y-4">
        {systemItems?.map((item) => {
          const status = systemData?.[item?.key]?.status || 'unknown';
          return (
            <div key={item?.key} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={item?.icon} size={18} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-sm text-foreground">{item?.title}</h4>
                  <p className="text-xs text-muted-foreground">{item?.detail}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={getStatusBadge(status)}>
                  <Icon name={getStatusIcon(status)} size={12} />
                  <span className="capitalize">{status}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{item?.metric}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Last System Check:</span>
          <span className="text-foreground">{new Date()?.toLocaleTimeString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;