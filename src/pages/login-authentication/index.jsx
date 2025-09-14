import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';

import LoginForm from './components/LoginForm';
import VideoCapture from './components/VideoCapture';
import IdCardUpload from './components/IdCardUpload';
import BlockchainVerification from './components/BlockchainVerification';
import LanguageToggle from './components/LanguageToggle';
import TrustBadges from './components/TrustBadges';

const LoginAuthentication = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('EN');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [capturedVideo, setCapturedVideo] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('preferred-language', languageCode);
  };

  const handleFormSubmit = async (data) => {
    if (!capturedVideo) {
      setErrors({ video: 'Video verification is required' });
      return;
    }

    if (!uploadedFile) {
      setErrors({ upload: 'ID card upload is required' });
      return;
    }

    setIsLoading(true);
    setErrors({});

    // Simulate form validation delay
    setTimeout(() => {
      setIsLoading(false);
      setIsVerifying(true);
    }, 1000);
  };

  const handleVerificationComplete = (success) => {
    if (success) {
      const roleRoutes = {
        'Admin': '/operational-dashboard',
        'Operator': '/operational-dashboard',
        'Engineer': '/operational-dashboard',
        'Viewer': '/operational-dashboard'
      };
      
      const targetRoute = roleRoutes?.[formData?.role] || '/operational-dashboard';
      
      setTimeout(() => {
        navigate(targetRoute);
      }, 500);
    }
    setIsVerifying(false);
  };

  const handleVideoCapture = (imageData) => {
    setCapturedVideo(imageData);
    if (errors?.video) {
      setErrors(prev => ({ ...prev, video: '' }));
    }
  };

  const handleFileUpload = (file) => {
    setUploadedFile(file);
    if (errors?.upload) {
      setErrors(prev => ({ ...prev, upload: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary/90 to-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 border border-white/20 rounded-full"></div>
      </div>
      {/* Metro Themed Illustrations */}
      <div className="absolute inset-0 opacity-5">
        <Icon name="Train" size={200} className="absolute top-10 right-10 text-white" />
        <Icon name="Building" size={150} className="absolute bottom-10 left-10 text-white" />
      </div>
      {/* Language Toggle - Top Right */}
      <div className="absolute top-6 right-6 z-10">
        <LanguageToggle 
          currentLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
        />
      </div>
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Login Form */}
          <div className="bg-card rounded-2xl p-8 elevation-4 border border-border/50">
            <LoginForm
              onSubmit={handleFormSubmit}
              isLoading={isLoading}
              currentLanguage={currentLanguage}
              formData={formData}
              setFormData={setFormData}
              errors={errors}
              setErrors={setErrors}
            />
          </div>

          {/* Right Side - Verification Components */}
          <div className="space-y-6">
            {/* Video Capture */}
            <div className="bg-card rounded-2xl p-6 elevation-4 border border-border/50">
              <VideoCapture
                onVideoCapture={handleVideoCapture}
                isCapturing={isCapturing}
                setIsCapturing={setIsCapturing}
              />
              {errors?.video && (
                <div className="flex items-center space-x-2 text-error text-sm mt-2">
                  <Icon name="AlertCircle" size={16} />
                  <span>{errors?.video}</span>
                </div>
              )}
            </div>

            {/* ID Card Upload */}
            <div className="bg-card rounded-2xl p-6 elevation-4 border border-border/50">
              <IdCardUpload
                onFileUpload={handleFileUpload}
                uploadedFile={uploadedFile}
              />
              {errors?.upload && (
                <div className="flex items-center space-x-2 text-error text-sm mt-2">
                  <Icon name="AlertCircle" size={16} />
                  <span>{errors?.upload}</span>
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className="bg-card rounded-2xl p-6 elevation-4 border border-border/50">
              <TrustBadges currentLanguage={currentLanguage} />
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t border-border p-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-success" />
              <span>Blockchain Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Lock" size={16} className="text-success" />
              <span>End-to-End Encrypted</span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            © {new Date()?.getFullYear()} AI Metro OS. All rights reserved. | Powered by Government of India
          </div>
        </div>
      </div>
      {/* Blockchain Verification Modal */}
      <BlockchainVerification
        isVerifying={isVerifying}
        userRole={formData?.role}
        onVerificationComplete={handleVerificationComplete}
      />
    </div>
  );
};

export default LoginAuthentication;