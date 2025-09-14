import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import MetricCard from './components/MetricCard';
import TrainStatusTable from './components/TrainStatusTable';
import AlertsFeed from './components/AlertsFeed';
import QuickActions from './components/QuickActions';
import SystemStatus from './components/SystemStatus';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const OperationalDashboard = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('EN');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }

    // Update timestamp every minute
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const metricData = [
    {
      title: 'Fleet Availability',
      value: '92.0',
      subtitle: '23 of 25 trains operational',
      type: 'fleet',
      trend: 2.1
    },
    {
      title: 'On-Time Performance',
      value: '99.8',
      subtitle: 'Exceeding target by 4.8%',
      type: 'performance',
      trend: 1.2
    },
    {
      title: 'Daily Cost Savings',
      value: '₹15,000',
      subtitle: 'AI optimization benefits',
      type: 'currency',
      trend: 8.5
    }
  ];

  const navigationCards = [
    {
      title: 'Analytics Hub',
      description: 'Advanced performance analytics and AI insights',
      icon: 'TrendingUp',
      path: '/analytics-hub',
      color: 'bg-blue-500'
    },
    {
      title: 'What-If Simulator',
      description: 'Test scenarios and predict outcomes',
      icon: 'Zap',
      path: '/what-if-simulator',
      color: 'bg-purple-500'
    },
    {
      title: 'Digital Twin',
      description: 'Immersive 3D metro system interface',
      icon: 'Box',
      path: '/digital-twin-interface',
      color: 'bg-green-500'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <BreadcrumbTrail />
      <main className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Operational Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Real-time metro operations monitoring and control center
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-muted-foreground">
                  <Icon name="Clock" size={16} className="inline mr-1" />
                  Last updated: {lastUpdated?.toLocaleTimeString('en-IN')}
                </div>
                <Button variant="outline" iconName="RefreshCw" iconSize={16}>
                  Refresh Data
                </Button>
              </div>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {metricData?.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                subtitle={metric?.subtitle}
                type={metric?.type}
                trend={metric?.trend}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            {/* Train Status Table - Takes up 3 columns */}
            <div className="lg:col-span-3">
              <TrainStatusTable />
            </div>
            
            {/* Alerts Feed - Takes up 1 column */}
            <div className="lg:col-span-1">
              <AlertsFeed />
            </div>
          </div>

          {/* Secondary Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <QuickActions />
            <SystemStatus />
          </div>

          {/* Navigation Cards */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Advanced Operations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {navigationCards?.map((card, index) => (
                <button
                  key={index}
                  onClick={() => handleNavigation(card?.path)}
                  className="bg-card border border-border rounded-lg p-6 text-left hover:elevation-3 transition-all duration-300 group"
                >
                  <div className="flex items-center space-x-4 mb-3">
                    <div className={`w-12 h-12 ${card?.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon name={card?.icon} size={24} color="white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {card?.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {card?.description}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium">
                    <span>Access Module</span>
                    <Icon name="ArrowRight" size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Stats */}
          <div className="bg-card border border-border rounded-lg p-6 elevation-1">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-foreground">25</div>
                <div className="text-sm text-muted-foreground">Total Fleet</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">12</div>
                <div className="text-sm text-muted-foreground">Active Routes</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">45,678</div>
                <div className="text-sm text-muted-foreground">Daily Passengers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">99.2%</div>
                <div className="text-sm text-muted-foreground">System Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OperationalDashboard;