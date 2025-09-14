import React, { useRef, useEffect, useState, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Text, Html } from "@react-three/drei";
import * as THREE from "three";

// Safe array processing utility
const safeArrayReduce = (array, callback, initialValue) => {
  try {
    if (!Array.isArray(array) || array?.length === 0) {
      return initialValue;
    }

    const validItems = array?.filter(
      (item) =>
        item !== null &&
        item !== undefined &&
        (typeof item === "object" ? Object.keys(item)?.length > 0 : true)
    );

    if (validItems?.length === 0) {
      return initialValue;
    }

    return validItems?.reduce((acc, item, index) => {
      try {
        return callback(acc, item, index, validItems);
      } catch (err) {
        console.warn("Error in reduce callback:", err);
        return acc;
      }
    }, initialValue);
  } catch (error) {
    console.warn("Safe array reduce error:", error);
    return initialValue;
  }
};

// Enhanced Error Boundary for Three.js components
const ThreeErrorBoundary = ({ children, fallback }) => {
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;

  useEffect(() => {
    const handleError = (error) => {
      console.error("Three.js Error:", error);
      if (retryCount < maxRetries) {
        setTimeout(() => {
          setRetryCount((prev) => prev + 1);
          setHasError(false);
        }, 1000);
      } else {
        setHasError(true);
      }
    };

    const handleUnhandledRejection = (event) => {
      console.error("Unhandled Promise Rejection in Three.js:", event?.reason);
      handleError(event?.reason);
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener(
        "unhandledrejection",
        handleUnhandledRejection
      );
    };
  }, [retryCount, maxRetries]);

  if (hasError && retryCount >= maxRetries) {
    return fallback || <group />;
  }

  return <>{children}</>;
};

// Enhanced Train Model Component with comprehensive error handling
const TrainModel = ({ position, status, trainId, onClick }) => {
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [error, setError] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Validate props before rendering
  const isValidProps = React.useMemo(() => {
    return (
      position &&
      Array.isArray(position) &&
      position?.length === 3 &&
      position?.every((p) => typeof p === "number" && !isNaN(p)) &&
      status &&
      typeof status === "string" &&
      trainId &&
      typeof trainId === "string"
    );
  }, [position, status, trainId]);

  useFrame((state) => {
    try {
      if (meshRef?.current && materialRef?.current && !error && isVisible) {
        // Safe rotation update
        if (meshRef?.current?.rotation) {
          meshRef.current.rotation.y += 0.005;
        }

        // Safe material opacity update
        if (
          materialRef?.current &&
          typeof materialRef?.current?.opacity !== "undefined"
        ) {
          materialRef.current.opacity = status === "active" ? 0.8 : 0.6;
        }
      }
    } catch (err) {
      console.error("TrainModel animation error:", err);
      setError(true);
    }
  });

  const getStatusColor = () => {
    try {
      switch (status) {
        case "active":
          return "#10b981";
        case "maintenance":
          return "#ef4444";
        case "standby":
          return "#f59e0b";
        default:
          return "#6b7280";
      }
    } catch (err) {
      console.error("Error getting status color:", err);
      return "#6b7280";
    }
  };

  // Enhanced click handler with error boundaries
  const handleClick = (event) => {
    try {
      if (event) {
        event?.stopPropagation();
      }
      if (onClick && typeof onClick === "function") {
        onClick(trainId);
      }
    } catch (err) {
      console.error("Train click handler error:", err);
    }
  };

  const handlePointerOver = () => {
    try {
      setHovered(true);
    } catch (err) {
      console.error("Pointer over error:", err);
    }
  };

  const handlePointerOut = () => {
    try {
      setHovered(false);
    } catch (err) {
      console.error("Pointer out error:", err);
    }
  };

  if (!isValidProps || error || !isVisible) {
    return null;
  }

  return (
    <ThreeErrorBoundary fallback={<group />}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          scale={hovered ? 1.1 : 1}
          visible={isVisible}
        >
          <boxGeometry args={[2, 0.8, 0.6]} />
          <meshStandardMaterial
            ref={materialRef}
            color={getStatusColor()}
            transparent
            opacity={0.7}
            emissive={getStatusColor()}
            emissiveIntensity={0.2}
          />
        </mesh>

        {hovered && (
          <Html position={[0, 1.5, 0]} center>
            <div className="bg-white border border-gray-300 rounded-lg p-3 shadow-lg min-w-48 z-50">
              <div className="text-sm font-medium text-gray-900">
                Train {trainId}
              </div>
              <div className="text-xs text-gray-600 mt-1">Status: {status}</div>
              <div className="text-xs text-gray-600">Speed: 45 km/h</div>
              <div className="text-xs text-gray-600">Passengers: 234</div>
            </div>
          </Html>
        )}
      </group>
    </ThreeErrorBoundary>
  );
};

