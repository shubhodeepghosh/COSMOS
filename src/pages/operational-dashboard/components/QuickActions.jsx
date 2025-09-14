import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const quickActions = [
    {
      id: 'emergency',
      title: 'Emergency Stop',
      description: 'Initiate system-wide emergency protocols',
      icon: 'AlertOctagon',
      color: 'error',
      action: () => console.log('Emergency stop initiated')
    },
    {
      id: 'maintenance',
      title: 'Schedule Maintenance',
      description: 'Plan routine maintenance activities',
      icon: 'Wrench',
      color: 'warning',
      action: () => console.log('Maintenance scheduling opened')
    },
    {
      id: 'dispatch',
      title: 'Dispatch Train',
      description: 'Send available train to service',
      icon: 'Send',
      color: 'success',
      action: () => console.log('Train dispatch initiated')
    },
    {
      id: 'announcement',
      title: 'System Announcement',
      description: 'Broadcast message to all stations',
      icon: 'Megaphone',
      color: 'primary',
      action: () => console.log('Announcement system opened')
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'error':
        return 'bg-error/10 text-error hover:bg-error/20 border-error/20';
      case 'warning':
        return 'bg-warning/10 text-warning hover:bg-warning/20 border-warning/20';
      case 'success':
        return 'bg-success/10 text-success hover:bg-success/20 border-success/20';
      case 'primary':
        return 'bg-primary/10 text-primary hover:bg-primary/20 border-primary/20';
      default:
        return 'bg-muted text-muted-foreground hover:bg-muted/80 border-border';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 elevation-2">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className={`p-4 rounded-lg border transition-all duration-200 text-left hover:elevation-1 ${getColorClasses(action?.color)}`}
          >
            <div className="flex items-center space-x-3 mb-2">
              <Icon name={action?.icon} size={20} />
              <h4 className="font-medium text-sm">{action?.title}</h4>
            </div>
            <p className="text-xs opacity-80">{action?.description}</p>
          </button>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="ghost" size="sm" fullWidth iconName="Settings" iconPosition="left" iconSize={14}>
          Configure Actions
        </Button>
      </div>
    </div>
  );
};

export default QuickActions;