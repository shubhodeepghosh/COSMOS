import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../AppIcon";
import Button from "./Button";

const Header = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("EN");
  const [alertCount, setAlertCount] = useState(3);

  const userMenuRef = useRef(null);
  const languageMenuRef = useRef(null);
  const alertsRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { label: "Dashboard", path: "/operational-dashboard", icon: "BarChart3" },
    { label: "Analytics", path: "/analytics-hub", icon: "TrendingUp" },
    { label: "Simulator", path: "/what-if-simulator", icon: "Zap" },
    { label: "Digital Twin", path: "/digital-twin-interface", icon: "Box" },
  ];

  const languages = [
    { code: "EN", label: "English", flag: "🇺🇸" },
    { code: "HI", label: "हिंदी", flag: "🇮🇳" },
    { code: "ML", label: "മലയാളം", flag: "🇮🇳" },
  ];

  const mockAlerts = [
    {
      id: 1,
      type: "warning",
      message: "Track maintenance scheduled for Line 2",
      time: "2 min ago",
    },
    {
      id: 2,
      type: "success",
      message: "System backup completed successfully",
      time: "15 min ago",
    },
    {
      id: 3,
      type: "error",
      message: "Signal anomaly detected at Station 7",
      time: "1 hour ago",
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userMenuRef?.current &&
        !userMenuRef?.current?.contains(event?.target)
      ) {
        setIsUserMenuOpen(false);
      }
      if (
        languageMenuRef?.current &&
        !languageMenuRef?.current?.contains(event?.target)
      ) {
        setIsLanguageMenuOpen(false);
      }
      if (alertsRef?.current && !alertsRef?.current?.contains(event?.target)) {
        setIsAlertsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language?.code);
    setIsLanguageMenuOpen(false);
    localStorage.setItem("preferred-language", language?.code);
  };

  const handleLogout = () => {
    setIsUserMenuOpen(false);
    navigate("/login-authentication");
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "warning":
        return "AlertTriangle";
      case "error":
        return "AlertCircle";
      case "success":
        return "CheckCircle";
      default:
        return "Info";
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case "warning":
        return "text-warning";
      case "error":
        return "text-error";
      case "success":
        return "text-success";
      default:
        return "text-primary";
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-card border-b border-border elevation-2">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Train" size={20} color="white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-semibold text-foreground">COSMOS</h1>
              <span className="text-xs text-muted-foreground">
                Operations Control
              </span>
            </div>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <Button
                key={item?.path}
                variant={isActive ? "default" : "ghost"}
                onClick={() => handleNavigation(item?.path)}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={16}
                className="transition-smooth"
              >
                {item?.label}
              </Button>
            );
          })}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Alerts Indicator */}
          <div className="relative" ref={alertsRef}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsAlertsOpen(!isAlertsOpen)}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {alertCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center status-glow">
                  {alertCount}
                </span>
              )}
            </Button>

            {isAlertsOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg elevation-3 animate-slide-down">
                <div className="p-4 border-b border-border">
                  <h3 className="font-medium text-popover-foreground">
                    System Alerts
                  </h3>
                </div>
                <div className="max-h-64 overflow-y-auto scrollbar-thin">
                  {mockAlerts?.map((alert) => (
                    <div
                      key={alert?.id}
                      className="p-4 border-b border-border last:border-b-0 hover:bg-muted transition-smooth"
                    >
                      <div className="flex items-start space-x-3">
                        <Icon
                          name={getAlertIcon(alert?.type)}
                          size={16}
                          className={getAlertColor(alert?.type)}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-popover-foreground">
                            {alert?.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {alert?.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-border">
                  <Button variant="ghost" size="sm" fullWidth>
                    View All Alerts
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Language Toggle */}
          <div className="relative" ref={languageMenuRef}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
              iconName="Globe"
              iconPosition="left"
              iconSize={16}
            >
              {currentLanguage}
            </Button>

            {isLanguageMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg elevation-3 animate-slide-down">
                {languages?.map((language) => (
                  <button
                    key={language?.code}
                    onClick={() => handleLanguageChange(language)}
                    className={`w-full px-4 py-3 text-left hover:bg-muted transition-smooth flex items-center space-x-3 ${
                      currentLanguage === language?.code ? "bg-muted" : ""
                    }`}
                  >
                    <span className="text-lg">{language?.flag}</span>
                    <div>
                      <div className="text-sm font-medium text-popover-foreground">
                        {language?.label}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {language?.code}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative" ref={userMenuRef}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium text-foreground">
                  Admin User
                </div>
                <div className="text-xs text-muted-foreground">
                  System Administrator
                </div>
              </div>
              <Icon name="ChevronDown" size={16} />
            </Button>

            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-lg elevation-3 animate-slide-down">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="User" size={20} color="white" />
                    </div>
                    <div>
                      <div className="font-medium text-popover-foreground">
                        Admin User
                      </div>
                      <div className="text-sm text-muted-foreground">
                        admin@metroos.gov.in
                      </div>
                      <div className="text-xs text-success flex items-center mt-1">
                        <Icon name="Shield" size={12} className="mr-1" />
                        Authenticated
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-2">
                  <button className="w-full px-3 py-2 text-left hover:bg-muted rounded-md transition-smooth flex items-center space-x-3">
                    <Icon name="Settings" size={16} />
                    <span className="text-sm text-popover-foreground">
                      Settings
                    </span>
                  </button>
                  <button className="w-full px-3 py-2 text-left hover:bg-muted rounded-md transition-smooth flex items-center space-x-3">
                    <Icon name="HelpCircle" size={16} />
                    <span className="text-sm text-popover-foreground">
                      Help & Support
                    </span>
                  </button>
                  <button className="w-full px-3 py-2 text-left hover:bg-muted rounded-md transition-smooth flex items-center space-x-3">
                    <Icon name="FileText" size={16} />
                    <span className="text-sm text-popover-foreground">
                      Documentation
                    </span>
                  </button>
                </div>

                <div className="p-2 border-t border-border">
                  <button
                    onClick={handleLogout}
                    className="w-full px-3 py-2 text-left hover:bg-destructive/10 rounded-md transition-smooth flex items-center space-x-3 text-destructive"
                  >
                    <Icon name="LogOut" size={16} />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
