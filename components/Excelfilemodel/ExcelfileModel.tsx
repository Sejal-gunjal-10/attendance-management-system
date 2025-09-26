"use client";
import type React from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Download,
  Upload,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  download_sample_file,
  create_bulk_students,
} from "../ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";
import { saveAs } from "file-saver";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export function ExcelPopup({
  ExcelPopup,
  handleClose,
  refetchAllStudents,
}: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [downloadData, setDownloaddata] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const { toast } = useToast();
  const downloadExcel = async (data: BlobPart) => {
    console.log("data", data);
    setIsDownloading(true);
    try {
      const blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(blob, "sample.xlsx");
    } catch (error) {
      toast({
        title: "Error",
        description: error?.response?.data?.message,
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const { data: DownloadData } = useQuery({
    queryKey: ["DownloadData"],
    queryFn: async () => await download_sample_file(),
  });


  const { mutate: create_bulk_students_mutation, isPending } = useMutation({
    mutationFn: async (data: FormData) => await create_bulk_students(data),
    onSuccess: async (data) => {
      toast({
        title: "Success",
        description: data.message,
      });

      await refetchAllStudents();
      handleClose()
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error?.response?.data?.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmitbulkstudents = () => {
    const formData = new FormData();
    if (uploadedFile) {
      formData.append("studentexcel", uploadedFile);
    }
    create_bulk_students_mutation(formData);
  };

  useEffect(() => {
    if (DownloadData) {
      setDownloaddata(DownloadData);
    }
  }, [DownloadData]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check if file is Excel or CSV
      const validTypes = [
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "text/csv",
      ];

      if (
        validTypes.includes(file.type) ||
        file.name.endsWith(".csv") ||
        file.name.endsWith(".xlsx") ||
        file.name.endsWith(".xls")
      ) {
        setUploadedFile(file);
        setUploadStatus("success");

        // Here you would typically process the file
        console.log("File uploaded:", file.name);
      } else {
        setUploadStatus("error");
        setUploadedFile(null);
      }
    }
  };

  const resetUpload = () => {
    setUploadedFile(null);
    setUploadStatus("idle");
  };

  return (
    <Dialog open={ExcelPopup} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5" />
            Excel File Manager
          </DialogTitle>
          <DialogDescription>
            Download sample Excel files or import your own Excel/CSV files.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="download" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="download">Download</TabsTrigger>
            <TabsTrigger value="import">Import</TabsTrigger>
          </TabsList>

          <TabsContent value="download" className="space-y-4">
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">
                Download a sample Excel file with employee data.
              </div>

              <div className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Sample Students Data</h4>
                  </div>
                  <Button
                    onClick={() => downloadExcel(downloadData)}
                    className="gap-2"
                    disabled={isDownloading}
                  >
                    {isDownloading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    Download Excel
                  </Button>
                </div>

                <div className="text-xs text-muted-foreground">
                  Includes: FirstName, lastName, Email, password, fatherEmail
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="import" className="space-y-4">
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">
                Import Excel (.xlsx, .xls) files to process data.
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="file-upload">Select File</Label>
                  <Input
                    id="file-upload"
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleFileUpload}
                    className="cursor-pointer"
                  />
                </div>

                {uploadStatus === "success" && uploadedFile && (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      File "{uploadedFile.name}" uploaded successfully! Size:{" "}
                      {(uploadedFile.size / 1024).toFixed(2)} KB
                    </AlertDescription>
                  </Alert>
                )}

                {uploadStatus === "error" && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Please select a valid Excel (.xlsx, .xls) or CSV file.
                    </AlertDescription>
                  </Alert>
                )}

                {uploadedFile && (
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={resetUpload}>
                      Choose Different File
                    </Button>
                    <Button
                      onClick={handleSubmitbulkstudents}
                      className="gap-2"
                    >
                      {isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      Process File
                    </Button>
                  </div>
                )}
              </div>

              <div className="text-xs text-muted-foreground border-t pt-3">
                <strong>Supported formats:</strong> .xlsx, .xls, .csv
                <br />
                <strong>Max file size:</strong> 10MB
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
