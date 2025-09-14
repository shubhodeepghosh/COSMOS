import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const DataComparisonTool = ({ isVisible, onClose }) => {
  const [comparisonType, setComparisonType] = useState('lines');
  const [selectedPeriods, setSelectedPeriods] = useState(['current', 'previous']);
  const [selectedMetric, setSelectedMetric] = useState('mileage');

  const comparisonTypeOptions = [
    { value: 'lines', label: 'Compare Lines' },
    { value: 'periods', label: 'Compare Time Periods' },
    { value: 'metrics', label: 'Compare Metrics' }
  ];

  const periodOptions = [
    { value: 'current', label: 'Current Week' },
    { value: 'previous', label: 'Previous Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' }
  ];

  const metricOptions = [
    { value: 'mileage', label: 'Daily Mileage' },
    { value: 'energy', label: 'Energy Consumption' },
    { value: 'cost', label: 'Operational Cost' },
    { value: 'efficiency', label: 'Efficiency Score' }
  ];

  // Mock comparison data
  const comparisonData = [
    {
      category: 'Red Line',
      current: 3200,
      previous: 2950,
      target: 3100,
      improvement: 8.5
    },
    {
      category: 'Blue Line',
      current: 3150,
      previous: 3300,
      target: 3200,
      improvement: -4.5
    },
    {
      category: 'Green Line',
      current: 3050,
      previous: 2800,
      target: 3000,
      improvement: 8.9
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 elevation-3">
          <h4 className="font-medium text-card-foreground mb-2">{label}</h4>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4 mb-1">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-sm text-muted-foreground">{entry?.name}</span>
              </div>
              <span className="text-sm font-medium text-card-foreground">
                {entry?.value?.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg border border-border elevation-4 w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-card-foreground flex items-center space-x-2">
              <Icon name="BarChart3" size={24} className="text-primary" />
              <span>Data Comparison Tool</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Compare performance across different dimensions
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)] scrollbar-thin">
          {/* Comparison Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Select
              label="Comparison Type"
              options={comparisonTypeOptions}
              value={comparisonType}
              onChange={setComparisonType}
            />
            
            <Select
              label="Time Period"
              options={periodOptions}
              value={selectedPeriods?.[0]}
              onChange={(value) => setSelectedPeriods([value, selectedPeriods?.[1]])}
            />
            
            <Select
              label="Metric"
              options={metricOptions}
              value={selectedMetric}
              onChange={setSelectedMetric}
            />
          </div>

          {/* Comparison Chart */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="category" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="current" name="Current Period" fill="#1e3a8a" radius={[2, 2, 0, 0]} />
                <Bar dataKey="previous" name="Previous Period" fill="#6b7280" radius={[2, 2, 0, 0]} />
                <Bar dataKey="target" name="Target" fill="#fbbf24" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Comparison Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {comparisonData?.map((item, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-card-foreground">{item?.category}</h4>
                  <div className={`flex items-center space-x-1 ${
                    item?.improvement > 0 ? 'text-success' : 'text-error'
                  }`}>
                    <Icon 
                      name={item?.improvement > 0 ? "TrendingUp" : "TrendingDown"} 
                      size={14} 
                    />
                    <span className="text-sm font-medium">
                      {Math.abs(item?.improvement)}%
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current:</span>
                    <span className="font-medium">{item?.current?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Previous:</span>
                    <span className="font-medium">{item?.previous?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Target:</span>
                    <span className="font-medium text-warning">{item?.target?.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        item?.current >= item?.target ? 'bg-success' : 'bg-warning'
                      }`}
                      style={{ width: `${Math.min((item?.current / item?.target) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 text-center">
                    {((item?.current / item?.target) * 100)?.toFixed(1)}% of target
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Insights Panel */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Lightbulb" size={20} className="text-primary" />
              <h4 className="font-medium text-card-foreground">Key Insights</h4>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-start space-x-2">
                <Icon name="ArrowRight" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Red Line and Green Line showing consistent improvement over previous period
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <Icon name="ArrowRight" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Blue Line requires attention - 4.5% decline in performance metrics
                </span>
              </div>
              <div className="flex items-start space-x-2">
                <Icon name="ArrowRight" size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Overall system performance is 2.3% above target with room for optimization
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            variant="default"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export Comparison
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DataComparisonTool;