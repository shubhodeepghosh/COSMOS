import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrainStatusTable = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [expandedRow, setExpandedRow] = useState(null);

  const mockTrainData = [
    {
      id: "MET-001",
      route: "Blue Line",
      status: "ready",
      location: "Aluva Station",
      nextService: "14:30",
      passengers: 245,
      lastMaintenance: "12/09/2025",
      fuelLevel: 85,
      driver: "Rajesh Kumar"
    },
    {
      id: "MET-002", 
      route: "Green Line",
      status: "standby",
      location: "Ernakulam South",
      nextService: "15:00",
      passengers: 0,
      lastMaintenance: "10/09/2025",
      fuelLevel: 92,
      driver: "Priya Nair"
    },
    {
      id: "MET-003",
      route: "Blue Line", 
      status: "maintenance",
      location: "Depot A",
      nextService: "16:45",
      passengers: 0,
      lastMaintenance: "13/09/2025",
      fuelLevel: 45,
      driver: "Unassigned"
    },
    {
      id: "MET-004",
      route: "Green Line",
      status: "ready",
      location: "Kaloor Station",
      nextService: "14:45",
      passengers: 189,
      lastMaintenance: "11/09/2025",
      fuelLevel: 78,
      driver: "Suresh Menon"
    },
    {
      id: "MET-005",
      route: "Blue Line",
      status: "ready", 
      location: "MG Road",
      nextService: "15:15",
      passengers: 312,
      lastMaintenance: "09/09/2025",
      fuelLevel: 88,
      driver: "Lakshmi Pillai"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'ready': return 'text-success';
      case 'standby': return 'text-warning';
      case 'maintenance': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ready': return 'CheckCircle';
      case 'standby': return 'Clock';
      case 'maintenance': return 'Wrench';
      default: return 'Circle';
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'ready':
        return `${baseClasses} bg-success/10 text-success status-glow`;
      case 'standby':
        return `${baseClasses} bg-warning/10 text-warning`;
      case 'maintenance':
        return `${baseClasses} bg-error/10 text-error`;
      default:
        return `${baseClasses} bg-muted text-muted-foreground`;
    }
  };

  const filteredData = selectedFilter === 'all' 
    ? mockTrainData 
    : mockTrainData?.filter(train => train?.status === selectedFilter);

  const statusCounts = {
    all: mockTrainData?.length,
    ready: mockTrainData?.filter(t => t?.status === 'ready')?.length,
    standby: mockTrainData?.filter(t => t?.status === 'standby')?.length,
    maintenance: mockTrainData?.filter(t => t?.status === 'maintenance')?.length
  };

  return (
    <div className="bg-card border border-border rounded-lg elevation-2">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">Fleet Status</h2>
          <div className="text-sm text-muted-foreground">
            Last updated: {new Date()?.toLocaleTimeString('en-IN')}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {[
            { key: 'all', label: 'All Trains', count: statusCounts?.all },
            { key: 'ready', label: 'Ready', count: statusCounts?.ready },
            { key: 'standby', label: 'Standby', count: statusCounts?.standby },
            { key: 'maintenance', label: 'Maintenance', count: statusCounts?.maintenance }
          ]?.map((filter) => (
            <Button
              key={filter?.key}
              variant={selectedFilter === filter?.key ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedFilter(filter?.key)}
              className="transition-smooth"
            >
              {filter?.label} ({filter?.count})
            </Button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Train ID</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Route</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Location</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Next Service</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Passengers</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData?.map((train, index) => (
              <React.Fragment key={train?.id}>
                <tr className="border-b border-border hover:bg-muted/30 transition-smooth">
                  <td className="p-4">
                    <div className="font-medium text-foreground">{train?.id}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-foreground">{train?.route}</div>
                  </td>
                  <td className="p-4">
                    <div className={getStatusBadge(train?.status)}>
                      <Icon name={getStatusIcon(train?.status)} size={12} />
                      <span className="capitalize">{train?.status}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-foreground">{train?.location}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-foreground">{train?.nextService}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-foreground">{train?.passengers?.toLocaleString('en-IN')}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpandedRow(expandedRow === index ? null : index)}
                        iconName={expandedRow === index ? "ChevronUp" : "ChevronDown"}
                        iconPosition="right"
                        iconSize={14}
                      >
                        Details
                      </Button>
                    </div>
                  </td>
                </tr>
                
                {expandedRow === index && (
                  <tr className="bg-muted/20">
                    <td colSpan="7" className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-muted-foreground">Driver:</span>
                          <div className="text-foreground">{train?.driver}</div>
                        </div>
                        <div>
                          <span className="font-medium text-muted-foreground">Last Maintenance:</span>
                          <div className="text-foreground">{train?.lastMaintenance}</div>
                        </div>
                        <div>
                          <span className="font-medium text-muted-foreground">Fuel Level:</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-500 ${
                                  train?.fuelLevel > 70 ? 'bg-success' :
                                  train?.fuelLevel > 30 ? 'bg-warning' : 'bg-error'
                                }`}
                                style={{ width: `${train?.fuelLevel}%` }}
                              />
                            </div>
                            <span className="text-foreground">{train?.fuelLevel}%</span>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrainStatusTable;