import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BlockchainLogsPanel = () => {
  const [logs, setLogs] = useState([]);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isAutoScroll, setIsAutoScroll] = useState(true);

  // Mock blockchain transaction data
  const mockTransactions = [
    {
      id: 1,
      hash: '0x1a2b3c4d5e6f7890abcdef1234567890',
      type: 'authentication',
      user: 'admin@metroos.gov.in',
      action: 'User login verification',
      timestamp: new Date(Date.now() - 30000),
      status: 'confirmed',
      blockNumber: 15847
    },
    {
      id: 2,
      hash: '0x9876543210fedcba0987654321abcdef',
      type: 'maintenance',
      user: 'engineer@metroos.gov.in',
      action: 'Maintenance record updated for Train T003',
      timestamp: new Date(Date.now() - 120000),
      status: 'confirmed',
      blockNumber: 15846
    },
    {
      id: 3,
      hash: '0xabcdef1234567890fedcba0987654321',
      type: 'system',
      user: 'system',
      action: 'Automated health check completed',
      timestamp: new Date(Date.now() - 180000),
      status: 'pending',
      blockNumber: 15845
    },
    {
      id: 4,
      hash: '0x567890abcdef1234567890abcdef1234',
      type: 'access',
      user: 'operator@metroos.gov.in',
      action: 'Digital twin interface accessed',
      timestamp: new Date(Date.now() - 240000),
      status: 'confirmed',
      blockNumber: 15844
    },
    {
      id: 5,
      hash: '0xfedcba0987654321fedcba0987654321',
      type: 'data',
      user: 'system',
      action: 'Real-time sensor data recorded',
      timestamp: new Date(Date.now() - 300000),
      status: 'confirmed',
      blockNumber: 15843
    }
  ];

  useEffect(() => {
    setLogs(mockTransactions);

    // Simulate real-time updates
    const interval = setInterval(() => {
      const newTransaction = {
        id: Date.now(),
        hash: `0x${Math.random()?.toString(16)?.substr(2, 32)}`,
        type: ['authentication', 'maintenance', 'system', 'access', 'data']?.[Math.floor(Math.random() * 5)],
        user: ['system', 'admin@metroos.gov.in', 'engineer@metroos.gov.in']?.[Math.floor(Math.random() * 3)],
        action: [
          'System status updated',
          'User authentication verified',
          'Maintenance log created',
          'Data integrity check passed',
          'Access permission granted'
        ]?.[Math.floor(Math.random() * 5)],
        timestamp: new Date(),
        status: Math.random() > 0.1 ? 'confirmed' : 'pending',
        blockNumber: 15847 + Math.floor(Math.random() * 10)
      };

      setLogs(prevLogs => [newTransaction, ...prevLogs?.slice(0, 19)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getTypeColor = (type) => {
    switch (type) {
      case 'authentication': return 'text-primary';
      case 'maintenance': return 'text-warning';
      case 'system': return 'text-success';
      case 'access': return 'text-accent';
      case 'data': return 'text-secondary';
      default: return 'text-muted-foreground';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'authentication': return 'Shield';
      case 'maintenance': return 'Wrench';
      case 'system': return 'Cpu';
      case 'access': return 'Key';
      case 'data': return 'Database';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-success';
      case 'pending': return 'text-warning';
      case 'failed': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (minutes > 0) {
      return `${minutes}m ago`;
    }
    return `${seconds}s ago`;
  };

  const truncateHash = (hash) => {
    return `${hash?.slice(0, 10)}...${hash?.slice(-8)}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden h-full">
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
              <Icon name="Link" size={20} color="white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Blockchain Logs</h3>
              <p className="text-sm text-muted-foreground">Real-time transaction history</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAutoScroll(!isAutoScroll)}
              iconName={isAutoScroll ? "Pause" : "Play"}
              iconPosition="left"
              iconSize={14}
            >
              {isAutoScroll ? "Pause" : "Resume"}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
            </Button>
          </div>
        </div>
      </div>
      {isExpanded && (
        <div className="h-96 overflow-y-auto scrollbar-thin">
          <div className="p-4 space-y-3">
            {logs?.map((log, index) => (
              <div 
                key={log?.id} 
                className={`p-3 rounded-lg border transition-all duration-300 ${
                  index === 0 && isAutoScroll ? 'bg-primary/5 border-primary/20 animate-pulse' : 'bg-muted/30 border-border'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={getTypeIcon(log?.type)} 
                      size={14} 
                      className={getTypeColor(log?.type)}
                    />
                    <span className="text-xs font-medium text-foreground uppercase tracking-wide">
                      {log?.type}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-medium ${getStatusColor(log?.status)}`}>
                      {log?.status}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(log?.timestamp)}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-foreground mb-2">{log?.action}</p>

                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Hash:</span>
                    <span className="font-mono text-foreground">{truncateHash(log?.hash)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Block:</span>
                    <span className="font-mono text-foreground">#{log?.blockNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">User:</span>
                    <span className="text-foreground">{log?.user}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-border bg-muted/30">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Total Transactions: {logs?.length}</span>
              <span>Network: Kochi Metro Chain</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlockchainLogsPanel;