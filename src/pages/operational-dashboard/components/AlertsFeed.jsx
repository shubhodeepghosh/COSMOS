import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertsFeed = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');

  const mockAlerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Track Maintenance Scheduled',
      message: 'Routine maintenance scheduled for Blue Line Track 2 between Aluva and Pulinchodu stations from 23:00 to 05:00.',
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
      acknowledged: false,
      priority: 'medium',
      source: 'Maintenance System'
    },
    {
      id: 2,
      type: 'success',
      title: 'System Backup Completed',
      message: 'Daily system backup completed successfully. All operational data has been secured.',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      acknowledged: true,
      priority: 'low',
      source: 'Backup System'
    },
    {
      id: 3,
      type: 'error',
      title: 'Signal Anomaly Detected',
      message: 'Irregular signal patterns detected at Ernakulam South Junction. Technical team has been notified for immediate inspection.',
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      acknowledged: false,
      priority: 'high',
      source: 'Signal Control'
    },
    {
      id: 4,
      type: 'info',
      title: 'Peak Hour Traffic Update',
      message: 'Higher than usual passenger volume expected during evening rush hours. Additional trains on standby.',
      timestamp: new Date(Date.now() - 90 * 60 * 1000),
      acknowledged: true,
      priority: 'medium',
      source: 'Operations Control'
    },
    {
      id: 5,
      type: 'warning',
      title: 'Weather Advisory',
      message: 'Heavy rainfall predicted for next 3 hours. Monitoring outdoor stations for potential service impacts.',
      timestamp: new Date(Date.now() - 120 * 60 * 1000),
      acknowledged: false,
      priority: 'medium',
      source: 'Weather Service'
    }
  ];

  useEffect(() => {
    setAlerts(mockAlerts);
  }, []);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning': return 'AlertTriangle';
      case 'error': return 'AlertCircle';
      case 'success': return 'CheckCircle';
      case 'info': return 'Info';
      default: return 'Bell';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'success': return 'text-success';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getPriorityBadge = (priority) => {
    const baseClasses = "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium";
    switch (priority) {
      case 'high':
        return `${baseClasses} bg-error/10 text-error`;
      case 'medium':
        return `${baseClasses} bg-warning/10 text-warning`;
      case 'low':
        return `${baseClasses} bg-success/10 text-success`;
      default:
        return `${baseClasses} bg-muted text-muted-foreground`;
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return timestamp?.toLocaleDateString('en-IN');
  };

  const handleAcknowledge = (alertId) => {
    setAlerts(prev => prev?.map(alert => 
      alert?.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts?.filter(alert => alert?.type === filter);

  const unacknowledgedCount = alerts?.filter(alert => !alert?.acknowledged)?.length;

  return (
    <div className="bg-card border border-border rounded-lg elevation-2 h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-semibold text-foreground">System Alerts</h3>
            {unacknowledgedCount > 0 && (
              <span className="bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center status-glow">
                {unacknowledgedCount}
              </span>
            )}
          </div>
          <Button variant="ghost" size="sm" iconName="RefreshCw" iconSize={14}>
            Refresh
          </Button>
        </div>
        
        <div className="flex items-center space-x-1 overflow-x-auto">
          {[
            { key: 'all', label: 'All', count: alerts?.length },
            { key: 'error', label: 'Critical', count: alerts?.filter(a => a?.type === 'error')?.length },
            { key: 'warning', label: 'Warning', count: alerts?.filter(a => a?.type === 'warning')?.length },
            { key: 'info', label: 'Info', count: alerts?.filter(a => a?.type === 'info')?.length }
          ]?.map((filterOption) => (
            <Button
              key={filterOption?.key}
              variant={filter === filterOption?.key ? "default" : "ghost"}
              size="xs"
              onClick={() => setFilter(filterOption?.key)}
              className="whitespace-nowrap"
            >
              {filterOption?.label} ({filterOption?.count})
            </Button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        <div className="space-y-1">
          {filteredAlerts?.map((alert) => (
            <div
              key={alert?.id}
              className={`p-4 border-b border-border last:border-b-0 transition-smooth hover:bg-muted/30 ${
                !alert?.acknowledged ? 'bg-muted/10' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`mt-1 ${!alert?.acknowledged && alert?.type === 'error' ? 'status-glow' : ''}`}>
                  <Icon 
                    name={getAlertIcon(alert?.type)} 
                    size={16} 
                    className={getAlertColor(alert?.type)}
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {alert?.title}
                    </h4>
                    <div className={getPriorityBadge(alert?.priority)}>
                      {alert?.priority}
                    </div>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {alert?.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <span>{alert?.source}</span>
                      <span>•</span>
                      <span>{formatTimestamp(alert?.timestamp)}</span>
                    </div>
                    
                    {!alert?.acknowledged && (
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => handleAcknowledge(alert?.id)}
                        iconName="Check"
                        iconSize={12}
                        className="text-xs"
                      >
                        Ack
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="p-3 border-t border-border">
        <Button variant="ghost" size="sm" fullWidth iconName="ExternalLink" iconPosition="right" iconSize={14}>
          View All Alerts
        </Button>
      </div>
    </div>
  );
};

export default AlertsFeed;