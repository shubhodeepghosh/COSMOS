import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IdCardUpload = ({ onFileUpload, uploadedFile }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    const files = e?.dataTransfer?.files;
    if (files?.length > 0) {
      handleFileUpload(files?.[0]);
    }
  };

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleFileUpload = (file) => {
    if (!file?.type?.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    if (file?.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          onFileUpload(file);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const removeFile = () => {
    onFileUpload(null);
    setUploadProgress(0);
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <label className="text-sm font-medium text-foreground">ID Card Upload</label>
      <div
        className={`relative border-2 border-dashed rounded-lg transition-colors ${
          isDragOver 
            ? 'border-primary bg-primary/5' 
            : uploadedFile 
              ? 'border-success bg-success/5' :'border-border bg-muted/50'
        }`}
        style={{ height: '200px' }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {!uploadedFile && !isUploading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
            <Icon 
              name="Upload" 
              size={48} 
              className={isDragOver ? 'text-primary' : 'text-muted-foreground'} 
            />
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                Drop your ID card here or click to browse
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Supports JPG, PNG, PDF up to 5MB
              </p>
            </div>
            <Button 
              onClick={() => fileInputRef?.current?.click()}
              iconName="FileImage"
              iconPosition="left"
            >
              Choose File
            </Button>
          </div>
        )}
        
        {isUploading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
            <Icon name="Loader2" size={48} className="text-primary animate-spin" />
            <div className="w-3/4 bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-foreground">Uploading... {uploadProgress}%</p>
          </div>
        )}
        
        {uploadedFile && (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
            <div className="flex items-center space-x-3">
              <Icon name="FileCheck" size={32} className="text-success" />
              <div>
                <p className="text-sm font-medium text-foreground">{uploadedFile?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(uploadedFile?.size / 1024 / 1024)?.toFixed(2)} MB
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={removeFile}
                variant="outline"
                size="sm"
                iconName="Trash2"
                iconPosition="left"
              >
                Remove
              </Button>
              <Button 
                onClick={() => fileInputRef?.current?.click()}
                variant="ghost"
                size="sm"
                iconName="RefreshCw"
                iconPosition="left"
              >
                Replace
              </Button>
            </div>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
      <div className="text-xs text-muted-foreground">
        <p>• Accepted formats: JPG, PNG, PDF</p>
        <p>• Maximum file size: 5MB</p>
        <p>• Ensure ID card is clearly visible and readable</p>
      </div>
    </div>
  );
};

export default IdCardUpload;