// Enhanced Metro Track Component with better error handling
const MetroTrack = ({ points }) => {
  const lineRef = useRef();
  const geometryRef = useRef();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      if (!points || !Array.isArray(points) || points?.length === 0) {
        return;
      }

      const validPoints = points?.filter((point) => {
        try {
          return (
            point instanceof THREE?.Vector3 &&
            typeof point?.x === "number" &&
            !isNaN(point?.x) &&
            typeof point?.y === "number" &&
            !isNaN(point?.y) &&
            typeof point?.z === "number" &&
            !isNaN(point?.z)
          );
        } catch (err) {
          console.warn("Invalid point detected:", err);
          return false;
        }
      });

      if (validPoints?.length < 2) {
        console.warn("Not enough valid points for track");
        return;
      }

      if (lineRef?.current) {
        try {
          const geometry = new THREE.BufferGeometry()?.setFromPoints(
            validPoints
          );
          geometryRef.current = geometry;
          lineRef.current.geometry = geometry;
          setIsReady(true);
        } catch (err) {
          console.error("Error creating track geometry:", err);
        }
      }
    } catch (error) {
      console.error("MetroTrack useEffect error:", error);
    }
  }, [points]);

  if (!points || !Array.isArray(points) || points?.length === 0 || !isReady) {
    return null;
  }

  return (
    <ThreeErrorBoundary fallback={<group />}>
      <line ref={lineRef}>
        <bufferGeometry ref={geometryRef} />
        <lineBasicMaterial color="#374151" linewidth={3} />
      </line>
    </ThreeErrorBoundary>
  );
};

