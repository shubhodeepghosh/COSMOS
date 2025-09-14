import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoCapture = ({ onVideoCapture, isCapturing, setIsCapturing }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (stream) {
        stream?.getTracks()?.forEach(track => track?.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      setError('');
      const mediaStream = await navigator.mediaDevices?.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      setStream(mediaStream);
      if (videoRef?.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsCapturing(true);
    } catch (err) {
      setError('Camera access denied. Please enable camera permissions.');
    }
  };

  const capturePhoto = () => {
    if (videoRef?.current && canvasRef?.current) {
      const canvas = canvasRef?.current;
      const video = videoRef?.current;
      const context = canvas?.getContext('2d');
      
      canvas.width = video?.videoWidth;
      canvas.height = video?.videoHeight;
      context?.drawImage(video, 0, 0);
      
      const imageData = canvas?.toDataURL('image/jpeg');
      setCapturedImage(imageData);
      onVideoCapture(imageData);
      
      // Stop camera after capture
      if (stream) {
        stream?.getTracks()?.forEach(track => track?.stop());
      }
      setIsCapturing(false);
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    onVideoCapture(null);
    startCamera();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">Live Video Verification</label>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-success">Live</span>
        </div>
      </div>
      
      <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: '240px' }}>
        {!isCapturing && !capturedImage && (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
            <Icon name="Camera" size={48} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground text-center">
              Click to start camera for facial verification
            </p>
            <Button onClick={startCamera} iconName="Video" iconPosition="left">
              Start Camera
            </Button>
          </div>
        )}
        
        {isCapturing && !capturedImage && (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <Button onClick={capturePhoto} iconName="Camera" size="lg">
                Capture Photo
              </Button>
            </div>
          </>
        )}
        
        {capturedImage && (
          <div className="relative w-full h-full">
            <img
              src={capturedImage}
              alt="Captured verification"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              <Button onClick={retakePhoto} variant="outline" iconName="RotateCcw">
                Retake
              </Button>
              <Button variant="success" iconName="Check">
                Confirm
              </Button>
            </div>
          </div>
        )}
        
        <canvas ref={canvasRef} className="hidden" />
      </div>
      
      {error && (
        <div className="flex items-center space-x-2 text-error text-sm">
          <Icon name="AlertCircle" size={16} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default VideoCapture;