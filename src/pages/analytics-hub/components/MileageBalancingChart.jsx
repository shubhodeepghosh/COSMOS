import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MileageBalancingChart = ({ selectedFilters, onDataPointClick }) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  // Mock data for mileage balancing with Indian formatting
  const chartData = [
    {
      date: '01/09/2024',
      timestamp: '01 Sep 2024',
      line1: 2850,
      line2: 3200,
      line3: 2950,
      aiCorrected: 3000,
      cost: 45000,
      efficiency: 92.5
    },
    {
      date: '02/09/2024',
      timestamp: '02 Sep 2024',
      line1: 2920,
      line2: 3150,
      line3: 3020,
      aiCorrected: 3030,
      cost: 43500,
      efficiency: 94.2
    },
    {
      date: '03/09/2024',
      timestamp: '03 Sep 2024',
      line1: 3100,
      line2: 3300,
      line3: 2800,
      aiCorrected: 3067,
      cost: 42000,
      efficiency: 95.8
    },
    {
      date: '04/09/2024',
      timestamp: '04 Sep 2024',
      line1: 2980,
      line2: 3250,
      line3: 3150,
      aiCorrected: 3127,
      cost: 41200,
      efficiency: 96.5
    },
    {
      date: '05/09/2024',
      timestamp: '05 Sep 2024',
      line1: 3200,
      line2: 3100,
      line3: 3050,
      aiCorrected: 3117,
      cost: 40800,
      efficiency: 97.1
    },
    {
      date: '06/09/2024',
      timestamp: '06 Sep 2024',
      line1: 3150,
      line2: 3180,
      line3: 3200,
      aiCorrected: 3177,
      cost: 39500,
      efficiency: 98.2
    },
    {
      date: '07/09/2024',
      timestamp: '07 Sep 2024',
      line1: 3300,
      line2: 3220,
      line3: 3100,
      aiCorrected: 3207,
      cost: 38900,
      efficiency: 98.8
    }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setAnimationComplete(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-4 elevation-3 animate-fade-in">
          <h4 className="font-semibold text-card-foreground mb-2">{data?.timestamp}</h4>
          <div className="space-y-2">
            {payload?.map((entry, index) => (
              <div key={index} className="flex items-center justify-between space-x-4">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: entry?.color }}
                  />
                  <span className="text-sm text-muted-foreground">{entry?.name}</span>
                </div>
                <span className="text-sm font-medium text-card-foreground">
                  {entry?.value?.toLocaleString('en-IN')} km
                </span>
              </div>
            ))}
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Daily Cost:</span>
                <span className="text-sm font-medium text-success">₹{data?.cost?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Efficiency:</span>
                <span className="text-sm font-medium text-primary">{data?.efficiency}%</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  const handleDataPointClick = (data) => {
    onDataPointClick(data);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-card-foreground flex items-center space-x-2">
            <Icon name="TrendingUp" size={24} className="text-primary" />
            <span>Mileage Balancing Analysis</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            AI-optimized route distribution across metro lines
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            iconName="ZoomOut"
            iconSize={16}
            disabled={zoomLevel <= 0.5}
          >
            Zoom Out
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetZoom}
            iconName="RotateCcw"
            iconSize={16}
          >
            Reset
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            iconName="ZoomIn"
            iconSize={16}
            disabled={zoomLevel >= 2}
          >
            Zoom In
          </Button>
        </div>
      </div>
      <div className="relative">
        <div 
          className="transition-all duration-500 ease-in-out"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center top' }}
        >
          <ResponsiveContainer width="100%" height={400}>
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              onClick={handleDataPointClick}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickFormatter={(value) => `${(value / 1000)?.toFixed(1)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              <Line
                type="monotone"
                dataKey="line1"
                name="Red Line"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2, fill: '#ffffff' }}
                animationDuration={1000}
                animationBegin={0}
              />
              
              <Line
                type="monotone"
                dataKey="line2"
                name="Blue Line"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2, fill: '#ffffff' }}
                animationDuration={1000}
                animationBegin={200}
              />
              
              <Line
                type="monotone"
                dataKey="line3"
                name="Green Line"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2, fill: '#ffffff' }}
                animationDuration={1000}
                animationBegin={400}
              />
              
              <Line
                type="monotone"
                dataKey="aiCorrected"
                name="AI Optimized"
                stroke="#fbbf24"
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={{ fill: '#fbbf24', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7, stroke: '#fbbf24', strokeWidth: 3, fill: '#ffffff', className: 'status-glow' }}
                animationDuration={1000}
                animationBegin={600}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {!animationComplete && (
          <div className="absolute inset-0 bg-card/80 flex items-center justify-center">
            <div className="flex items-center space-x-3">
              <div className="animate-spin">
                <Icon name="Loader2" size={24} className="text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">Loading analytics...</span>
            </div>
          </div>
        )}
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Avg Daily Mileage</span>
          </div>
          <p className="text-2xl font-bold text-primary mt-2">3,127 km</p>
          <p className="text-xs text-success flex items-center mt-1">
            <Icon name="TrendingUp" size={12} className="mr-1" />
            +5.2% from last week
          </p>
        </div>
        
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="DollarSign" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">Cost Savings</span>
          </div>
          <p className="text-2xl font-bold text-success mt-2">₹6,100</p>
          <p className="text-xs text-success flex items-center mt-1">
            <Icon name="ArrowDown" size={12} className="mr-1" />
            Daily reduction
          </p>
        </div>
        
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={16} className="text-warning" />
            <span className="text-sm font-medium text-foreground">Efficiency</span>
          </div>
          <p className="text-2xl font-bold text-warning mt-2">98.8%</p>
          <p className="text-xs text-success flex items-center mt-1">
            <Icon name="TrendingUp" size={12} className="mr-1" />
            +2.3% optimized
          </p>
        </div>
        
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-error" />
            <span className="text-sm font-medium text-foreground">Prediction Accuracy</span>
          </div>
          <p className="text-2xl font-bold text-error mt-2">94.5%</p>
          <p className="text-xs text-muted-foreground flex items-center mt-1">
            <Icon name="Brain" size={12} className="mr-1" />
            AI Model Score
          </p>
        </div>
      </div>
    </div>
  );
};

export default MileageBalancingChart;