"use client";
import { useState, useEffect, useRef } from "react";
import { BarcodeScanner } from "./BarCodeScanner";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

export default function ScannerHome() {
  const [isScanning, setIsScanning] = useState(false);
  const [lastScannedData, setLastScannedData] = useState<string | null>(null);
  const [lastScannedType, setLastScannedType] = useState<string | null>(null);
  const [scanCount, setScanCount] = useState(0);
  const [autoMode, setAutoMode] = useState(true);
  const successSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio element
    successSoundRef.current = new Audio("/sounds/success-sound.mp3");
  }, []);

  const handleScanSuccess = (data: string, type: string) => {
    let parsedData;
    try {
      parsedData = JSON.parse(data);
      console.log("parsing data", parsedData);
    } catch (e) {
      parsedData = data;
    }

    // Play success sound
    if (successSoundRef.current) {
      successSoundRef.current
        .play()
        .catch((err) => console.error("Error playing sound:", err));
    }

    setLastScannedData(parsedData);
    setLastScannedType(type);
    setScanCount((prev) => prev + 1);

    // In auto mode, don't stop scanning - just continue for the next student
    if (!autoMode) {
      setIsScanning(false);
    }
  };

  const handleScanError = (error: string) => {
    console.error("Scan error:", error);
    if (!autoMode) {
      setIsScanning(false);
    }
  };

  const toggleAutoMode = () => {
    const newAutoMode = !autoMode;
    setAutoMode(newAutoMode);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">
          QR & Barcode Attendance Scanner
        </h1>

        {!isScanning ? (
          <div className="space-y-6">
            <Alert>
              <InfoIcon className="h-4 w-4" />
              <AlertTitle>How to use the attendance scanner</AlertTitle>
              <AlertDescription>
                <ol className="list-decimal pl-5 space-y-1 mt-2">
                  <li>Click "Start Scanning" to activate the camera</li>
                  <li>Show the student's QR code or barcode to the camera</li>
                  <li>
                    The system will automatically detect and scan the code
                  </li>
                  <li>A sound will play when attendance is marked</li>
                  <li>
                    The scanner will automatically prepare for the next student
                  </li>
                </ol>
              </AlertDescription>
            </Alert>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Scanner Settings</CardTitle>
                <CardDescription>
                  Configure how the scanner works
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-4">
                  <Switch
                    id="auto-mode"
                    checked={autoMode}
                    onCheckedChange={toggleAutoMode}
                  />
                  <Label htmlFor="auto-mode">Auto Scanning Mode</Label>
                  <span className="text-xs text-muted-foreground ml-2">
                    (Automatically continue scanning after each code)
                  </span>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={() => setIsScanning(true)}
              className="w-full py-6 text-lg flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700"
            >
              <Camera className="h-6 w-6" />
              Start Scanning
            </Button>

            {lastScannedData && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Last Scanned Code</CardTitle>
                  <CardDescription>Type: {lastScannedType}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm break-all bg-gray-100 dark:bg-gray-700 p-2 rounded">
                    {typeof lastScannedData === "object"
                      ? JSON.stringify(lastScannedData)
                      : lastScannedData}
                  </div>
                  <p className="text-xs mt-2 text-gray-500">
                    Total scans: {scanCount}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <BarcodeScanner
            isScanning={isScanning}
            onScanSuccess={handleScanSuccess}
            onScanError={handleScanError}
            onClose={() => setIsScanning(false)}
            autoMode={autoMode}
          />
        )}
      </div>
    </main>
  );
}
