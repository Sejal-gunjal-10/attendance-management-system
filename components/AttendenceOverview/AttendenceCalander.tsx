"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import {
  CalendarDays,
  Users,
  UserCheck,
  UserX,
  TrendingUp,
} from "lucide-react";

interface AttendanceData {
  date: string;
  presentCount: number;
  absentCount: number;
  percentage: string;
  status: string;
}

interface ApiResponse {
  statuscode: number;
  data: AttendanceData[];
  message: string;
  success: boolean;
}

// Mock API function - replace with your actual API call
const fetchAttendanceData = async (): Promise<ApiResponse> => {
  // Simulate API call with your provided data
  return {
    statuscode: 200,
    data: [
      {
        date: "2025-02-01",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "No Data",
      },
      {
        date: "2025-02-02",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "No Data",
      },
      {
        date: "2025-02-03",
        presentCount: 42,
        absentCount: 3,
        percentage: "93.33",
        status: "Good",
      },
      {
        date: "2025-02-04",
        presentCount: 38,
        absentCount: 7,
        percentage: "84.44",
        status: "Average",
      },
      {
        date: "2025-02-05",
        presentCount: 45,
        absentCount: 0,
        percentage: "100.00",
        status: "Excellent",
      },
      {
        date: "2025-02-06",
        presentCount: 41,
        absentCount: 4,
        percentage: "91.11",
        status: "Good",
      },
      {
        date: "2025-02-07",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "Holiday",
      },
      {
        date: "2025-02-08",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "Holiday",
      },
      {
        date: "2025-02-09",
        presentCount: 40,
        absentCount: 5,
        percentage: "88.89",
        status: "Average",
      },
      {
        date: "2025-02-10",
        presentCount: 44,
        absentCount: 1,
        percentage: "97.78",
        status: "Excellent",
      },
      {
        date: "2025-02-11",
        presentCount: 42,
        absentCount: 3,
        percentage: "93.33",
        status: "Good",
      },
      {
        date: "2025-02-12",
        presentCount: 43,
        absentCount: 2,
        percentage: "95.56",
        status: "Excellent",
      },
      {
        date: "2025-02-13",
        presentCount: 41,
        absentCount: 4,
        percentage: "91.11",
        status: "Good",
      },
      {
        date: "2025-02-14",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "Holiday",
      },
      {
        date: "2025-02-15",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "Holiday",
      },
      {
        date: "2025-02-16",
        presentCount: 42,
        absentCount: 3,
        percentage: "93.33",
        status: "Good",
      },
      {
        date: "2025-02-17",
        presentCount: 43,
        absentCount: 2,
        percentage: "95.56",
        status: "Excellent",
      },
      {
        date: "2025-02-18",
        presentCount: 45,
        absentCount: 0,
        percentage: "100.00",
        status: "Excellent",
      },
      {
        date: "2025-02-19",
        presentCount: 41,
        absentCount: 4,
        percentage: "91.11",
        status: "Good",
      },
      {
        date: "2025-02-20",
        presentCount: 42,
        absentCount: 3,
        percentage: "93.33",
        status: "Good",
      },
      {
        date: "2025-02-21",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "Holiday",
      },
      {
        date: "2025-02-22",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "Holiday",
      },
      {
        date: "2025-02-23",
        presentCount: 44,
        absentCount: 1,
        percentage: "97.78",
        status: "Excellent",
      },
      {
        date: "2025-02-24",
        presentCount: 43,
        absentCount: 2,
        percentage: "95.56",
        status: "Excellent",
      },
      {
        date: "2025-02-25",
        presentCount: 42,
        absentCount: 3,
        percentage: "93.33",
        status: "Good",
      },
      {
        date: "2025-02-26",
        presentCount: 44,
        absentCount: 1,
        percentage: "97.78",
        status: "Excellent",
      },
      {
        date: "2025-02-27",
        presentCount: 43,
        absentCount: 2,
        percentage: "95.56",
        status: "Excellent",
      },
      {
        date: "2025-02-28",
        presentCount: 0,
        absentCount: 0,
        percentage: "0.00",
        status: "Holiday",
      },
    ],
    message: "Daily attendance record fetched",
    success: true,
  };
};

const getStatusColor = (status: string, percentage: number) => {
  if (status === "Holiday") return "bg-gray-400";
  if (status === "No Data") return "bg-gray-300";
  if (percentage >= 95) return "bg-green-500";
  if (percentage >= 90) return "bg-blue-500";
  if (percentage >= 80) return "bg-yellow-500";
  if (percentage >= 70) return "bg-orange-500";
  return "bg-red-500";
};

const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case "Excellent":
      return "default";
    case "Good":
      return "secondary";
    case "Average":
      return "outline";
    case "Holiday":
      return "secondary";
    default:
      return "destructive";
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return {
    dayName: days[date.getDay()],
    day: date.getDate(),
    month: months[date.getMonth()],
    fullDate: `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`,
    dayOfWeek: date.getDay(), // 0 = Sunday, 1 = Monday, etc.
  };
};

// Create calendar grid with proper day positioning

