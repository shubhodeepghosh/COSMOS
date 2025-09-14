import React, { useState, useEffect, useRef } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const VoiceCommandInterface = ({ onCommand }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [lastCommand, setLastCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [isPanelVisible, setIsPanelVisible] = useState(false);
  const panelRef = useRef(null);

  // Mock voice commands for demonstration
  const mockCommands = [
    "Show train T001 status",
    "Display maintenance schedule",
    "Zoom to Aluva station",
    "Show all active trains",
    "Display health monitoring",
    "Show blockchain logs",
    "Reset camera view",
    "Hide all panels",
  ];

  useEffect(() => {
    // Check if Web Speech API is supported
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      setIsSupported(true);
    }

    // Mock command history
    setCommandHistory([
      {
        command: "Show train T003 status",
        timestamp: new Date(Date.now() - 300000),
        success: true,
      },
      {
        command: "Display maintenance data",
        timestamp: new Date(Date.now() - 600000),
        success: true,
      },
      {
        command: "Zoom to MG Road station",
        timestamp: new Date(Date.now() - 900000),
        success: false,
      },
    ]);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setIsPanelVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [panelRef]);

  const startListening = () => {
    if (!isSupported) {
      alert("Voice recognition is not supported in your browser");
      return;
    }

    setIsListening(true);
    setTranscript("Listening...");

    // Simulate voice recognition for demo
    setTimeout(() => {
      const randomCommand =
        mockCommands[Math.floor(Math.random() * mockCommands.length)];
      setTranscript(randomCommand);
      setLastCommand(randomCommand);

      // Add to command history
      const newCommand = {
        command: randomCommand,
        timestamp: new Date(),
        success: true,
      };
      setCommandHistory((prev) => [newCommand, ...prev.slice(0, 9)]);

      // Execute command
      if (onCommand) {
        onCommand(randomCommand);
      }

      setIsListening(false);
      setTimeout(() => {
        setTranscript("");
      }, 3000);
    }, 2000);
  };

  const stopListening = () => {
    setIsListening(false);
    setTranscript("");
  };

  const executeCommand = (command) => {
    setLastCommand(command);
    if (onCommand) {
      onCommand(command);
    }

    const newCommand = {
      command: command,
      timestamp: new Date(),
      success: true,
    };
    setCommandHistory((prev) => [newCommand, ...prev.slice(0, 9)]);
  };

  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
      {/* Voice Command Button */}
      <div className="relative">
        <Button
          variant={isListening ? "destructive" : "default"}
          size="icon"
          onClick={isListening ? stopListening : startListening}
          className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
            isListening ? "animate-pulse status-glow" : "hover:scale-110"
          }`}
        >
          <Icon name={isListening ? "MicOff" : "Mic"} size={24} color="white" />
        </Button>

        {/* Voice Status Indicator */}
        {transcript && (
          <div className="absolute bottom-16 right-0 bg-card border border-border rounded-lg p-3 shadow-lg min-w-64 max-w-80 animate-fade-in z-50">
            <div className="flex items-center space-x-2 mb-2">
              <Icon
                name={isListening ? "Mic" : "MessageSquare"}
                size={16}
                className={
                  isListening ? "text-error animate-pulse" : "text-success"
                }
              />
              <span className="text-sm font-medium text-foreground">
                {isListening ? "Listening..." : "Command Recognized"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{transcript}</p>
          </div>
        )}
      </div>

      {/* Panel Toggle Button */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsPanelVisible(!isPanelVisible)}
        className="w-10 h-10 rounded-full shadow-lg hover:scale-110 transition-transform"
      >
        <Icon name="History" size={20} />
      </Button>

      {/* Command History Panel */}
      {isPanelVisible && (
        <div
          ref={panelRef}
          className="bg-card border border-border rounded-lg shadow-lg w-80 max-h-96 overflow-hidden animate-slide-in-right"
        >
          <div className="p-3 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="History" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Voice Commands
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsPanelVisible(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto scrollbar-thin">
            {/* Quick Commands */}
            <div className="p-3 border-b border-border">
              <h4 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                Quick Commands
              </h4>
              <div className="space-y-1">
                {mockCommands.slice(0, 4).map((command, index) => (
                  <button
                    key={index}
                    onClick={() => executeCommand(command)}
                    className="w-full text-left text-xs text-foreground hover:text-primary hover:bg-muted/50 p-2 rounded transition-colors"
                  >
                    "{command}"
                  </button>
                ))}
              </div>
            </div>

            {/* Command History */}
            <div className="p-3">
              <h4 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                Recent History
              </h4>
              <div className="space-y-2">
                {commandHistory.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-2 p-2 rounded hover:bg-muted/30"
                  >
                    <Icon
                      name={item.success ? "CheckCircle" : "XCircle"}
                      size={12}
                      className={item.success ? "text-success" : "text-error"}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground truncate">
                        "{item.command}"
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatTimestamp(item.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 border-t border-border bg-muted/30">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Voice: {isSupported ? "Enabled" : "Not Supported"}</span>
              <span>Commands: {commandHistory.length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceCommandInterface;
