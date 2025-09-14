import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SimulationHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const simulationHistory = [
    {
      id: 'SIM-2025-001',
      name: 'Peak Hour Breakdown Analysis',
      scenario: 'Unscheduled Breakdown',
      trainId: 'MET-003',
      date: '13/09/2025',
      time: '14:30',
      duration: '2 hours',
      riskLevel: 'High',
      estimatedPenalty: 250000,
      status: 'completed',
      runBy: 'Admin User'
    },
    {
      id: 'SIM-2025-002',
      name: 'Weather Impact Assessment',
      scenario: 'Weather Disruption',
      trainId: 'MET-001',
      date: '12/09/2025',
      time: '09:15',
      duration: '6 hours',
      riskLevel: 'Medium',
      estimatedPenalty: 150000,
      status: 'completed',
      runBy: 'Operations Manager'
    },
    {
      id: 'SIM-2025-003',
      name: 'Maintenance Window Optimization',
      scenario: 'Maintenance Impact',
      trainId: 'MET-002',
      date: '11/09/2025',
      time: '22:00',
      duration: '4 hours',
      riskLevel: 'Low',
      estimatedPenalty: 50000,
      status: 'completed',
      runBy: 'Maintenance Chief'
    },
    {
      id: 'SIM-2025-004',
      name: 'Emergency Response Drill',
      scenario: 'Emergency Response',
      trainId: 'MET-004',
      date: '10/09/2025',
      time: '16:45',
      duration: '1 hour',
      riskLevel: 'High',
      estimatedPenalty: 300000,
      status: 'completed',
      runBy: 'Safety Officer'
    },
    {
      id: 'SIM-2025-005',
      name: 'Capacity Analysis - Rush Hour',
      scenario: 'Capacity Optimization',
      trainId: 'MET-005',
      date: '09/09/2025',
      time: '08:30',
      duration: '8 hours',
      riskLevel: 'Medium',
      estimatedPenalty: 120000,
      status: 'completed',
      runBy: 'Planning Manager'
    }
  ];

  const getRiskColor = (level) => {
    switch (level) {
      case 'High': return 'text-error';
      case 'Medium': return 'text-warning';
      case 'Low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getRiskBadgeColor = (level) => {
    switch (level) {
      case 'High': return 'bg-error/10 text-error border-error/20';
      case 'Medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'Low': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(amount);
  };

  const filteredHistory = simulationHistory?.filter(sim => {
    const matchesSearch = sim?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         sim?.scenario?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         sim?.trainId?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || 
                         sim?.riskLevel?.toLowerCase() === selectedFilter?.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Icon name="History" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Simulation History</h2>
            <p className="text-sm text-muted-foreground">Previous simulation runs and their results</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
          >
            Export All
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
          >
            Refresh
          </Button>
        </div>
      </div>
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search simulations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full"
          />
        </div>
        
        <div className="flex space-x-2">
          {['all', 'high', 'medium', 'low']?.map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedFilter(filter)}
              className="capitalize"
            >
              {filter === 'all' ? 'All Risks' : `${filter} Risk`}
            </Button>
          ))}
        </div>
      </div>
      {/* History Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Simulation</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Train ID</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date & Time</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Duration</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Risk Level</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Est. Penalty</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Run By</th>
              <th className="text-right py-3 px-4 font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory?.map((simulation, index) => (
              <tr 
                key={simulation?.id} 
                className="border-b border-border hover:bg-muted/50 transition-colors"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <td className="py-4 px-4">
                  <div>
                    <p className="font-medium text-foreground">{simulation?.name}</p>
                    <p className="text-sm text-muted-foreground">{simulation?.scenario}</p>
                    <p className="text-xs text-muted-foreground mt-1">ID: {simulation?.id}</p>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="font-mono text-sm bg-muted px-2 py-1 rounded">
                    {simulation?.trainId}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div>
                    <p className="text-sm text-foreground">{simulation?.date}</p>
                    <p className="text-xs text-muted-foreground">{simulation?.time}</p>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-foreground">{simulation?.duration}</span>
                </td>
                <td className="py-4 px-4">
                  <span className={`text-xs px-2 py-1 rounded-full border ${getRiskBadgeColor(simulation?.riskLevel)}`}>
                    {simulation?.riskLevel}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className={`font-medium ${getRiskColor(simulation?.riskLevel)}`}>
                    {formatCurrency(simulation?.estimatedPenalty)}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-muted-foreground">{simulation?.runBy}</span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      className="w-8 h-8 p-0"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Download"
                      className="w-8 h-8 p-0"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Copy"
                      className="w-8 h-8 p-0"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredHistory?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground mb-2">No simulations found</p>
          <p className="text-sm text-muted-foreground">
            {searchTerm ? 'Try adjusting your search terms' : 'No simulation history available'}
          </p>
        </div>
      )}
      {/* Pagination */}
      {filteredHistory?.length > 0 && (
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing {filteredHistory?.length} of {simulationHistory?.length} simulations
          </p>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              <Icon name="ChevronLeft" size={16} />
            </Button>
            <Button variant="default" size="sm">1</Button>
            <Button variant="outline" size="sm" disabled>
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimulationHistory;