import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Header from "../../components/ui/Header";
import BreadcrumbTrail from "../../components/ui/BreadcrumbTrail";
import ThreeDViewport from "./components/ThreeDViewport";
import HealthMonitoringPanel from "./components/HealthMonitoringPanel";
import PredictiveMaintenancePanel from "./components/PredictiveMaintenancePanel";
import BlockchainLogsPanel from "./components/BlockchainLogsPanel";
import VoiceCommandInterface from "./components/VoiceCommandInterface";
import ControlPanel from "./components/ControlPanel";
import Icon from "../../components/AppIcon";
import Button from "../../components/ui/Button";

const DigitalTwinInterface = () => {
  const [selectedTrain, setSelectedTrain] = useState("T001");
  const [selectedStation, setSelectedStation] = useState(null);
  const [panelVisibility, setPanelVisibility] = useState({
    health: true,
    maintenance: false,
    blockchain: false,
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("EN");

  // Language content
  const content = {
    EN: {
      title: "Digital Twin Interface - AI Metro OS",
      pageTitle: "Digital Twin Interface",
      description:
        "Immersive 3D visualization and monitoring of Kochi Metro network",
      loadingText: "Initializing 3D Environment...",
      networkStatus: "Network Status: Online",
      lastUpdate: "Last Update",
      trainSelected: "Train Selected",
      stationSelected: "Station Selected",
      voiceEnabled: "Voice Commands Enabled",
    },
    HI: {
      title: "डिजिटल ट्विन इंटरफेस - AI मेट्रो OS",
      pageTitle: "डिजिटल ट्विन इंटरफेस",
      description:
        "कोच्चि मेट्रो नेटवर्क का इमर्सिव 3D विज़ुअलाइज़ेशन और मॉनिटरिंग",
      loadingText: "3D वातावरण प्रारंभ हो रहा है...",
      networkStatus: "नेटवर्क स्थिति: ऑनलाइन",
      lastUpdate: "अंतिम अपडेट",
      trainSelected: "ट्रेन चयनित",
      stationSelected: "स्टेशन चयनित",
      voiceEnabled: "वॉयस कमांड सक्षम",
    },
    ML: {
      title: "ഡിജിറ്റൽ ട്വിൻ ഇന്റർഫേസ് - AI മെട്രോ OS",
      pageTitle: "ഡിജിറ്റൽ ട്വിൻ ഇന്റർഫേസ്",
      description:
        "കൊച്ചി മെട്രോ നെറ്റ്‌വർക്കിന്റെ ഇമ്മേഴ്‌സീവ് 3D വിഷ്വലൈസേഷനും മോണിറ്ററിംഗും",
      loadingText: "3D പരിസ്ഥിതി ആരംഭിക്കുന്നു...",
      networkStatus: "നെറ്റ്‌വർക്ക് നില: ഓൺലൈൻ",
      lastUpdate: "അവസാന അപ്‌ഡേറ്റ്",
      trainSelected: "ട്രെയിൻ തിരഞ്ഞെടുത്തു",
      stationSelected: "സ്റ്റേഷൻ തിരഞ്ഞെടുത്തു",
      voiceEnabled: "വോയ്‌സ് കമാൻഡുകൾ പ്രവർത്തനക്ഷമം",
    },
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem("preferred-language");
    if (savedLanguage && ["EN", "HI", "ML"].includes(savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const handleTrainClick = (trainId) => {
    setSelectedTrain(trainId);
    setSelectedStation(null);
  };

  const handleStationClick = (stationName) => {
    setSelectedStation(stationName);
    setSelectedTrain(null);
  };

  const handlePanelToggle = (panelId, isVisible) => {
    setPanelVisibility((prev) => ({
      ...prev,
      [panelId]: isVisible,
    }));
  };

  const handleVoiceCommand = (command) => {
    const lowerCommand = command.toLowerCase();

    if (lowerCommand.includes("train t001")) {
      setSelectedTrain("T001");
    } else if (lowerCommand.includes("train t002")) {
      setSelectedTrain("T002");
    } else if (lowerCommand.includes("train t003")) {
      setSelectedTrain("T003");
    } else if (lowerCommand.includes("train t004")) {
      setSelectedTrain("T004");
    } else if (lowerCommand.includes("maintenance")) {
      setPanelVisibility((prev) => ({ ...prev, maintenance: true }));
    } else if (lowerCommand.includes("health")) {
      setPanelVisibility((prev) => ({ ...prev, health: true }));
    } else if (lowerCommand.includes("blockchain")) {
      setPanelVisibility((prev) => ({ ...prev, blockchain: true }));
    } else if (lowerCommand.includes("hide all")) {
      setPanelVisibility((prev) => ({
        ...prev,
        health: false,
        maintenance: false,
        blockchain: false,
      }));
    } else if (lowerCommand.includes("show all")) {
      setPanelVisibility((prev) => ({
        ...prev,
        health: true,
        maintenance: true,
        blockchain: true,
      }));
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const currentContent = content[currentLanguage];

  return (
    <>
      <Helmet>
        <title>{currentContent.title}</title>
        <meta name="description" content={currentContent.description} />
      </Helmet>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <BreadcrumbTrail />

        {/* Status Bar */}
        <div className="bg-card border-b border-border px-6 py-2 flex-shrink-0">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full status-glow"></div>
                <span className="text-foreground">
                  {currentContent.networkStatus}
                </span>
              </div>
              {selectedTrain && (
                <div className="flex items-center space-x-2">
                  <Icon name="Train" size={14} className="text-primary" />
                  <span className="text-foreground">
                    {currentContent.trainSelected}:{" "}
                    <span className="font-semibold">{selectedTrain}</span>
                  </span>
                </div>
              )}
              {selectedStation && (
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={14} className="text-accent" />
                  <span className="text-foreground">
                    {currentContent.stationSelected}:{" "}
                    <span className="font-semibold">{selectedStation}</span>
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-muted-foreground hidden sm:block">
                {currentContent.lastUpdate}:{" "}
                {new Date().toLocaleTimeString("en-IN")}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleFullscreen}
                iconName={isFullscreen ? "Minimize" : "Maximize"}
                iconPosition="left"
                iconSize={14}
              >
                {isFullscreen ? "Exit" : "Fullscreen"}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content Area: Using a flexible grid layout */}
        <div className="relative flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6 overflow-hidden">
          {/* Left Column: Control Panel */}
          <div className="md:col-span-1 pointer-events-auto">
            <ControlPanel
              onViewChange={() => {}}
              onTogglePanel={handlePanelToggle}
              panelVisibility={panelVisibility}
              selectedTrain={selectedTrain}
              onTrainSelect={setSelectedTrain}
            />
          </div>

          {/* Center Column: 3D Viewport */}
          <div className="relative md:col-span-2 lg:col-span-3 xl:col-span-3">
            <ThreeDViewport
              onTrainClick={handleTrainClick}
              onStationClick={handleStationClick}
            />
          </div>

          {/* Right Column: Dynamic Panels */}
          <div className="md:col-span-1 flex flex-col space-y-4 pointer-events-auto overflow-y-auto scrollbar-thin">
            {panelVisibility.health && (
              <HealthMonitoringPanel selectedTrain={selectedTrain} />
            )}
            {panelVisibility.maintenance && (
              <PredictiveMaintenancePanel selectedTrain={selectedTrain} />
            )}
            {panelVisibility.blockchain && <BlockchainLogsPanel />}
          </div>
        </div>

        {/* Fixed Position Elements */}
        <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
          <VoiceCommandInterface onCommand={handleVoiceCommand} />
        </div>
      </div>
    </>
  );
};

export default DigitalTwinInterface;