// Enhanced Station Component with better validation
const Station = ({ position, name, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const [isValid, setIsValid] = useState(false);

  React.useEffect(() => {
    try {
      const valid =
        position &&
        Array.isArray(position) &&
        position?.length === 3 &&
        position?.every((p) => typeof p === "number" && !isNaN(p)) &&
        name &&
        typeof name === "string" &&
        name?.trim()?.length > 0;
      setIsValid(valid);
    } catch (err) {
      console.error("Station validation error:", err);
      setIsValid(false);
    }
  }, [position, name]);

  const handleClick = () => {
    try {
      if (onClick && typeof onClick === "function") {
        onClick(name);
      }
    } catch (err) {
      console.error("Station click error:", err);
    }
  };

  const handlePointerOver = () => {
    try {
      setHovered(true);
    } catch (err) {
      console.error("Station pointer over error:", err);
    }
  };

  const handlePointerOut = () => {
    try {
      setHovered(false);
    } catch (err) {
      console.error("Station pointer out error:", err);
    }
  };

  if (!isValid) {
    return null;
  }

  return (
    <ThreeErrorBoundary fallback={<group />}>
      <group position={position}>
        <mesh
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <cylinderGeometry args={[0.3, 0.3, 0.1]} />
          <meshStandardMaterial
            color="#1e3a8a"
            emissive="#1e3a8a"
            emissiveIntensity={hovered ? 0.3 : 0.1}
          />
        </mesh>

        <Text
          position={[0, 0.8, 0]}
          fontSize={0.2}
          color="#1f2937"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </group>
    </ThreeErrorBoundary>
  );
};

// Main 3D Scene Component with comprehensive error handling
const Scene = ({ onTrainClick, onStationClick }) => {
  const { camera, gl } = useThree();
  const [sceneReady, setSceneReady] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    try {
      // Check WebGL context
      if (!gl || gl?.isContextLost()) {
        console.warn("WebGL context is lost or unavailable");
        setWebglError(true);
        return;
      }

      if (camera) {
        camera?.position?.set(10, 8, 10);
        camera?.lookAt(0, 0, 0);
        setSceneReady(true);
        setWebglError(false);
      }
    } catch (error) {
      console.error("Camera setup error:", error);
      setWebglError(true);
    }
  }, [camera, gl]);

  // Enhanced train data with comprehensive validation
  const trains = React.useMemo(() => {
    try {
      const rawTrains = [
        { id: "T001", position: [-3, 0.5, 2], status: "active" },
        { id: "T002", position: [1, 0.5, -1], status: "standby" },
        { id: "T003", position: [4, 0.5, 3], status: "maintenance" },
        { id: "T004", position: [-1, 0.5, -3], status: "active" },
      ];

      return safeArrayReduce(
        rawTrains,
        (acc, train) => {
          try {
            if (
              train &&
              typeof train === "object" &&
              train?.id &&
              typeof train?.id === "string" &&
              train?.position &&
              Array.isArray(train?.position) &&
              train?.position?.length === 3 &&
              train?.position?.every(
                (p) => typeof p === "number" && !isNaN(p)
              ) &&
              train?.status &&
              typeof train?.status === "string"
            ) {
              acc?.push(train);
            }
            return acc;
          } catch (err) {
            console.warn("Invalid train data:", train, err);
            return acc;
          }
        },
        []
      );
    } catch (error) {
      console.error("Error processing train data:", error);
      return [];
    }
  }, []);

  // Enhanced station data with comprehensive validation
  const stations = React.useMemo(() => {
    try {
      const rawStations = [
        { name: "Aluva", position: [-4, 0, 2] },
        { name: "Kalamassery", position: [-2, 0, 1] },
        { name: "Edapally", position: [0, 0, 0] },
        { name: "MG Road", position: [2, 0, -1] },
        { name: "Maharajas", position: [4, 0, -2] },
      ];

      return safeArrayReduce(
        rawStations,
        (acc, station) => {
          try {
            if (
              station &&
              typeof station === "object" &&
              station?.name &&
              typeof station?.name === "string" &&
              station?.name?.trim()?.length > 0 &&
              station?.position &&
              Array.isArray(station?.position) &&
              station?.position?.length === 3 &&
              station?.position?.every(
                (p) => typeof p === "number" && !isNaN(p)
              )
            ) {
              acc?.push(station);
            }
            return acc;
          } catch (err) {
            console.warn("Invalid station data:", station, err);
            return acc;
          }
        },
        []
      );
    } catch (error) {
      console.error("Error processing station data:", error);
      return [];
    }
  }, []);

  // Enhanced track points with comprehensive validation
  const trackPoints = React.useMemo(() => {
    try {
      const rawPoints = [
        [-4, 0, 2],
        [-2, 0, 1],
        [0, 0, 0],
        [2, 0, -1],
        [4, 0, -2],
      ];

      return safeArrayReduce(
        rawPoints,
        (acc, point) => {
          try {
            if (
              point &&
              Array.isArray(point) &&
              point?.length === 3 &&
              point?.every((p) => typeof p === "number" && !isNaN(p))
            ) {
              acc?.push(new THREE.Vector3(point[0], point[1], point[2]));
            }
            return acc;
          } catch (err) {
            console.warn("Invalid track point:", point, err);
            return acc;
          }
        },
        []
      );
    } catch (error) {
      console.error("Error processing track points:", error);
      return [];
    }
  }, []);

  if (!sceneReady || webglError) {
    return (
      <Html center>
        <div className="text-white text-center">
          {webglError ? "WebGL Error - Please refresh" : "Loading Scene..."}
        </div>
      </Html>
    );
  }

  return (
    <ThreeErrorBoundary fallback={<group />}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      {/* Ground plane with error handling */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#f1f5f9" opacity={0.8} transparent />
      </mesh>
      {/* Metro tracks with validation */}
      {trackPoints && trackPoints?.length > 0 && (
        <MetroTrack points={trackPoints} />
      )}
      {/* Stations with safe mapping */}
      {stations &&
        stations?.length > 0 &&
        safeArrayReduce(
          stations,
          (acc, station, index) => {
            if (station && station?.name && station?.position) {
              acc?.push(
                <Station
                  key={`station-${index}-${station?.name}`}
                  position={station?.position}
                  name={station?.name}
                  onClick={onStationClick}
                />
              );
            }
            return acc;
          },
          []
        )}
      {/* Trains with safe mapping */}
      {trains &&
        trains?.length > 0 &&
        safeArrayReduce(
          trains,
          (acc, train) => {
            if (train && train?.id && train?.position && train?.status) {
              acc?.push(
                <TrainModel
                  key={`train-${train?.id}`}
                  position={train?.position}
                  status={train?.status}
                  trainId={train?.id}
                  onClick={onTrainClick}
                />
              );
            }
            return acc;
          },
          []
        )}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        maxPolarAngle={Math.PI / 2}
        minDistance={5}
        maxDistance={20}
      />
    </ThreeErrorBoundary>
  );
};

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center w-full h-full">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-lg font-medium text-white">
        Loading 3D Environment...
      </p>
      <p className="text-sm text-gray-300 mt-2">
        Initializing WebGL context...
      </p>
    </div>
  </div>
);

