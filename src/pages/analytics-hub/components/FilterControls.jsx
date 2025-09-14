import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const FilterControls = ({ onFiltersChange, currentFilters }) => {
  const [filters, setFilters] = useState({
    trainLines: ['all'],
    dateRange: '7days',
    metrics: ['mileage'],
    customStartDate: '',
    customEndDate: '',
    ...currentFilters
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const trainLineOptions = [
    { value: 'all', label: 'All Lines' },
    { value: 'red', label: 'Red Line (Aluva - Thripunithura)' },
    { value: 'blue', label: 'Blue Line (SN Junction - Thykoodam)' },
    { value: 'green', label: 'Green Line (Petta - Kakkanad)' }
  ];

  const dateRangeOptions = [
    { value: '1day', label: 'Last 24 Hours' },
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 3 Months' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const metricsOptions = [
    { value: 'mileage', label: 'Mileage Distribution' },
    { value: 'energy', label: 'Energy Consumption' },
    { value: 'maintenance', label: 'Maintenance Costs' },
    { value: 'efficiency', label: 'Operational Efficiency' },
    { value: 'passenger', label: 'Passenger Load' }
  ];

  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleReset = () => {
    const defaultFilters = {
      trainLines: ['all'],
      dateRange: '7days',
      metrics: ['mileage'],
      customStartDate: '',
      customEndDate: ''
    };
    setFilters(defaultFilters);
  };

  const handleQuickFilter = (preset) => {
    const presets = {
      performance: {
        trainLines: ['all'],
        dateRange: '7days',
        metrics: ['mileage', 'efficiency']
      },
      costs: {
        trainLines: ['all'],
        dateRange: '30days',
        metrics: ['maintenance', 'energy']
      },
      realtime: {
        trainLines: ['all'],
        dateRange: '1day',
        metrics: ['mileage', 'passenger']
      }
    };
    
    setFilters(prev => ({
      ...prev,
      ...presets?.[preset]
    }));
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 elevation-1 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="font-medium text-card-foreground">Analysis Filters</h3>
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
            {Object.values(filters)?.flat()?.filter(v => v && v !== 'all')?.length} active
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={16}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            iconName="RotateCcw"
            iconSize={14}
          >
            Reset
          </Button>
        </div>
      </div>
      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleQuickFilter('performance')}
          iconName="TrendingUp"
          iconPosition="left"
          iconSize={14}
          className="text-xs"
        >
          Performance View
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleQuickFilter('costs')}
          iconName="DollarSign"
          iconPosition="left"
          iconSize={14}
          className="text-xs"
        >
          Cost Analysis
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleQuickFilter('realtime')}
          iconName="Activity"
          iconPosition="left"
          iconSize={14}
          className="text-xs"
        >
          Real-time View
        </Button>
      </div>
      {/* Main Filters - Always Visible */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Select
          label="Train Lines"
          options={trainLineOptions}
          value={filters?.trainLines?.[0]}
          onChange={(value) => handleFilterChange('trainLines', [value])}
          className="w-full"
        />
        
        <Select
          label="Time Period"
          options={dateRangeOptions}
          value={filters?.dateRange}
          onChange={(value) => handleFilterChange('dateRange', value)}
          className="w-full"
        />
        
        <Select
          label="Primary Metric"
          options={metricsOptions}
          value={filters?.metrics?.[0]}
          onChange={(value) => handleFilterChange('metrics', [value])}
          className="w-full"
        />
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="animate-slide-down space-y-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Additional Metrics"
              options={metricsOptions}
              value=""
              onChange={(value) => {
                if (value && !filters?.metrics?.includes(value)) {
                  handleFilterChange('metrics', [...filters?.metrics, value]);
                }
              }}
              placeholder="Add more metrics..."
              className="w-full"
            />
            
            <div className="flex items-end space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
                iconSize={14}
              >
                Export Data
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Share"
                iconPosition="left"
                iconSize={14}
              >
                Share View
              </Button>
            </div>
          </div>

          {/* Custom Date Range */}
          {filters?.dateRange === 'custom' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
              <Input
                type="date"
                label="Start Date"
                value={filters?.customStartDate}
                onChange={(e) => handleFilterChange('customStartDate', e?.target?.value)}
              />
              <Input
                type="date"
                label="End Date"
                value={filters?.customEndDate}
                onChange={(e) => handleFilterChange('customEndDate', e?.target?.value)}
              />
            </div>
          )}

          {/* Active Metrics Display */}
          {filters?.metrics?.length > 1 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Active Metrics:</span>
              {filters?.metrics?.map((metric) => {
                const option = metricsOptions?.find(opt => opt?.value === metric);
                return (
                  <span
                    key={metric}
                    className="inline-flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs"
                  >
                    <span>{option?.label}</span>
                    <button
                      onClick={() => {
                        if (filters?.metrics?.length > 1) {
                          handleFilterChange('metrics', filters?.metrics?.filter(m => m !== metric));
                        }
                      }}
                      className="hover:text-error"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}
      {/* Filter Summary */}
      <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
        <span>
          Showing data for {filters?.trainLines?.[0] === 'all' ? 'all lines' : `${filters?.trainLines?.length} line(s)`} 
          over {filters?.dateRange === 'custom' ? 'custom period' : dateRangeOptions?.find(opt => opt?.value === filters?.dateRange)?.label?.toLowerCase()}
        </span>
        <span className="flex items-center space-x-1">
          <Icon name="Clock" size={12} />
          <span>Last updated: {new Date()?.toLocaleTimeString('en-IN')}</span>
        </span>
      </div>
    </div>
  );
};

export default FilterControls;