export default function AttendanceCalendar({ getClassWisedata }: any) {
  const [attendanceData, setAttendanceData] = useState<AttendanceData[]>([]);
  const [loading, setLoading] = useState(true);

  const createCalendarGrid = (attendanceData: any) => {
    // Create a map of date to attendance data
    const dataMap = new Map();
    attendanceData?.monthAttendanceData?.forEach((data: any) => {
      dataMap.set(data.date, data);
    });

    console.log("dataMap", dataMap);

    const monthname = [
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

    const monthIndex = monthname.indexOf(attendanceData?.monthName);

    const firstDay = new Date(attendanceData?.year, monthIndex, 1);
    const lastDay = new Date(attendanceData?.year, monthIndex, 0);

    let startDayOfWeek = firstDay.getDay() - 1;

    if (startDayOfWeek < 0) startDayOfWeek = 6;

    const calendarGrid: (AttendanceData | null)[] = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startDayOfWeek; i++) {
      calendarGrid.push(null);
    }

    // Add all days of February
    for (let day = 1; day <= dataMap.size; day++) {
      const dateString = `${attendanceData?.year}-${(monthIndex + 1).toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;

      console.log("dateString", dateString);

      const data = dataMap.get(dateString);

      console.log("data", data);

      if (data) {
        calendarGrid.push(data);
      } else {
        // Create placeholder data for missing days
        calendarGrid.push({
          date: dateString,
          presentCount: 0,
          absentCount: 0,
          percentage: "0.00",
          status: "No Data",
        });
      }
    }

    return calendarGrid;
  };

  useEffect(() => {
    if (getClassWisedata?.data?.monthAttendanceData.length > 0) {
      setAttendanceData(getClassWisedata?.data);
    }
  }, [getClassWisedata]);

  //   if (loading) {
  //     return (
  //       <Card className="w-full max-w-4xl mx-auto">
  //         <CardHeader>
  //           <CardTitle className="flex items-center gap-2">
  //             <CalendarDays className="h-5 w-5" />
  //             Attendance Calendar
  //           </CardTitle>
  //         </CardHeader>

  //       </Card>
  //     )
  //   }

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  console.log("attendanceData", attendanceData);
  const calendarGrid = createCalendarGrid(attendanceData);

  return (
    <TooltipProvider delayDuration={0}>
      <Card className="w-full  mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5" />
            Attendance Calendar - February 2025
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Week day headers */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center text-sm font-medium text-muted-foreground p-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendarGrid.map((dayData, index) => {
              if (!dayData) {
                // Empty cell for days before the month starts
                return <div key={`empty-${index}`} className="h-20"></div>;
              }

              const { dayName, day, fullDate } = formatDate(dayData.date);
              const percentage = Number.parseFloat(dayData.percentage);
              const totalStudents = dayData.presentCount + dayData.absentCount;

              return (
                <Tooltip key={dayData.date}>
                  <TooltipTrigger asChild>
                    <div
                      className={`
                        relative h-20 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md
                        ${getStatusColor(dayData.status, percentage)}
                        ${dayData.status === "Holiday" || dayData.status === "No Data" ? "opacity-60" : ""}
                      `}
                    >
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <div className="text-lg font-bold">{day}</div>
                        <div className="text-xs opacity-90">{dayName}</div>
                        {dayData.status !== "Holiday" &&
                          dayData.status !== "No Data" && (
                            <div className="text-xs font-medium">
                              {percentage.toFixed(1)}%
                            </div>
                          )}
                        {(dayData.status === "Holiday" ||
                          dayData.status === "No Data") && (
                          <div className="text-xs">{dayData.status}</div>
                        )}
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="p-4 max-w-xs">
                    <div className="space-y-3">
                      <div className="font-semibold text-base">{fullDate}</div>

                      {dayData.status === "Holiday" ? (
                        <div className="text-center">
                          <Badge variant="secondary">Holiday</Badge>
                        </div>
                      ) : dayData.status === "No Data" ? (
                        <div className="text-center">
                          <Badge variant="destructive">No Data Available</Badge>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2">
                              <UserCheck className="h-4 w-4 text-green-600" />
                              <div>
                                <div className="text-sm font-medium">
                                  Present:
                                </div>
                                <div className="text-lg font-bold text-green-600">
                                  {dayData.presentCount} students
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <UserX className="h-4 w-4 text-red-600" />
                              <div>
                                <div className="text-sm font-medium">
                                  Absent:
                                </div>
                                <div className="text-lg font-bold text-red-600">
                                  {dayData.absentCount} students
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="h-4 w-4" />
                              <span className="text-sm">Percentage:</span>
                              <span className="font-bold">
                                {percentage.toFixed(1)}%
                              </span>
                            </div>
                            <Badge
                              variant={getStatusBadgeVariant(dayData.status)}
                            >
                              {dayData.status}
                            </Badge>
                          </div>

                          {totalStudents > 0 && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Users className="h-4 w-4" />
                              Total: {totalStudents} students
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <h4 className="text-sm font-medium mb-3">
              Attendance Status Legend
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Excellent (95%+)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>Good (90-94%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span>Average (80-89%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded"></div>
                <span>Poor (70-79%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-400 rounded"></div>
                <span>Holiday/No Data</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
