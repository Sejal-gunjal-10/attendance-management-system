"use client";
import { useEffect, useRef, useState } from "react";
import { Camera, XCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import jsQR from "jsqr";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface QRScannerProps {
  onScanSuccess: (data: string) => void;
  onScanError?: (error: string) => void;
  isScanning: boolean;
  onClose: () => void;
}

export function QRScanner({
  onScanSuccess,
  onScanError,
  isScanning,
  onClose,
}: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scannerActive, setScannerActive] = useState(false);
  const animationRef = useRef<number>();
  const [showScanningEffect, setShowScanningEffect] = useState(false);
  const [scanData, setScanData] = useState<string | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [parsedData, setParsedData] = useState<{
    type: string;
    id: string;
    name?: string;
    class?: string;
    section?: string;
    subject?: string;
  } | null>(null);

  useEffect(() => {
    if (isScanning) {
      startScanner();
    } else {
      stopScanner();
    }

    return () => {
      stopScanner();
    };
  }, [isScanning]);

  //   const startScanner = async () => {
  //     try {
  //         const constraints = {
  //             video: {
  //                 facingMode: "environment",
  //                 width: { ideal: 1280 },
  //                 height: { ideal: 720 }
  //             }
  //         };

  //         // Stop any existing video stream before starting a new one
  //         if (videoRef.current && videoRef.current.srcObject) {
  //             let tracks = (videoRef.current.srcObject as MediaStream).getTracks();
  //             tracks.forEach(track => track.stop());
  //         }

  //         const stream = await navigator.mediaDevices.getUserMedia(constraints);

  //         if (videoRef.current) {
  //             videoRef.current.srcObject = stream;

  //             // Ensure the video has loaded before playing
  //             videoRef.current.onloadedmetadata = () => {
  //                 videoRef.current?.play()
  //                     .then(() => {
  //                         setHasPermission(true);
  //                         setScannerActive(true);
  //                         setShowScanningEffect(true);
  //                         scanQRCode();
  //                     })
  //                     .catch(err => console.error("Video play error:", err));
  //             };
  //         }
  //     } catch (error) {
  //         console.error("Error accessing camera:", error);
  //         setHasPermission(false);
  //         if (onScanError) {
  //             onScanError("Camera access denied. Please allow camera access to scan QR codes.");
  //         }
  //     }
  // };

  const startScanner = async () => {
    try {
      const constraints = {
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      };

      // Stop any existing video stream before starting a new one
      if (videoRef.current && videoRef.current.srcObject) {
        let tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;

        // Ensure video is ready before playing
        videoRef.current.onloadedmetadata = () => {
          videoRef.current
            ?.play()
            .then(() => {
              setHasPermission(true);
              setScannerActive(true);
              setShowScanningEffect(true);
              requestAnimationFrame(scanQRCode); // Start scanning loop here
            })
            .catch((err) => console.error("Video play error:", err));
        };
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      setHasPermission(false);
      if (onScanError) {
        onScanError(
          "Camera access denied. Please allow camera access to scan QR codes.",
        );
      }
    }
  };

  // ✅ Continuous QR Code Scanning
  const scanQRCode = () => {
    if (!scannerActive) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert",
      });

      if (code) {
        console.log("QR Code Detected:", code.data);

        // QR code detected - Show scanning effect
        setScanData(code.data);
        setParsedData(parseQRData(code.data));
        setScanComplete(true);

        // Stop scanning after success
        setTimeout(() => {
          setShowPopup(true);
          setTimeout(() => {
            onScanSuccess(code.data);
          }, 2000);
        }, 1500);
        return;
      }
    }

    // If no QR code found, continue scanning
    if (!scanComplete) {
      animationRef.current = requestAnimationFrame(scanQRCode);
    }
  };

  const stopScanner = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    setScannerActive(false);
    setShowScanningEffect(false);
    setScanComplete(false);
  };

  const parseQRData = (data: string) => {
    try {
      // Try to parse as JSON first
      try {
        const jsonData = JSON.parse(data);
        return {
          type: jsonData.type || "Unknown",
          id: jsonData.id || "Unknown ID",
          name: jsonData.name,
          class: jsonData.class,
          section: jsonData.section,
          subject: jsonData.subject,
        };

        console.log("jsonData", jsonData);
      } catch {
        // If not JSON, try to parse as EDUTRACK format
        if (data.startsWith("EDUTRACK-")) {
          const parts = data.split("-");
          return {
            type: "EDUTRACK",
            id: parts[5] || "Unknown ID",
            class: parts[1] || "",
            section: parts[2] || "",
            subject: parts[3] || "",
          };
        }

        // Default fallback
        return {
          type: "Text",
          id: "Unknown",
          name: data,
        };
      }
    } catch (error) {
      console.error("Error parsing QR data:", error);
      return {
        type: "Unknown",
        id: "Error",
        name: data,
      };
    }
  };

  //   const scanQRCode = () => {
  //     if (!scannerActive) return
  //     const video = videoRef.current
  //     const canvas = canvasRef.current

  //     if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
  //       const ctx = canvas.getContext("2d")
  //       if (!ctx) return

  //       canvas.width = video.videoWidth
  //       canvas.height = video.videoHeight

  //       ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

  //       const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  //       const code = jsQR(imageData.data, imageData.width, imageData.height, {
  //         inversionAttempts: "dontInvert",
  //       })

  //       console.log("code", code)
  //       if (code) {
  //         // QR code detected - show scanning effect for 1.5 seconds
  //         setScanData(code.data)
  //         setParsedData(parseQRData(code.data))
  //         setScanComplete(true)

  //         // Continue showing scanning animation for 1.5 seconds
  //         setTimeout(() => {
  //           setShowPopup(true)

  //           // After showing popup for 2 seconds, complete the scan
  //           setTimeout(() => {
  //             onScanSuccess(code.data)
  //           }, 2000)
  //         }, 1500)

  //         return
  //       }
  //     }

  //     // Continue scanning if no code detected or scan not complete
  //     if (!scanComplete) {
  //       animationRef.current = requestAnimationFrame(scanQRCode)
  //     }
  //   }

  const handlePopupClose = () => {
    setShowPopup(false);
    onScanSuccess(scanData || "");
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          muted
        />

        {/* Scanning overlay */}
        {scannerActive && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 border-2 border-white/30"></div>

            {/* Scanning target area */}
            <div
              className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                w-3/4 h-3/4 border-2 ${scanComplete ? "border-green-500" : "border-primary"} 
                ${scanComplete ? "animate-pulse" : "animate-[pulse_1.5s_ease-in-out_infinite]"}`}
            >
              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary"></div>
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary"></div>
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary"></div>
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary"></div>
            </div>

            {/* Scanning line animation */}
            {showScanningEffect && (
              <div
                className={`absolute left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 
                  ${scanComplete ? "bg-green-500" : "bg-primary"} 
                  ${scanComplete ? "animate-[scanComplete_1.5s_ease-in-out]" : "animate-[scanner_2s_linear_infinite]"}`}
              ></div>
            )}

            {/* Scan complete indicator */}
            {scanComplete && (
              <div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                  flex flex-col items-center justify-center"
              >
                <div className="bg-black/70 rounded-full p-3">
                  <CheckCircle2 className="h-12 w-12 text-green-500 animate-pulse" />
                </div>
                <p className="mt-2 text-white bg-black/70 px-3 py-1 rounded-full text-sm font-medium">
                  Barcode Detected
                </p>
              </div>
            )}
          </div>
        )}

        {/* Permission denied state */}
        {hasPermission === false && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white p-4 text-center">
            <Camera className="h-12 w-12 mb-4 text-red-500" />
            <h3 className="text-lg font-bold mb-2">Camera Access Required</h3>
            <p className="text-sm mb-4">
              Please allow camera access to scan QR codes
            </p>
            <Button onClick={startScanner}>Try Again</Button>
          </div>
        )}

        {/* Close button */}
        <button
          className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white"
          onClick={onClose}
        >
          <XCircle className="h-6 w-6" />
        </button>
      </div>

      {/* Hidden canvas for processing */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Scan result popup */}
      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Attendance Marked Successfully
            </DialogTitle>
            <DialogDescription>
              Barcode scanned and attendance recorded
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <div className="grid grid-cols-3 gap-1">
                <div className="text-sm font-medium">Type:</div>
                <div className="text-sm col-span-2">
                  {parsedData?.type || "Unknown"}
                </div>
              </div>

              {parsedData?.name && (
                <div className="grid grid-cols-3 gap-1">
                  <div className="text-sm font-medium">Name:</div>
                  <div className="text-sm col-span-2">{parsedData.name}</div>
                </div>
              )}

              {parsedData?.class && (
                <div className="grid grid-cols-3 gap-1">
                  <div className="text-sm font-medium">Class:</div>
                  <div className="text-sm col-span-2">{parsedData.class}</div>
                </div>
              )}

              {parsedData?.section && (
                <div className="grid grid-cols-3 gap-1">
                  <div className="text-sm font-medium">Section:</div>
                  <div className="text-sm col-span-2">{parsedData.section}</div>
                </div>
              )}

              {parsedData?.subject && (
                <div className="grid grid-cols-3 gap-1">
                  <div className="text-sm font-medium">Subject:</div>
                  <div className="text-sm col-span-2">{parsedData.subject}</div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-1">
                <div className="text-sm font-medium">ID:</div>
                <div className="text-sm col-span-2">
                  {parsedData?.id || "Unknown"}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1">
                <div className="text-sm font-medium">Time:</div>
                <div className="text-sm col-span-2">
                  {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={handlePopupClose}>Continue</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
