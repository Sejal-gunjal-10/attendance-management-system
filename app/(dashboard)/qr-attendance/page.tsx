"use client";
import { useState, useEffect } from "react";
import { Camera, Download, QrCode, RefreshCw, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QRCodeSVG } from "@/components/qr-code";
import { useToast } from "@/components/ui/use-toast";
import { Badge } from "@/components/ui/badge";
import { QRScanner } from "@/components/QrScanner/QrScanner";
import ScannerHome from "@/components/ScannerHome/ScannerHome";

export default function QRAttendancePage() {
  const [selectedClass, setSelectedClass] = useState("10-A");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedSubject, setSelectedSubject] = useState("math");
  const [selectedValidity, setSelectedValidity] = useState("15");
  const [qrValue, setQrValue] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState("");
  const [scanHistory, setScanHistory] = useState<
    Array<{
      id: number;
      class: string;
      subject: string;
      date: string;
      time: string;
      students: number;
    }>
  >([]);
  const { toast } = useToast();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">QR Attendance</h2>
          <p className="text-muted-foreground">
            Generate and scan QR codes for quick attendance marking
          </p>
        </div>
      </div>

      <Tabs defaultValue="generate" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Scan QR Code</CardTitle>
            <CardDescription>
              Scan a student&apos;s QR code to mark attendance
            </CardDescription>
          </CardHeader>

          <ScannerHome />
        </Card>
      </Tabs>
    </div>
  );
}
