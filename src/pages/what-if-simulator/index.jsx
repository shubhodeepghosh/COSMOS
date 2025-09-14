import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Icon from '../../components/AppIcon';
import ScenarioForm from './components/ScenarioForm';
import SimulationResults from './components/SimulationResults';
import ScenarioTemplates from './components/ScenarioTemplates';
import SimulationHistory from './components/SimulationHistory';

const WhatIfSimulator = () => {
  const [activeTab, setActiveTab] = useState('simulator');
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);
  const [simulationResults, setSimulationResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('EN');

  // Mock simulation data
  const mockResults = {
    riskLevel: 'High',
    estimatedPenalty: 250000,
    impactDuration: '4.5',
    risks: [
      {
        title: 'Unscheduled Service Interruption',
        description: 'Complete service halt on affected line segment causing passenger stranding and operational delays.',
        severity: 'high',
        impact: 'Service disruption for 4.5 hours affecting 15,000+ passengers'
      },
      {
        title: 'Revenue Loss & Penalties',
        description: 'Direct revenue loss from service interruption plus regulatory penalties for service level agreement violations.',
        severity: 'high',
        impact: 'Estimated financial impact of ₹2,50,000 including penalties'
      },
      {
        title: 'Passenger Safety Concerns',
        description: 'Risk of overcrowding at stations and potential safety incidents during emergency evacuation procedures.',
        severity: 'medium',
        impact: 'Increased safety monitoring and crowd control measures required'
      },
      {
        title: 'Network Cascading Effects',
        description: 'Delays and disruptions spreading to connecting lines and affecting overall network performance.',
        severity: 'medium',
        impact: 'Secondary delays of 15-30 minutes on connecting services'
      },
      {
        title: 'Maintenance Resource Allocation',
        description: 'Emergency maintenance crew deployment affecting scheduled maintenance activities on other assets.',
        severity: 'low',
        impact: 'Rescheduling of 2-3 planned maintenance activities'
      }
    ]
  };

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const tabs = [
    { id: 'simulator', label: 'Simulator', icon: 'Zap' },
    { id: 'templates', label: 'Templates', icon: 'BookOpen' },
    { id: 'history', label: 'History', icon: 'History' }
  ];

  const handleRunSimulation = async (formData) => {
    setIsSimulationRunning(true);
    setShowResults(false);
    
    // Simulate API call delay
    setTimeout(() => {
      setSimulationResults(mockResults);
      setIsSimulationRunning(false);
      setShowResults(true);
    }, 3000);
  };

  const handleLoadTemplate = (templateParams) => {
    setActiveTab('simulator');
    // Template parameters would be loaded into the form
    // This would typically update form state in the parent component
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <BreadcrumbTrail />
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="pt-20"
      >
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Icon name="Zap" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">What-If Simulator</h1>
                <p className="text-lg text-muted-foreground">
                  Test operational scenarios and assess potential risks through predictive analytics
                </p>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Simulations</p>
                    <p className="text-2xl font-bold text-foreground">1,247</p>
                  </div>
                  <Icon name="BarChart3" size={24} className="text-primary" />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">High Risk Scenarios</p>
                    <p className="text-2xl font-bold text-error">23</p>
                  </div>
                  <Icon name="AlertTriangle" size={24} className="text-error" />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Processing Time</p>
                    <p className="text-2xl font-bold text-foreground">2.3s</p>
                  </div>
                  <Icon name="Clock" size={24} className="text-success" />
                </div>
              </div>

              <div className="bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Cost Savings</p>
                    <p className="text-2xl font-bold text-success">₹45L</p>
                  </div>
                  <Icon name="TrendingUp" size={24} className="text-success" />
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-8 bg-muted p-1 rounded-lg w-fit">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
                  activeTab === tab?.id
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="font-medium">{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === 'simulator' && (
              <motion.div
                key="simulator"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <ScenarioForm 
                  onRunSimulation={handleRunSimulation}
                  isLoading={isSimulationRunning}
                />

                {/* Loading State */}
                {isSimulationRunning && (
                  <div className="bg-card rounded-lg border border-border p-8 text-center">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <div>
                        <h3 className="text-lg font-medium text-foreground">Running Simulation...</h3>
                        <p className="text-sm text-muted-foreground">
                          Analyzing scenario parameters and calculating risk factors
                        </p>
                      </div>
                      <div className="w-full max-w-md bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Results */}
                <SimulationResults 
                  results={simulationResults}
                  isVisible={showResults}
                />
              </motion.div>
            )}

            {activeTab === 'templates' && (
              <motion.div
                key="templates"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ScenarioTemplates onLoadTemplate={handleLoadTemplate} />
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <SimulationHistory />
              </motion.div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-12 bg-muted/50 rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Icon name="Lightbulb" size={24} className="text-accent" />
                <div>
                  <h3 className="font-medium text-foreground">Quick Actions</h3>
                  <p className="text-sm text-muted-foreground">
                    Common simulation tasks and shortcuts
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button className="flex items-center space-x-2 px-4 py-2 bg-card rounded-lg border border-border hover:bg-muted transition-colors">
                  <Icon name="Download" size={16} />
                  <span className="text-sm">Export Templates</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-card rounded-lg border border-border hover:bg-muted transition-colors">
                  <Icon name="Settings" size={16} />
                  <span className="text-sm">Simulation Settings</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-card rounded-lg border border-border hover:bg-muted transition-colors">
                  <Icon name="HelpCircle" size={16} />
                  <span className="text-sm">Help & Docs</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WhatIfSimulator;