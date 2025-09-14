import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const ControlPanel = ({
  onTogglePanel,
  panelVisibility,
  selectedTrain,
  onTrainSelect,
}) => {
  const [activeView, setActiveView] = useState("overview");

  const viewOptions = [
    { id: "overview", label: "Overview", icon: "Eye" },
    { id: "network", label: "Network", icon: "GitBranch" },
    { id: "depot", label: "Depot", icon: "Building" },
    { id: "stations", label: "Stations", icon: "MapPin" },
  ];

  const trainList = [
    { id: "T001", name: "Train T001", status: "active" },
    { id: "T002", name: "Train T002", status: "standby" },
    { id: "T003", name: "Train T003", status: "maintenance" },
    { id: "T004", name: "Train T004", status: "active" },
  ];

  const handleViewChange = (viewId) => {
    setActiveView(viewId);
    // Assuming a view change function exists on the parent
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-success";
      case "standby":
        return "text-warning";
      case "maintenance":
        return "text-error";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return "Play";
      case "standby":
        return "Pause";
      case "maintenance":
        return "Wrench";
      default:
        return "Circle";
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-lg w-80 max-h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} color="white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Control Panel</h3>
            <p className="text-sm text-muted-foreground">
              3D Interface Controls
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="overflow-y-auto scrollbar-thin flex-1">
        {/* View Controls */}
        <div className="p-4 border-b border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">
            Camera Views
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {viewOptions.map((view) => (
              <Button
                key={view.id}
                variant={activeView === view.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleViewChange(view.id)}
                iconName={view.icon}
                iconPosition="left"
                iconSize={14}
                className="justify-start"
              >
                {view.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Panel Visibility Toggles */}
        <div className="p-4 border-b border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">
            Panel Visibility
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={panelVisibility.health ? "default" : "outline"}
              size="sm"
              onClick={() => onTogglePanel("health", !panelVisibility.health)}
              iconName={panelVisibility.health ? "Eye" : "EyeOff"}
              iconPosition="left"
              iconSize={14}
            >
              Health
            </Button>
            <Button
              variant={panelVisibility.maintenance ? "default" : "outline"}
              size="sm"
              onClick={() =>
                onTogglePanel("maintenance", !panelVisibility.maintenance)
              }
              iconName={panelVisibility.maintenance ? "Eye" : "EyeOff"}
              iconPosition="left"
              iconSize={14}
            >
              Maintenance
            </Button>
            <Button
              variant={panelVisibility.blockchain ? "default" : "outline"}
              size="sm"
              onClick={() =>
                onTogglePanel("blockchain", !panelVisibility.blockchain)
              }
              iconName={panelVisibility.blockchain ? "Eye" : "EyeOff"}
              iconPosition="left"
              iconSize={14}
            >
              Blockchain
            </Button>
          </div>
        </div>

        {/* Train Selection */}
        <div className="p-4">
          <h4 className="text-sm font-medium text-foreground mb-3">
            Train Selection
          </h4>
          <div className="space-y-2">
            {trainList.map((train) => (
              <button
                key={train.id}
                onClick={() => onTrainSelect(train.id)}
                className={`w-full p-3 rounded-lg border text-left transition-all ${
                  selectedTrain === train.id
                    ? "bg-primary/10 border-primary/20 ring-2 ring-primary"
                    : "bg-muted/30 border-border hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon
                      name={getStatusIcon(train.status)}
                      size={14}
                      className={getStatusColor(train.status)}
                    />
                    <span className="text-sm font-medium text-foreground">
                      {train.name}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(
                      train.status
                    )} bg-current/10`}
                  >
                    {train.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
