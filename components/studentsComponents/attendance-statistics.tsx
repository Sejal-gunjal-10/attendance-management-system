"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  LineChart,
  PieChart,
} from "@/components/studentsComponents/charts";
import { BarChart3, LineChartIcon, PieChartIcon } from "lucide-react";

interface AttendanceDay {
  date: string;
  dayname: string;
  status: string;
}

interface AttendanceData {
  studentName: string;
  RollNo: string;
  Class: string;
  Section: string;
  days: AttendanceDay[];
  AttendanceDate: string;
  AttendanceStatus: string;
}

interface AttendanceStatisticsProps {
  attendanceData: AttendanceData;
}

export function AttendanceStatistics({
  attendanceData,
}: AttendanceStatisticsProps) {
  const [period, setPeriod] = useState("month");

  // Calculate attendance statistics
  const totalDays = attendanceData.days.length;
  const presentDays = attendanceData?.days?.filter(
    (day) => day.status === "Present",
  ).length;
  const absentDays = attendanceData.days.filter(
    (day) => day.status === "Absent",
  ).length;
  const unmarkedDays = totalDays - presentDays - absentDays;
  const attendancePercentage =
    totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  // Mock data for charts
  const pieChartData = [
    { name: "Present", value: presentDays, color: "#22c55e" },
    { name: "Absent", value: absentDays || 3, color: "#ef4444" }, // Add some mock data if none exists
    { name: "Late", value: 2, color: "#eab308" },
    { name: "Not Marked", value: unmarkedDays, color: "#94a3b8" },
  ];

  const barChartData = [
    { name: "Week 1", Present: 5, Absent: 0, Late: 0 },
    { name: "Week 2", Present: 4, Absent: 1, Late: 0 },
    { name: "Week 3", Present: 3, Absent: 1, Late: 1 },
    { name: "Week 4", Present: 4, Absent: 0, Late: 1 },
  ];

  const lineChartData = [
    { name: "Jan", attendance: 92 },
    { name: "Feb", attendance: 88 },
    { name: "Mar", attendance: 95 },
    { name: "Apr", attendance: 90 },
    { name: "May", attendance: attendancePercentage || 85 },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Attendance Statistics
              </CardTitle>
              <CardDescription>
                Detailed attendance analytics for {attendanceData.studentName}
              </CardDescription>
            </div>
            <Select defaultValue={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="semester">This Semester</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
              <TabsTrigger value="comparison">Comparison</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <PieChartIcon className="h-4 w-4" />
                      Attendance Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <PieChart data={pieChartData} />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <BarChart3 className="h-4 w-4" />
                      Weekly Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <BarChart data={barChartData} />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trends">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <LineChartIcon className="h-4 w-4" />
                    Attendance Trend
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[400px]">
                  <LineChart data={lineChartData} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="comparison">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BarChart3 className="h-4 w-4" />
                    Class Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[400px] pt-4">
                  <div className="flex h-full items-center justify-center">
                    <p className="text-muted-foreground">
                      Class comparison data will be available after the first
                      semester.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
