import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const BlockchainVerification = ({ isVerifying, userRole, onVerificationComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [generatedHash, setGeneratedHash] = useState('');
  const [verificationProgress, setVerificationProgress] = useState(0);

  const verificationSteps = [
    { label: 'Initializing blockchain connection', icon: 'Link' },
    { label: 'Generating cryptographic hash', icon: 'Hash' },
    { label: 'Validating user credentials', icon: 'Shield' },
    { label: 'Verifying role permissions', icon: 'UserCheck' },
    { label: 'Completing authentication', icon: 'CheckCircle' }
  ];

  const roleHashes = {
    'Admin': 'ADM_0x7f9a2b8c3d4e5f6a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c',
    'Operator': 'OPR_0x3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b',
    'Engineer': 'ENG_0x9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e',
    'Viewer': 'VWR_0x5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d'
  };

  useEffect(() => {
    if (isVerifying) {
      setCurrentStep(0);
      setVerificationProgress(0);
      setGeneratedHash('');
      
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= verificationSteps?.length - 1) {
            clearInterval(interval);
            setGeneratedHash(roleHashes?.[userRole] || roleHashes?.['Viewer']);
            setTimeout(() => {
              onVerificationComplete(true);
            }, 1500);
            return prev;
          }
          return prev + 1;
        });
        
        setVerificationProgress(prev => {
          if (prev >= 100) return 100;
          return prev + 20;
        });
      }, 800);

      return () => clearInterval(interval);
    }
  }, [isVerifying, userRole, onVerificationComplete]);

  if (!isVerifying) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg p-8 max-w-md w-full mx-4 elevation-4">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Shield" size={32} className="text-primary animate-pulse" />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Blockchain Authentication
            </h3>
            <p className="text-sm text-muted-foreground">
              Verifying your credentials through secure blockchain protocol
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${verificationProgress}%` }}
              ></div>
            </div>
            
            <div className="space-y-3">
              {verificationSteps?.map((step, index) => (
                <div 
                  key={index}
                  className={`flex items-center space-x-3 transition-all duration-300 ${
                    index <= currentStep ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    index < currentStep 
                      ? 'bg-success text-success-foreground' 
                      : index === currentStep 
                        ? 'bg-primary text-primary-foreground animate-pulse' 
                        : 'bg-muted text-muted-foreground'
                  }`}>
                    {index < currentStep ? (
                      <Icon name="Check" size={14} />
                    ) : (
                      <Icon name={step?.icon} size={14} />
                    )}
                  </div>
                  <span className={`text-sm ${
                    index <= currentStep ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step?.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {generatedHash && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex items-center justify-center space-x-2">
                <Icon name="Key" size={16} className="text-success" />
                <span className="text-sm font-medium text-success">Hash Generated</span>
              </div>
              <div className="bg-muted p-3 rounded-md">
                <p className="text-xs font-mono text-foreground break-all">
                  {generatedHash}
                </p>
              </div>
              <div className="flex items-center justify-center space-x-2 text-success">
                <Icon name="CheckCircle" size={16} />
                <span className="text-sm font-medium">
                  {userRole} Access Verified
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlockchainVerification;