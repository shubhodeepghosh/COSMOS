import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LanguageToggle = ({ currentLanguage, onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'EN', label: 'English', flag: '🇺🇸', nativeLabel: 'English' },
    { code: 'HI', label: 'हिंदी', flag: '🇮🇳', nativeLabel: 'हिंदी' },
    { code: 'ML', label: 'മലയാളം', flag: '🇮🇳', nativeLabel: 'മലയാളം' }
  ];

  const currentLang = languages?.find(lang => lang?.code === currentLanguage) || languages?.[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (language) => {
    onLanguageChange(language?.code);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 min-w-[120px] justify-between"
      >
        <div className="flex items-center space-x-2">
          <span className="text-lg">{currentLang?.flag}</span>
          <span className="text-sm font-medium">{currentLang?.code}</span>
        </div>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </Button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-popover border border-border rounded-lg elevation-3 z-50 animate-slide-down">
          {languages?.map((language) => (
            <button
              key={language?.code}
              onClick={() => handleLanguageSelect(language)}
              className={`w-full px-4 py-3 text-left hover:bg-muted transition-smooth flex items-center space-x-3 first:rounded-t-lg last:rounded-b-lg ${
                currentLanguage === language?.code ? 'bg-muted' : ''
              }`}
            >
              <span className="text-lg">{language?.flag}</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-popover-foreground">
                  {language?.nativeLabel}
                </div>
                <div className="text-xs text-muted-foreground">
                  {language?.label}
                </div>
              </div>
              {currentLanguage === language?.code && (
                <Icon name="Check" size={16} className="text-primary" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageToggle;