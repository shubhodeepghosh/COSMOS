import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ScenarioForm = ({ onRunSimulation, isLoading }) => {
  const [formData, setFormData] = useState({
    trainId: '',
    scenarioType: '',
    duration: '',
    passengerLoad: '',
    weatherCondition: '',
    maintenanceSchedule: false,
    emergencyProtocol: false,
    peakHourOperation: false
  });

  const trainOptions = [
    { value: 'MET-001', label: 'MET-001 - Blue Line Express' },
    { value: 'MET-002', label: 'MET-002 - Green Line Local' },
    { value: 'MET-003', label: 'MET-003 - Red Line Express' },
    { value: 'MET-004', label: 'MET-004 - Yellow Line Local' },
    { value: 'MET-005', label: 'MET-005 - Purple Line Express' }
  ];

  const scenarioOptions = [
    { value: 'breakdown', label: 'Unscheduled Breakdown' },
    { value: 'delay', label: 'Service Delay Analysis' },
    { value: 'capacity', label: 'Capacity Optimization' },
    { value: 'maintenance', label: 'Maintenance Impact' },
    { value: 'weather', label: 'Weather Disruption' },
    { value: 'emergency', label: 'Emergency Response' }
  ];

  const weatherOptions = [
    { value: 'normal', label: 'Normal Conditions' },
    { value: 'rain', label: 'Heavy Rain' },
    { value: 'fog', label: 'Dense Fog' },
    { value: 'storm', label: 'Thunderstorm' },
    { value: 'heat', label: 'Extreme Heat' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    onRunSimulation(formData);
  };

  const isFormValid = formData?.trainId && formData?.scenarioType && formData?.duration;

  return (
    <div className="bg-card rounded-lg border border-border p-6 elevation-2">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Icon name="Settings" size={20} color="white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Scenario Configuration</h2>
          <p className="text-sm text-muted-foreground">Configure simulation parameters and operational conditions</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Train ID"
            description="Select the train unit for simulation"
            placeholder="Choose train unit"
            options={trainOptions}
            value={formData?.trainId}
            onChange={(value) => handleInputChange('trainId', value)}
            required
            searchable
          />

          <Select
            label="Scenario Type"
            description="Select the type of scenario to simulate"
            placeholder="Choose scenario type"
            options={scenarioOptions}
            value={formData?.scenarioType}
            onChange={(value) => handleInputChange('scenarioType', value)}
            required
          />
        </div>

        {/* Operational Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input
            label="Duration (Hours)"
            type="number"
            placeholder="Enter duration"
            description="Simulation time period"
            value={formData?.duration}
            onChange={(e) => handleInputChange('duration', e?.target?.value)}
            min="1"
            max="24"
            required
          />

          <Input
            label="Passenger Load (%)"
            type="number"
            placeholder="Enter load percentage"
            description="Expected passenger capacity"
            value={formData?.passengerLoad}
            onChange={(e) => handleInputChange('passengerLoad', e?.target?.value)}
            min="0"
            max="150"
          />

          <Select
            label="Weather Condition"
            description="Environmental factors"
            placeholder="Select weather"
            options={weatherOptions}
            value={formData?.weatherCondition}
            onChange={(value) => handleInputChange('weatherCondition', value)}
          />
        </div>

        {/* Advanced Options */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center">
            <Icon name="Sliders" size={18} className="mr-2" />
            Advanced Parameters
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Checkbox
              label="Include Maintenance Schedule"
              description="Factor in planned maintenance windows"
              checked={formData?.maintenanceSchedule}
              onChange={(e) => handleInputChange('maintenanceSchedule', e?.target?.checked)}
            />

            <Checkbox
              label="Emergency Protocol Active"
              description="Simulate emergency response procedures"
              checked={formData?.emergencyProtocol}
              onChange={(e) => handleInputChange('emergencyProtocol', e?.target?.checked)}
            />

            <Checkbox
              label="Peak Hour Operation"
              description="Apply peak hour operational constraints"
              checked={formData?.peakHourOperation}
              onChange={(e) => handleInputChange('peakHourOperation', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-border">
          <div className="flex items-center space-x-4">
            <Button
              type="button"
              variant="ghost"
              iconName="RotateCcw"
              iconPosition="left"
              onClick={() => setFormData({
                trainId: '',
                scenarioType: '',
                duration: '',
                passengerLoad: '',
                weatherCondition: '',
                maintenanceSchedule: false,
                emergencyProtocol: false,
                peakHourOperation: false
              })}
            >
              Reset Form
            </Button>
            
            <Button
              type="button"
              variant="outline"
              iconName="Save"
              iconPosition="left"
            >
              Save Template
            </Button>
          </div>

          <Button
            type="submit"
            variant="default"
            size="lg"
            loading={isLoading}
            disabled={!isFormValid}
            iconName="Play"
            iconPosition="left"
            iconSize={20}
            className="min-w-48 transition-all duration-300 hover:scale-105"
          >
            {isLoading ? 'Running Simulation...' : 'Run Simulation'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ScenarioForm;