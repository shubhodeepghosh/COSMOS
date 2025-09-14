import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const BreadcrumbTrail = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const routeMap = {
    '/operational-dashboard': { label: 'Dashboard', icon: 'BarChart3' },
    '/analytics-hub': { label: 'Analytics Hub', icon: 'TrendingUp' },
    '/what-if-simulator': { label: 'What-If Simulator', icon: 'Zap' },
    '/digital-twin-interface': { label: 'Digital Twin Interface', icon: 'Box' },
    '/login-authentication': { label: 'Authentication', icon: 'Shield' }
  };

  const currentRoute = routeMap?.[location?.pathname];
  
  if (!currentRoute || location?.pathname === '/login-authentication') {
    return null;
  }

  const handleHomeClick = () => {
    navigate('/operational-dashboard');
  };

  const handleBackClick = () => {
    window.history?.back();
  };

  return (
    <div className="bg-background border-b border-border px-6 py-3">
      <div className="flex items-center justify-between">
        <nav className="flex items-center space-x-2 text-sm">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleHomeClick}
            iconName="Home"
            iconPosition="left"
            iconSize={14}
            className="text-muted-foreground hover:text-foreground"
          >
            Home
          </Button>
          
          <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
          
          <div className="flex items-center space-x-2">
            <Icon name={currentRoute?.icon} size={14} className="text-primary" />
            <span className="font-medium text-foreground">{currentRoute?.label}</span>
          </div>
        </nav>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBackClick}
            iconName="ArrowLeft"
            iconPosition="left"
            iconSize={14}
            className="text-muted-foreground hover:text-foreground"
          >
            Back
          </Button>
          
          <div className="text-xs text-muted-foreground">
            Last updated: {new Date()?.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreadcrumbTrail;