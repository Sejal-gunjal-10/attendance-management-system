"use client";
import { useEffect, useRef, useState } from "react";
import {
  Camera,
  XCircle,
  CheckCircle2,
  Maximize,
  Flashlight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import jsQR from "jsqr";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { upload_Scanner_Attendenece } from "../ApiServices/AllApiServices";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";

interface ScannerProps {
  onScanSuccess: (data: string, type: string) => void;
  onScanError?: (error: string) => void;
  isScanning: boolean;
  onClose: () => void;
  autoMode?: boolean;
}

export function BarcodeScanner({
  onScanSuccess,
  onScanError,
  isScanning: isScanningProp,
  onClose,
  autoMode = false,
}: ScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [statusCode, setStatusCode] = useState<number | null>(null);

  const [errorMsg, setErrorMsg] = useState({});

  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();
  const { toast } = useToast();

  const organizationId = authAdmin?._id
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;

  useEffect(() => {
    if (isScanningProp) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isScanningProp]);

  const startCamera = async () => {
    try {
      // Request high quality camera
      const constraints = {
        video: {
          facingMode: "environment",
          width: { ideal: 1920, min: 640 },
          height: { ideal: 1080, min: 480 },
          frameRate: { ideal: 30, min: 15 },
        },
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;

        videoRef.current.onloadedmetadata = () => {
          if (videoRef.current) {
            videoRef.current
              .play()
              .then(() => {
                setHasPermission(true);
                // Start aggressive scanning
                startAggressiveScanning();
              })
              .catch((err) => {
                console.error("Video play error:", err);
                onScanError?.("Failed to start camera");
              });
          }
        };
      }
    } catch (error) {
      setHasPermission(false);
      onScanError?.("Camera access denied");
    }
  };

  const startAggressiveScanning = () => {
    const scan = () => {
      if (isScanningProp && !isProcessing) {
        performScan();
      }
      animationRef.current = requestAnimationFrame(scan);
    };
    animationRef.current = requestAnimationFrame(scan);
  };

  const performScan = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      // Set canvas to video dimensions
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw current frame
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // Try multiple scanning approaches
      const results = [
        // Normal scan
        jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "attemptBoth",
        }),

        // Scan center area only (more focused)
        jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "attemptBoth",
        }),
      ];

      // Check if any scan found a QR code
      for (const result of results) {
        if (result && result.data && result.data.trim()) {
          console.log("QR Code found:", result.data);
          handleScanSuccess(result.data, "QR Code");
          return;
        }
      }
    } catch (error) {
      console.error("Scan error:", error);
    }
  };

  const { mutate: submitAttendance } = useMutation({
    mutationFn: async (formData: any) =>
      await upload_Scanner_Attendenece(formData),
    onSuccess: (data) => {
      setStatusCode(data?.data?.statuscode || 200);
      setIsProcessing(false);
      setShowPopup(true);
      toast({
        title: "✅ Success",
        description: data?.message || "Attendance marked successfully",
      });
    },
    onError: (error: any) => {
      setErrorMsg(error);
      setStatusCode(400);
      setIsProcessing(false);
      setShowPopup(true);
      toast({
        title: "❌ Error",
        description: error?.response?.data?.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handleScanSuccess = (data: string, type: string) => {
    if (isProcessing) return;

    setIsProcessing(true);

    // Stop scanning animation
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    // Parse QR data
    let parsedData;
    try {
      parsedData = JSON.parse(data);
    } catch {
      parsedData = { RollNo: data };
    }

    setScanResult({ data: parsedData, type });

    // Submit attendance
    const formData = {
      studentRollNo: parsedData.RollNo,
      organizationId: organizationId,
    };

    submitAttendance(formData);
  };

  const handleManualScan = () => {
    if (isProcessing) {
      toast({
        title: "⏳ Processing",
        description: "Please wait, already processing...",
      });
      return;
    }
    toast({
      title: "📸 Manual Scan",
      description: "Scanning now...",
    });

    // Force a scan right now
    performScan();

    // If no result, try again after a short delay
    setTimeout(() => {
      if (!isProcessing) {
        performScan();
      }
    }, 200);
  };

  const stopCamera = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const handleClose = () => {
    setShowPopup(false);
    setScanResult(null);
    setStatusCode(null);
    setIsProcessing(false);

    if (autoMode) {
      // Restart scanning in auto mode
      setTimeout(() => {
        startCamera();
        startAggressiveScanning();
      }, 1000);
    } else {
      onClose();
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          muted
          autoPlay
        />

        {/* Scanning overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Status */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-sm font-medium">
            {isProcessing
              ? "🔄 Processing..."
              : isScanningProp
                ? "🔍 Scanning..."
                : "📱 Ready"}
          </div>

          {/* Scan area */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72">
            <div className="w-full h-full border-2 border-white/50 relative">
              {/* Corner markers */}
              <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-blue-400"></div>
              <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-blue-400"></div>
              <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-blue-400"></div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-blue-400"></div>

              {/* Scanning line */}
              {isScanningProp && !isProcessing && (
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-400 animate-pulse"></div>
              )}
            </div>
          </div>

          {/* Success indicator */}
          {isProcessing && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-green-500 rounded-full p-4">
                <CheckCircle2 className="h-12 w-12 text-white animate-spin" />
              </div>
            </div>
          )}
        </div>

        {/* Permission denied */}
        {hasPermission === false && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 text-white p-4 text-center">
            <Camera className="h-16 w-16 mb-4 text-red-500" />
            <h3 className="text-xl font-bold mb-2">Camera Access Required</h3>
            <p className="mb-4">Please allow camera access to scan QR codes</p>
            <Button
              onClick={startCamera}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Allow Camera
            </Button>
          </div>
        )}

        {/* Controls */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
          <Button
            onClick={handleManualScan}
            disabled={isProcessing || hasPermission === false}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3"
            size="lg"
          >
            <Maximize className="h-5 w-5 mr-2" />
            SCAN NOW
          </Button>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
        >
          <XCircle className="h-6 w-6" />
        </button>
      </div>

      {/* Hidden canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Result popup */}
      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent
          className={`sm:max-w-md ${statusCode === 200 ? "border-green-500" : "border-red-500"}`}
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg">
              {statusCode === 200 ? (
                <>
                  <CheckCircle2 className="h-6 w-6 text-green-500" />✅
                  Attendance Marked!
                </>
              ) : (
                <>
                  <XCircle className="h-6 w-6 text-red-500" />❌ Already Marked
                </>
              )}
            </DialogTitle>
            <DialogDescription className="text-base">
              {statusCode === 200
                ? "Attendance recorded successfully"
                : `${errorMsg?.response?.data?.message}`}
            </DialogDescription>
          </DialogHeader>

          {statusCode === 200 && scanResult?.data && (
            <div className="py-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg space-y-3">
                {scanResult.data.Name && (
                  <div className="flex justify-between">
                    <span className="font-medium">Name:</span>
                    <span className="font-bold">{scanResult.data.Name}</span>
                  </div>
                )}
                {scanResult.data.RollNo && (
                  <div className="flex justify-between">
                    <span className="font-medium">Roll No:</span>
                    <span className="font-bold">{scanResult.data.RollNo}</span>
                  </div>
                )}
                {scanResult.data.Class && (
                  <div className="flex justify-between">
                    <span className="font-medium">Class:</span>
                    <span className="font-bold">{scanResult.data.Class}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-medium">Time:</span>
                  <span className="font-bold">
                    {new Date().toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-4">
            <Button
              onClick={handleClose}
              className={`${statusCode === 200 ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"} text-white font-medium px-6`}
            >
              {autoMode ? "Continue Scanning" : "Close"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
