import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import MileageBalancingChart from './components/MileageBalancingChart';
import ReasoningPanel from './components/ReasoningPanel';
import FilterControls from './components/FilterControls';
import DataComparisonTool from './components/DataComparisonTool';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AnalyticsHub = () => {
  const [currentLanguage, setCurrentLanguage] = useState('EN');
  const [filters, setFilters] = useState({});
  const [selectedDataPoint, setSelectedDataPoint] = useState(null);
  const [isComparisonToolOpen, setIsComparisonToolOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }

    // Simulate initial data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleDataPointClick = (dataPoint) => {
    setSelectedDataPoint(dataPoint);
  };

  const handleExportData = () => {
    // Mock export functionality
    const exportData = {
      timestamp: new Date()?.toISOString(),
      filters: filters,
      selectedDataPoint: selectedDataPoint,
      language: currentLanguage
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-export-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <BreadcrumbTrail />
          <div className="flex items-center justify-center h-[calc(100vh-120px)]">
            <div className="text-center">
              <div className="animate-spin mb-4">
                <Icon name="Loader2" size={48} className="text-primary mx-auto" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Loading Analytics Hub</h2>
              <p className="text-muted-foreground">Preparing your data visualization...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <BreadcrumbTrail />
        
        <motion.div 
          className="p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center space-x-3">
                <Icon name="TrendingUp" size={32} className="text-primary" />
                <span>Analytics Hub</span>
              </h1>
              <p className="text-muted-foreground mt-2">
                AI-driven insights and performance analysis for metro operations
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => setIsComparisonToolOpen(true)}
                iconName="BarChart3"
                iconPosition="left"
                iconSize={16}
              >
                Compare Data
              </Button>
              <Button
                variant="outline"
                onClick={handleExportData}
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Export Report
              </Button>
              <div className="flex items-center space-x-2 bg-success/10 text-success px-3 py-2 rounded-lg">
                <div className="w-2 h-2 bg-success rounded-full status-glow"></div>
                <span className="text-sm font-medium">Live Data</span>
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <FilterControls 
            onFiltersChange={handleFiltersChange}
            currentFilters={filters}
          />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Main Chart Section */}
            <motion.div 
              className="xl:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <MileageBalancingChart 
                selectedFilters={filters}
                onDataPointClick={handleDataPointClick}
              />
            </motion.div>

            {/* Reasoning Panel */}
            <motion.div 
              className="xl:col-span-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <ReasoningPanel selectedData={selectedDataPoint} />
            </motion.div>
          </div>

          {/* Additional Analytics Cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="bg-card rounded-lg border border-border p-6 elevation-1">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Activity" size={24} className="text-primary" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">98.7%</div>
                  <div className="text-xs text-success flex items-center justify-end">
                    <Icon name="TrendingUp" size={12} className="mr-1" />
                    +2.1%
                  </div>
                </div>
              </div>
              <h3 className="font-medium text-card-foreground mb-1">System Uptime</h3>
              <p className="text-sm text-muted-foreground">Last 30 days average</p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 elevation-1">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="DollarSign" size={24} className="text-success" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-success">₹2.3L</div>
                  <div className="text-xs text-success flex items-center justify-end">
                    <Icon name="ArrowDown" size={12} className="mr-1" />
                    -15%
                  </div>
                </div>
              </div>
              <h3 className="font-medium text-card-foreground mb-1">Cost Savings</h3>
              <p className="text-sm text-muted-foreground">Monthly optimization</p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 elevation-1">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={24} className="text-warning" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-warning">94.5%</div>
                  <div className="text-xs text-success flex items-center justify-end">
                    <Icon name="TrendingUp" size={12} className="mr-1" />
                    +3.2%
                  </div>
                </div>
              </div>
              <h3 className="font-medium text-card-foreground mb-1">AI Accuracy</h3>
              <p className="text-sm text-muted-foreground">Prediction model score</p>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 elevation-1">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-error/10 rounded-lg flex items-center justify-center">
                  <Icon name="AlertTriangle" size={24} className="text-error" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-error">3</div>
                  <div className="text-xs text-error flex items-center justify-end">
                    <Icon name="AlertCircle" size={12} className="mr-1" />
                    Active
                  </div>
                </div>
              </div>
              <h3 className="font-medium text-card-foreground mb-1">Critical Alerts</h3>
              <p className="text-sm text-muted-foreground">Requiring attention</p>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div 
            className="mt-8 bg-card rounded-lg border border-border p-6 elevation-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h3 className="font-semibold text-card-foreground mb-4 flex items-center space-x-2">
              <Icon name="Zap" size={20} className="text-primary" />
              <span>Quick Actions</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="outline"
                fullWidth
                iconName="Play"
                iconPosition="left"
                iconSize={16}
                className="justify-start"
              >
                Run Simulation
              </Button>
              <Button
                variant="outline"
                fullWidth
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={16}
                className="justify-start"
              >
                Refresh Data
              </Button>
              <Button
                variant="outline"
                fullWidth
                iconName="Settings"
                iconPosition="left"
                iconSize={16}
                className="justify-start"
              >
                Configure Alerts
              </Button>
              <Button
                variant="outline"
                fullWidth
                iconName="FileText"
                iconPosition="left"
                iconSize={16}
                className="justify-start"
              >
                Generate Report
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Data Comparison Tool Modal */}
        <DataComparisonTool 
          isVisible={isComparisonToolOpen}
          onClose={() => setIsComparisonToolOpen(false)}
        />
      </div>
    </div>
  );
};

export default AnalyticsHub;