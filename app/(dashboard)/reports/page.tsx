"use client";
import { useState } from "react";
import {
  BarChart,
  Calendar,
  Download,
  FileText,
  Printer,
  Users,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { useSections } from "@/lib/sectionContext";
import useGetAllClasses from "@/hooks/useGetAllClassess";
import GenrateWeeklyReport from "@/components/GenrateWeeklyReport/GenrateWeeklyReport";
import {
  genrate_Weekly_Reports,
  genrate_Monthly_Reports,
} from "@/components/ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";

export default function ReportsPage() {
  // Form state
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedWeek, setSelectedWeek] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [activeTab, setActiveTab] = useState("week");

  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [showMonths, setShowMonths] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();
  const { sections, fetchSections } = useSections();
  const { data: fetchAllClassess, isLoading: classesLoading } =
    useGetAllClasses();

  const organizationId = authAdmin?._id
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;

  // Date calculations
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth();
  const getDays = new Date().getDate();
  const today = date.toISOString().split("T")[0];
  const week = Math.ceil(getDays / 7);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Query setup for weekly reports
  const weeklyQuery = {
    className: selectedClass,
    week: selectedWeek,
    organizationId: organizationId,
    currentdate: today,
    ...(selectedSection && { section: selectedSection }),
  };

  // Query setup for monthly reports
  const monthlyQuery = {
    className: selectedClass,
    month: selectedMonth,
    organizationId: organizationId,
    year: year,
    ...(selectedSection && { section: selectedSection }),
  };

  const {
    data: weeklyReportData,
    isLoading: isWeeklyLoading,
    error: weeklyError,
    refetch: refetchWeekly,
  } = useQuery({
    queryKey: [
      "weeklyReport",
      selectedClass,
      selectedSection,
      selectedWeek,
      organizationId,
    ],
    queryFn: () => genrate_Weekly_Reports(weeklyQuery),
    enabled: false,
  });

  useEffect(() => {
    if (weeklyError) {
      toast({
        title: "Error",
        description:
          weeklyError?.response?.data?.message || "Something went wrong",
        variant: "destructive",
      });
    }
  }, [weeklyError, toast]);

  const {
    data: monthlyReportData,
    isLoading: isMonthlyLoading,
    error: monthlyError,
    refetch: refetchMonthly,
  } = useQuery({
    queryKey: [
      "monthlyReport",
      selectedClass,
      selectedSection,
      selectedMonth,
      organizationId,
    ],
    queryFn: () => genrate_Monthly_Reports(monthlyQuery),
    enabled: false,
  });

  useEffect(() => {
    if (monthlyError) {
      toast({
        title: "Error",
        description:
          monthlyError?.response?.data?.message || "Something went wrong",
        variant: "destructive",
      });
    }
  }, [monthlyError, toast]);

  // Form validation
  const isFormValid = () => {
    if (!selectedClass) return false;
    if (activeTab === "week" && !selectedWeek) return false;
    if (activeTab === "month" && !selectedMonth) return false;
    return true;
  };

  // Handle class selection
  const handleClassChange = (value: string) => {
    setSelectedClass(value);
    setSelectedSection("");
    setError("");
    if (value && value !== "All") {
      console.log("value", value);
      fetchSections(value, organizationId);
    }
  };

  // Generate report function
  const handleGenerateReport = async () => {
    if (!isFormValid()) {
      setError("Please fill in all required fields");
      return;
    }

    setIsGenerating(true);
    setError("");
    setProgress(0);
    setReportGenerated(false);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      if (activeTab === "week") {
        await refetchWeekly();
      } else {
        await refetchMonthly();
      }

      clearInterval(progressInterval);
      setProgress(100);

      setTimeout(() => {
        setReportGenerated(true);
        setIsGenerating(false);
        setProgress(0);
      }, 500);
    } catch (err) {
      setError("Failed to generate report. Please try again.");
      setIsGenerating(false);
      setProgress(0);
    }
  };

  // Reset form
  const handleReset = () => {
    setSelectedClass("");
    setSelectedSection("");
    setSelectedWeek("");
    setSelectedMonth("");
    setShowMonths(false);
    setReportGenerated(false);
    setError("");
    setProgress(0);
  };

  // Print function
  const handlePrint = () => {
    window.print();
  };

  // Export function
  const handleExport = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      const reportContent =
        document.getElementById("report-content")?.innerHTML;
      if (reportContent) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Attendance Report</title>
              <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                table { border-collapse: collapse; width: 100%; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; font-weight: bold; }
                .text-center { text-align: center; }
                .header { margin-bottom: 20px; }
                .badge { background: #e5e7eb; padding: 2px 8px; border-radius: 4px; font-size: 12px; }
              </style>
            </head>
            <body>
              <div class="header">
                <h1>Attendance Report</h1>
                <p>Generated on: ${new Date().toLocaleDateString()}</p>
              </div>
              ${reportContent}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const currentReportData =
    activeTab === "week" ? weeklyReportData : monthlyReportData?.data;
  const isCurrentlyLoading =
    activeTab === "week" ? isWeeklyLoading : isMonthlyLoading;
  const currentError = activeTab === "week" ? weeklyError : monthlyError;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BarChart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Reports & Analytics
              </h1>
              <p className="text-muted-foreground">
                Generate and manage attendance reports
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardContent className="p-6">
          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Progress Bar */}
          {isGenerating && (
            <div className="mb-6 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Generating report...
                </span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}

          <div className="grid gap-6">
            {/* Form Section */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Class Information */}
              <Card className="border-muted/40">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    Class Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="class" className="text-sm font-medium">
                      Select Class <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={selectedClass}
                      onValueChange={handleClassChange}
                    >
                      <SelectTrigger id="class" className="bg-background">
                        <SelectValue placeholder="Choose a class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Classes</SelectItem>
                        {fetchAllClassess?.data?.map((classData: any) => (
                          <SelectItem
                            key={classData?.id}
                            value={classData?.className}
                          >
                            {classData?.className}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedClass && (
                      <Badge variant="secondary" className="mt-2">
                        {selectedClass}
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="section" className="text-sm font-medium">
                      Select Section
                    </Label>
                    <Select
                      value={selectedSection}
                      onValueChange={setSelectedSection}
                      disabled={!selectedClass || selectedClass === "All"}
                    >
                      <SelectTrigger id="section" className="bg-background">
                        <SelectValue placeholder="Choose a section (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        {sections?.map((section: any) => (
                          <SelectItem key={section} value={section}>
                            {section}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedSection && (
                      <Badge variant="secondary" className="mt-2">
                        Section {selectedSection}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Report Period */}
              <Card className="border-muted/40">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    Report Period
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs
                    value={activeTab}
                    onValueChange={setActiveTab}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                      <TabsTrigger
                        value="week"
                        className="flex items-center gap-2"
                      >
                        <Calendar className="h-4 w-4" />
                        Weekly
                      </TabsTrigger>
                      <TabsTrigger
                        value="month"
                        className="flex items-center gap-2"
                      >
                        <Calendar className="h-4 w-4" />
                        Monthly
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="week" className="space-y-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="week-select"
                          className="text-sm font-medium"
                        >
                          Select Week{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={selectedWeek}
                          onValueChange={setSelectedWeek}
                        >
                          <SelectTrigger
                            id="week-select"
                            className="bg-background"
                          >
                            <SelectValue placeholder="Choose a week" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: week }, (_, index) => (
                              <SelectItem
                                key={index}
                                value={`week${index + 1}`}
                              >
                                Week {index + 1} ({monthNames[month]})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {selectedWeek && (
                          <Badge variant="secondary" className="mt-2">
                            {selectedWeek} - {monthNames[month]} {year}
                          </Badge>
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="month" className="space-y-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="year-select"
                          className="text-sm font-medium"
                        >
                          Select Year
                        </Label>
                        <Select
                          value={showMonths ? "year" : ""}
                          onValueChange={(value) => {
                            if (value === "year") {
                              setShowMonths(true);
                            }
                          }}
                        >
                          <SelectTrigger
                            id="year-select"
                            className="bg-background"
                          >
                            <SelectValue placeholder="Choose a year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="year">{year}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {showMonths && (
                        <div className="space-y-2">
                          <Label
                            htmlFor="month-select"
                            className="text-sm font-medium"
                          >
                            Select Month{" "}
                            <span className="text-destructive">*</span>
                          </Label>
                          <Select
                            value={selectedMonth}
                            onValueChange={setSelectedMonth}
                          >
                            <SelectTrigger
                              id="month-select"
                              className="bg-background"
                            >
                              <SelectValue placeholder="Choose a month" />
                            </SelectTrigger>
                            <SelectContent>
                              {monthNames.map((month, index) => (
                                <SelectItem key={index} value={month}>
                                  {month}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {selectedMonth && (
                            <Badge variant="secondary" className="mt-2">
                              {selectedMonth} {year}
                            </Badge>
                          )}
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-4 border-t">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Info className="h-4 w-4" />
                <span>Fields marked with * are required</span>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  disabled={isGenerating}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset Form
                </Button>

                <Button
                  onClick={handleGenerateReport}
                  disabled={!isFormValid() || isGenerating}
                  className="min-w-[160px]"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Report
                    </>
                  )}
                </Button>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Report Display */}
            <div className="min-h-[400px]">
              {reportGenerated && currentReportData ? (
                <div className="space-y-6">
                  {/* Report Header */}
                  <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <h3 className="font-semibold text-green-900">
                          {activeTab === "week" ? "Weekly" : "Monthly"} Report
                          Generated Successfully
                        </h3>
                        <p className="text-sm text-green-700">
                          Report generated on {new Date().toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Report Metadata */}
                  <div className="flex flex-wrap gap-2 p-4 bg-muted/20 rounded-lg">
                    <Badge variant="outline">Class: {selectedClass}</Badge>
                    {selectedSection && (
                      <Badge variant="outline">
                        Section: {selectedSection}
                      </Badge>
                    )}
                    <Badge variant="outline">
                      Period:{" "}
                      {activeTab === "week"
                        ? selectedWeek
                        : `${selectedMonth} ${year}`}
                    </Badge>
                    <Badge variant="outline">
                      Generated: {new Date().toLocaleDateString()}
                    </Badge>
                  </div>

                  {/* Report Content */}
                  <div
                    id="report-content"
                    className="bg-white rounded-lg border p-6"
                  >
                    <GenrateWeeklyReport
                      weeklyreport={weeklyReportData}
                      monthlywiseData={monthlyReportData?.data}
                      checkwiklyormonthlyreport={activeTab === "week"}
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <div className="mx-auto w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">
                      Ready to Generate Report
                    </h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Fill in the form above and click "Generate Report" to
                      create a detailed attendance report for your selected
                      class and time period.
                    </p>
                  </div>

                  {!isFormValid() && (
                    <Alert className="max-w-md mx-auto">
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        Please select a class and{" "}
                        {activeTab === "week" ? "week" : "month"} to continue.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
