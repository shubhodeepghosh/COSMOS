import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ title, value, subtitle, type, trend, className = "" }) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      if (type === 'percentage') {
        const targetValue = parseFloat(value);
        let current = 0;
        const increment = targetValue / 50;
        const interval = setInterval(() => {
          current += increment;
          if (current >= targetValue) {
            setAnimatedValue(targetValue);
            clearInterval(interval);
          } else {
            setAnimatedValue(current);
          }
        }, 20);
      } else if (type === 'currency') {
        const targetValue = parseInt(value?.replace(/[₹,]/g, ''));
        let current = 0;
        const increment = targetValue / 50;
        const interval = setInterval(() => {
          current += increment;
          if (current >= targetValue) {
            setAnimatedValue(targetValue);
            clearInterval(interval);
          } else {
            setAnimatedValue(current);
          }
        }, 20);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [value, type]);

  const getIcon = () => {
    switch (type) {
      case 'fleet': return 'Train';
      case 'performance': return 'Clock';
      case 'currency': return 'IndianRupee';
      default: return 'BarChart3';
    }
  };

  const getGlowColor = () => {
    switch (type) {
      case 'fleet': return 'shadow-blue-500/20';
      case 'performance': return 'shadow-green-500/20';
      case 'currency': return 'shadow-amber-500/20';
      default: return 'shadow-primary/20';
    }
  };

  const formatValue = () => {
    if (type === 'percentage') {
      return `${animatedValue?.toFixed(1)}%`;
    } else if (type === 'currency') {
      return `₹${animatedValue?.toLocaleString('en-IN')}`;
    }
    return animatedValue;
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 elevation-2 transition-all duration-500 hover:elevation-3 ${getGlowColor()} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            type === 'fleet' ? 'bg-blue-100 text-blue-600' :
            type === 'performance'? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
          }`}>
            <Icon name={getIcon()} size={24} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          </div>
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-xs ${
            trend > 0 ? 'text-success' : 'text-error'
          }`}>
            <Icon name={trend > 0 ? 'TrendingUp' : 'TrendingDown'} size={14} />
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <div className="text-3xl font-bold text-foreground">
          {formatValue()}
        </div>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
      
      {type === 'fleet' && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Active Trains</span>
            <span className="font-medium text-foreground">23/25</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MetricCard;