// Enhanced Error fallback component
const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <div className="flex items-center justify-center w-full h-full">
    <div className="text-center p-6">
      <div className="text-red-500 mb-4">
        <svg
          className="w-16 h-16 mx-auto"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">
        3D Rendering Error
      </h3>
      <p className="text-sm text-gray-300 mb-4">
        {error?.message ||
          "Unable to initialize the 3D viewport. This may be due to WebGL context issues."}
      </p>
      <div className="space-y-2">
        <button
          onClick={resetErrorBoundary}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mr-2"
        >
          Try Again
        </button>
        <button
          onClick={() => window.location?.reload()}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          Refresh Page
        </button>
      </div>
    </div>
  </div>
);

// Enhanced React Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ThreeDViewport Error Boundary:", error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState((prevState) => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prevState?.retryCount + 1,
    }));
  };

  render() {
    if (this.state?.hasError) {
      return (
        <ErrorFallback
          error={this.state?.error}
          resetErrorBoundary={this.handleReset}
        />
      );
    }

    return this.props?.children;
  }
}

const ThreeDViewport = ({ onTrainClick, onStationClick }) => {
  const [canvasReady, setCanvasReady] = useState(false);
  const [glError, setGlError] = useState(false);

  const handleCreated = ({ gl }) => {
    try {
      if (gl && !gl?.isContextLost()) {
        gl?.setClearColor("#1e293b", 1);
        gl?.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        setCanvasReady(true);
        setGlError(false);
      } else {
        setGlError(true);
      }
    } catch (error) {
      console.error("Canvas creation error:", error);
      setGlError(true);
    }
  };

  const handleError = (error) => {
    console.error("Canvas error:", error);
    setGlError(true);
  };

  if (glError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <ErrorFallback
          error={{ message: "WebGL initialization failed" }}
          resetErrorBoundary={() => {
            setGlError(false);
            setCanvasReady(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800">
      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <Canvas
            camera={{
              position: [10, 8, 10],
              fov: 60,
              near: 0.1,
              far: 1000,
            }}
            style={{ width: "100%", height: "100%" }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              failIfMajorPerformanceCaveat: false,
              preserveDrawingBuffer: true,
              stencil: false,
              depth: true,
            }}
            onCreated={handleCreated}
            onError={handleError}
            dpr={Math.min(window.devicePixelRatio, 2)}
          >
            {canvasReady && (
              <Scene
                onTrainClick={onTrainClick}
                onStationClick={onStationClick}
              />
            )}
          </Canvas>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default ThreeDViewport;
