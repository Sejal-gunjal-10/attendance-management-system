// "use client";

// import { useState } from "react";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { useEffect } from "react";
// import { motion } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import {
//   CalendarIcon,
//   CheckCircle2,
//   Download,
//   Filter,
//   Printer,
//   XCircle,
// } from "lucide-react";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import { get } from "node:http";

// interface AttendanceDay {
//   date: string;
//   dayname: string;
//   status: string;
// }

// interface StudentAttendance {
//   studentName: string;
//   RollNo: string;
//   Class: string;
//   Section: string;
//   absentDays: number;
//   days: AttendanceDay[];
//   holydayName: string;
//   lateDays: number;
//   presentDays: number;
//   upcommingDays: number;
// }

// interface ApiResponse {
//   statuscode: number;
//   data: StudentAttendance[];
//   message: string;
//   success: boolean;
// }

// export function AttendanceCalendar({
//   attendanceData,
//   setSelectedMonth,
//   setSelectedYear,
//   selectedMonth,
//   selectedYear,
// }: any) {
//   // const [selectedMonth, setSelectedMonths] = useState("05");

//   if (!attendanceData) {
//     return <div>No attendance data available</div>;
//   }

//   // Helper function to determine if a day is a holiday
//   const isHoliday = (day: AttendanceDay) => {
//     return (
//       day.status.toLowerCase().includes("holiday") || day.dayname === "Sunday"
//     );
//   };

//   const MonthName = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];

//   const getStatusStyling = (day: AttendanceDay) => {
//     if (day.status === "Present") {
//       return {
//         bgClass: "bg-green-50 dark:bg-green-950/20",
//         badgeClass:
//           "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300",
//         icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
//       };
//     } else if (day.status === "Absent") {
//       return {
//         bgClass: "bg-red-50 dark:bg-red-950/20",
//         badgeClass:
//           "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300",
//         icon: <XCircle className="h-5 w-5 text-red-500" />,
//       };
//     } else if (isHoliday(day)) {
//       return {
//         bgClass: "bg-purple-50 dark:bg-purple-950/20",
//         badgeClass:
//           "border-purple-200 bg-purple-100 text-purple-800 dark:border-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
//         icon: null,
//       };
//     } else {
//       // Unmarked days
//       return {
//         bgClass: "bg-gray-50 dark:bg-gray-950/20",
//         badgeClass:
//           "border-gray-200 bg-gray-100 text-gray-800 dark:border-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
//         icon: null,
//       };
//     }
//   };

//   const [currentIndex, setCurrentIndex] = useState(new Date().getMonth());

//       useEffect(()=>{
//          if(currentIndex){
//             setSelectedMonth(MonthName[currentIndex])
//          }
//       },[currentIndex])

//   const nextSlide = () => {
//     setCurrentIndex((prev) => (prev + 1) % MonthName.length);
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev - 1 + MonthName.length) % MonthName.length);
//   };

//   const getIndex = () => {
//     const index = MonthName.indexOf(selectedMonth)+1;
//     return index;
//   };

//   const totalWorkingDays = attendanceData?.days?.filter(
//     (day) => !isHoliday(day)
//   ).length;
//   const presentDays = attendanceData.presentDays;
//   const absentDays = attendanceData.absentDays;
//   const attendancePercentage =
//     totalWorkingDays > 0
//       ? Math.round((presentDays / totalWorkingDays) * 100)
//       : 0;

//   const weeks = [];
//   let currentWeek = [];

//   const firstDay = new Date(`2025-${getIndex()}-01`);
//   const dayOfWeek = firstDay.getDay();

//   for (let i = 0; i < dayOfWeek; i++) {
//     currentWeek.push(null);
//   }

//   // Add the actual days
//   for (const day of attendanceData?.days) {
//     const [year, month, date] = day.date.split("-");
//       let getCorrectIndex = getIndex() < 10 ? `0${getIndex()}` : getIndex();
//        if (month === getCorrectIndex) {
//       if (currentWeek.length === 7) {
//         weeks.push(currentWeek);
//         currentWeek = [];
//       }
//       currentWeek.push(day);
//     }
//   }

//   if (currentWeek.length > 0) {
//     // Pad with empty days at the end if needed
//     while (currentWeek.length < 7) {
//       currentWeek.push(null);
//     }
//     weeks.push(currentWeek);
//   }

//   return (
//     <div className="space-y-6">
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <CalendarIcon className="h-5 w-5 text-primary" />
//             Attendance Overview
//           </CardTitle>
//           <CardDescription>
//             Monthly attendance record for {attendanceData.studentName} (Roll No:{" "}
//             {attendanceData.RollNo})
//           </CardDescription>

//           <div className="flex items-center w-full justify-between mb-6">
//             {/* Previous Button */}
//             <motion.button
//               onClick={prevSlide}
//               className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//             </motion.button>

//             {/* Month Display */}
//             <div className="flex-1 text-center mx-6">
//               <motion.div
//                 key={currentIndex}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.3, ease: "easeInOut" }}
//               >
//                 <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
//                   {MonthName[currentIndex]}
//                 </h2>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   Month {currentIndex + 1} of 12
//                 </p>
//               </motion.div>
//             </div>

//             {/* Next Button */}
//             <motion.button
//               onClick={nextSlide}
//               className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//             </motion.button>
//           </div>
//         </CardHeader>

//         <CardContent>
//           <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
//             <Card className="bg-blue-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">
//                   Working Days
//                 </div>
//                 <div className="text-2xl font-bold">{totalWorkingDays}</div>
//               </CardContent>
//             </Card>
//             <Card className="bg-green-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">
//                   Present
//                 </div>
//                 <div className="text-2xl font-bold">{presentDays}</div>
//               </CardContent>
//             </Card>
//             <Card className="bg-red-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">
//                   Absent
//                 </div>
//                 <div className="text-2xl font-bold">{absentDays}</div>
//               </CardContent>
//             </Card>
//             <Card className="bg-gray-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">
//                   Attendance
//                 </div>
//                 <div className="text-2xl font-bold">
//                   {attendancePercentage}%
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           <div className="mb-4 flex items-center justify-between">
//             <h3 className="text-lg font-semibold">Monthly Calendar</h3>
//             <div className="text-sm text-muted-foreground">
//               Class: {attendanceData.Class}{" "}
//               {attendanceData.Section && `- Section: ${attendanceData.Section}`}
//             </div>
//           </div>

//           <div className="rounded-lg border">
//             {/* Calendar header */}
//             <div className="grid grid-cols-7 gap-px border-b bg-muted">
//               {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
//                 <div key={day} className="p-2 text-center font-medium">
//                   {day}
//                 </div>
//               ))}
//             </div>

//             {/* Calendar body */}
//             <div className="divide-y">
//               {weeks.map((week, weekIndex) => (
//                 <div key={weekIndex} className="grid grid-cols-7 gap-px">
//                   {week.map((day, dayIndex) => {
//                     const styling = day ? getStatusStyling(day) : null;

//                     return (
//                       <div
//                         key={dayIndex}
//                         className={`min-h-[80px] p-2 transition-colors hover:bg-muted/50 ${
//                           day ? styling?.bgClass : "bg-muted/20"
//                         }`}
//                       >
//                         {day && (
//                           <>
//                             <div className="flex justify-between">
//                               <span className="font-medium">
//                                 {day.date.split("-")[2]}
//                               </span>
//                               {styling?.icon && <span>{styling.icon}</span>}
//                             </div>
//                             <div className="mt-1 text-xs text-muted-foreground">
//                               {day.dayname}
//                             </div>

//                             {/* Display status badge */}
//                             {day.status && (
//                               <Badge
//                                 variant="outline"
//                                 className={`mt-2 text-xs ${styling?.badgeClass}`}
//                               >
//                                 {isHoliday(day)
//                                   ? day.status.includes("Holiday")
//                                     ? day.status.replace("Holiday - ", "")
//                                     : "Holiday"
//                                   : day.status}
//                               </Badge>
//                             )}

//                             {/* Additional info for unmarked days */}
//                             {!day.status && !isHoliday(day) && (
//                               <Badge
//                                 variant="outline"
//                                 className={`mt-2 text-xs ${styling?.badgeClass}`}
//                               >
//                                 Not Marked
//                               </Badge>
//                             )}
//                           </>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Legend - Updated to remove half day and not marked */}
//           <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-green-500"></div>
//               <span className="text-sm">Present</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-red-500"></div>
//               <span className="text-sm">Absent</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-purple-500"></div>
//               <span className="text-sm">Holiday</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-600"></div>
//               <span className="text-sm">Unmarked</span>
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// "use client"

// import { useState, useEffect } from "react"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { motion } from "framer-motion"
// import { ChevronLeft, ChevronRight } from "lucide-react"
// import { CalendarIcon, CheckCircle2, XCircle } from "lucide-react"

// interface AttendanceDay {
//   date: string
//   dayname: string
//   status: string
// }

// interface StudentAttendance {
//   studentName: string
//   RollNo: string
//   Class: string
//   Section: string
//   absentDays: number
//   days: AttendanceDay[]
//   holydayName: string
//   lateDays: number
//   presentDays: number
//   upcommingDays: number
// }

// export function AttendanceCalendar({
//   attendanceData,
//   setSelectedMonth,
//   setSelectedYear,
//   selectedMonth,
//   selectedYear,
// }: any)

// {
//   const MonthName = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ]

//   // Initialize currentIndex based on selectedMonth or current month
//   const [currentIndex, setCurrentIndex] = useState(() => {
//     if (selectedMonth) {
//       const index = MonthName.findIndex((month) => month.toLowerCase() === selectedMonth.toLowerCase())
//       return index !== -1 ? index : new Date().getMonth()
//     }
//     return new Date().getMonth()
//   })

//   // Update selectedMonth when currentIndex changes

//   useEffect(() => {
//     const monthName = MonthName[currentIndex]
//     if (setSelectedMonth && monthName !== selectedMonth) {
//       setSelectedMonth(monthName)
//     }
//   }, [currentIndex, setSelectedMonth, selectedMonth, MonthName])

//   if (!attendanceData) {
//     return <div>No attendance data available</div>
//   }

//   // Helper function to determine if a day is a holiday
//   const isHoliday = (day: AttendanceDay) => {
//     return day.status.toLowerCase().includes("holiday") || day.dayname === "Sunday"
//   }

//   const getStatusStyling = (day: AttendanceDay) => {
//     if (day.status === "Present") {
//       return {
//         bgClass: "bg-green-50 dark:bg-green-950/20",
//         badgeClass:
//           "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300",
//         icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
//       }
//     } else if (day.status === "Absent") {
//       return {
//         bgClass: "bg-red-50 dark:bg-red-950/20",
//         badgeClass: "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300",
//         icon: <XCircle className="h-5 w-5 text-red-500" />,
//       }
//     } else if (isHoliday(day)) {
//       return {
//         bgClass: "bg-purple-50 dark:bg-purple-950/20",
//         badgeClass:
//           "border-purple-200 bg-purple-100 text-purple-800 dark:border-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
//         icon: null,
//       }
//     } else {
//       return {
//         bgClass: "bg-gray-50 dark:bg-gray-950/20",
//         badgeClass:
//           "border-gray-200 bg-gray-100 text-gray-800 dark:border-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
//         icon: null,
//       }
//     }
//   }

//   const nextSlide = () => {
//     setCurrentIndex((prev) => (prev + 1) % MonthName.length)
//   }

//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev - 1 + MonthName.length) % MonthName.length)
//   }

//   // Get current month number (1-12) for filtering
//   const getCurrentMonthNumber = () => {
//     return currentIndex + 1
//   }

//   // Format month number to match date format (01, 02, etc.)
//   const getFormattedMonth = () => {
//     const monthNum = getCurrentMonthNumber()
//     return monthNum < 10 ? `0${monthNum}` : `${monthNum}`
//   }

//   // Filter days for current selected month
//   const currentMonthDays =
//     attendanceData?.days?.filter((day) => {
//       const [year, month, date] = day.date.split("-")
//       return month === getFormattedMonth()
//     }) || []

//   const totalWorkingDays = currentMonthDays.filter((day) => !isHoliday(day)).length
//   const presentDays = currentMonthDays.filter((day) => day.status === "Present").length
//   const absentDays = currentMonthDays.filter((day) => day.status === "Absent").length
//   const attendancePercentage = totalWorkingDays > 0 ? Math.round((presentDays / totalWorkingDays) * 100) : 0

//   // Build calendar weeks
//   const weeks = []
//   let currentWeek = []

//   // Get first day of the month and its day of week
//   const currentYear = selectedYear || new Date().getFullYear()
//   const firstDay = new Date(currentYear, currentIndex, 1)
//   const dayOfWeek = firstDay.getDay()

//   for (let i = 0; i < dayOfWeek; i++) {
//     currentWeek.push(null)
//   }

//   // Add the actual days for current month
//   for (const day of currentMonthDays) {
//     if (currentWeek.length === 7) {
//       weeks.push(currentWeek)
//       currentWeek = []
//     }
//     currentWeek.push(day)
//   }

//   // Fill remaining cells in the last week
//   if (currentWeek.length > 0) {
//     while (currentWeek.length < 7) {
//       currentWeek.push(null)
//     }
//     weeks.push(currentWeek)
//   }

//   return (
//     <div className="space-y-6">
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <CalendarIcon className="h-5 w-5 text-primary" />
//             Attendance Overview
//           </CardTitle>
//           <CardDescription>
//             Monthly attendance record for {attendanceData.studentName} (Roll No: {attendanceData.RollNo})
//           </CardDescription>

//           <div className="flex items-center w-full justify-between mb-6">
//             {/* Previous Button */}
//             <motion.button
//               onClick={prevSlide}
//               className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//             </motion.button>

//             {/* Month Display */}
//             <div className="flex-1 text-center mx-6">
//               <motion.div
//                 key={currentIndex}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.3, ease: "easeInOut" }}
//               >
//                 <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
//                   {MonthName[currentIndex]}
//                 </h2>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">Month {currentIndex + 1} of 12</p>
//               </motion.div>
//             </div>

//             {/* Next Button */}
//             <motion.button
//               onClick={nextSlide}
//               className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//             </motion.button>
//           </div>
//         </CardHeader>

//         <CardContent>
//           <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
//             <Card className="bg-blue-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">Open School in This Month</div>
//                 <div className="text-2xl font-bold">{attendanceData?.openschool}</div>
//               </CardContent>
//             </Card>
//             <Card className="bg-green-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">Present</div>
//                 <div className="text-2xl font-bold">{attendanceData?.presentDays}</div>
//               </CardContent>
//             </Card>
//             <Card className="bg-red-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">Absent</div>
//                 <div className="text-2xl font-bold">{attendanceData?.absentDays}</div>
//               </CardContent>
//             </Card>
//             <Card className="bg-gray-50">
//               <CardContent className="p-4">
//                 <div className="text-sm font-medium text-muted-foreground">Attendance</div>
//                 <div className="text-2xl font-bold">{attendanceData?.persentageCurrentMonth}%</div>
//               </CardContent>
//             </Card>
//           </div>

//           <div className="mb-4 flex items-center justify-between">
//             <h3 className="text-lg font-semibold">Monthly Calendar</h3>
//             <div className="text-sm text-muted-foreground">
//               Class: {attendanceData.Class} {attendanceData.Section && `- Section: ${attendanceData.Section}`}
//             </div>
//           </div>

//           <div className="rounded-lg border">
//             {/* Calendar header */}
//             <div className="grid grid-cols-7 gap-px border-b bg-muted">
//               {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
//                 <div key={day} className="p-2 text-center font-medium">
//                   {day}
//                 </div>
//               ))}
//             </div>

//             {/* Calendar body */}
//             <div className="divide-y">
//               {weeks.length > 0 ? (
//                 weeks.map((week, weekIndex) => (
//                   <div key={weekIndex} className="grid grid-cols-7 gap-px">
//                     {week.map((day, dayIndex) => {
//                       const styling = day ? getStatusStyling(day) : null

//                       return (
//                         <div
//                           key={dayIndex}
//                           className={`min-h-[80px] p-2 transition-colors hover:bg-muted/50 ${
//                             day ? styling?.bgClass : "bg-muted/20"
//                           }`}
//                         >
//                           {day && (
//                             <>
//                               <div className="flex justify-between">
//                                 <span className="font-medium">{day.date.split("-")[2]}</span>
//                                 {styling?.icon && <span>{styling.icon}</span>}
//                               </div>
//                               <div className="mt-1 text-xs text-muted-foreground">{day.dayname}</div>

//                               {/* Display status badge */}
//                               {day.status && (
//                                 <Badge variant="outline" className={`mt-2 text-xs ${styling?.badgeClass}`}>
//                                   {isHoliday(day)
//                                     ? day.status.includes("Holiday")
//                                       ? day.status.replace("Holiday - ", "")
//                                       : "Holiday"
//                                     : day.status}
//                                 </Badge>
//                               )}

//                               {/* Additional info for unmarked days */}
//                               {!day.status && !isHoliday(day) && (
//                                 <Badge variant="outline" className={`mt-2 text-xs ${styling?.badgeClass}`}>
//                                   Not Marked
//                                 </Badge>
//                               )}
//                             </>
//                           )}
//                         </div>
//                       )
//                     })}
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-8 text-center text-muted-foreground">
//                   No attendance data available for {MonthName[currentIndex]} {currentYear}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Legend */}
//           <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-green-500"></div>
//               <span className="text-sm">Present</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-red-500"></div>
//               <span className="text-sm">Absent</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-purple-500"></div>
//               <span className="text-sm">Holiday</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-600"></div>
//               <span className="text-sm">Unmarked</span>
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CalendarIcon, CheckCircle2, XCircle } from "lucide-react";

interface AttendanceDay {
  date: string;
  dayname: string;
  status: string;
}

interface Holiday {
  holidayDate: string;
  holidayName: string;
  _id: string;
}

interface StudentAttendance {
  studentName: string;
  RollNo: string;
  Class: string;
  Section: string;
  absentDays: number;
  days: AttendanceDay[];
  holidays: Holiday[]; // Add this line
  holydayName: string;
  lateDays: number;
  presentDays: number;
  upcommingDays: number;
}

export function AttendanceCalendar({
  attendanceData,
  setSelectedMonth,
  setSelectedYear,
  selectedMonth,
  selectedYear,
}: any) {
  const MonthName = [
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

  // Initialize currentIndex based on selectedMonth or current month
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (selectedMonth) {
      const index = MonthName.findIndex(
        (month) => month.toLowerCase() === selectedMonth.toLowerCase(),
      );
      return index !== -1 ? index : new Date().getMonth();
    }
    return new Date().getMonth();
  });

  // Update selectedMonth when currentIndex changes

  useEffect(() => {
    const monthName = MonthName[currentIndex];
    if (setSelectedMonth && monthName !== selectedMonth) {
      setSelectedMonth(monthName);
    }
  }, [currentIndex, setSelectedMonth, selectedMonth, MonthName]);

  if (!attendanceData) {
    return <div>No attendance data available</div>;
  }

  // Helper function to get holiday info from API data
  const getHolidayInfo = (dateString: string) => {
    if (!attendanceData?.holidays) return null;

    const targetDate = new Date(dateString).toISOString().split("T")[0];

    return attendanceData.holidays.find((holiday) => {
      const holidayDate = new Date(holiday.holidayDate)
        .toISOString()
        .split("T")[0];
      return holidayDate === targetDate;
    });
  };

  // Helper function to determine if a day is a holiday (update existing function)
  const isHoliday = (day: AttendanceDay) => {
    const holidayInfo = getHolidayInfo(day.date);
    return (
      holidayInfo ||
      day.status.toLowerCase().includes("holiday") ||
      day.dayname === "Sunday"
    );
  };

  const getStatusStyling = (day: AttendanceDay) => {
    const holidayInfo = getHolidayInfo(day.date);

    if (day.status === "Present") {
      return {
        bgClass: "bg-green-50 dark:bg-green-950/20",
        badgeClass:
          "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300",
        icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
      };
    } else if (day.status === "Absent") {
      return {
        bgClass: "bg-red-50 dark:bg-red-950/20",
        badgeClass:
          "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300",
        icon: <XCircle className="h-5 w-5 text-red-500" />,
      };
    } else if (holidayInfo || isHoliday(day)) {
      return {
        bgClass: "bg-purple-50 dark:bg-purple-950/20",
        badgeClass:
          "border-purple-200 bg-purple-100 text-purple-800 dark:border-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
        icon: null,
        holidayName: holidayInfo?.holidayName,
      };
    } else {
      return {
        bgClass: "bg-gray-50 dark:bg-gray-950/20",
        badgeClass:
          "border-gray-200 bg-gray-100 text-gray-800 dark:border-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
        icon: null,
      };
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % MonthName.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + MonthName.length) % MonthName.length);
  };

  // Get current month number (1-12) for filtering
  const getCurrentMonthNumber = () => {
    return currentIndex + 1;
  };

  // Format month number to match date format (01, 02, etc.)
  const getFormattedMonth = () => {
    const monthNum = getCurrentMonthNumber();
    return monthNum < 10 ? `0${monthNum}` : `${monthNum}`;
  };

  // Filter days for current selected month
  const currentMonthDays =
    attendanceData?.days?.filter((day) => {
      const [year, month, date] = day.date.split("-");
      return month === getFormattedMonth();
    }) || [];

  const totalWorkingDays = currentMonthDays.filter(
    (day) => !isHoliday(day),
  ).length;
  const presentDays = currentMonthDays.filter(
    (day) => day.status === "Present",
  ).length;
  const absentDays = currentMonthDays.filter(
    (day) => day.status === "Absent",
  ).length;
  const attendancePercentage =
    totalWorkingDays > 0
      ? Math.round((presentDays / totalWorkingDays) * 100)
      : 0;

  // Build calendar weeks
  const weeks = [];
  let currentWeek = [];

  // Get first day of the month and its day of week
  const currentYear = selectedYear || new Date().getFullYear();
  const firstDay = new Date(currentYear, currentIndex, 1);
  const dayOfWeek = firstDay.getDay();

  for (let i = 0; i < dayOfWeek; i++) {
    currentWeek.push(null);
  }

  // Add the actual days for current month
  for (const day of currentMonthDays) {
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  }

  // Fill remaining cells in the last week
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Attendance Overview
          </CardTitle>
          <CardDescription>
            Monthly attendance record for {attendanceData.studentName} (Roll No:{" "}
            {attendanceData.RollNo})
          </CardDescription>

          <div className="flex items-center w-full justify-between mb-6">
            {/* Previous Button */}
            <motion.button
              onClick={prevSlide}
              className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </motion.button>

            {/* Month Display */}
            <div className="flex-1 text-center mx-6">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
                  {MonthName[currentIndex]}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Month {currentIndex + 1} of 12
                </p>
              </motion.div>
            </div>

            {/* Next Button */}
            <motion.button
              onClick={nextSlide}
              className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </motion.button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
            <Card className="bg-blue-50">
              <CardContent className="p-4">
                <div className="text-sm font-medium text-muted-foreground">
                  Open School in This Month
                </div>
                <div className="text-2xl font-bold">
                  {attendanceData?.openschool}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-green-50">
              <CardContent className="p-4">
                <div className="text-sm font-medium text-muted-foreground">
                  Present
                </div>
                <div className="text-2xl font-bold">
                  {attendanceData?.presentDays}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-red-50">
              <CardContent className="p-4">
                <div className="text-sm font-medium text-muted-foreground">
                  Absent
                </div>
                <div className="text-2xl font-bold">
                  {attendanceData?.absentDays}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <div className="text-sm font-medium text-muted-foreground">
                  Attendance
                </div>
                <div className="text-2xl font-bold">
                  {attendanceData?.persentageCurrentMonth}%
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Monthly Calendar</h3>
            <div className="text-sm text-muted-foreground">
              Class: {attendanceData.Class}{" "}
              {attendanceData.Section && `- Section: ${attendanceData.Section}`}
            </div>
          </div>

          <div className="rounded-lg border">
            {/* Calendar header */}
            <div className="grid grid-cols-7 gap-px border-b bg-muted">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="p-2 text-center font-medium">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar body */}
            <div className="divide-y">
              {weeks.length > 0 ? (
                weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="grid grid-cols-7 gap-px">
                    {week.map((day, dayIndex) => {
                      const styling = day ? getStatusStyling(day) : null;

                      return (
                        <div
                          key={dayIndex}
                          className={`min-h-[80px] p-2 transition-colors hover:bg-muted/50 ${
                            day ? styling?.bgClass : "bg-muted/20"
                          }`}
                        >
                          {day && (
                            <>
                              <div className="flex justify-between">
                                <span className="font-medium">
                                  {day.date.split("-")[2]}
                                </span>
                                {styling?.icon && <span>{styling.icon}</span>}
                              </div>
                              <div className="mt-1 text-xs text-muted-foreground">
                                {day.dayname}
                              </div>

                              {/* Display status badge */}
                              {day.status && (
                                <Badge
                                  variant="outline"
                                  className={`mt-2 text-xs ${styling?.badgeClass}`}
                                >
                                  {(() => {
                                    const holidayInfo = getHolidayInfo(
                                      day.date,
                                    );
                                    if (holidayInfo) {
                                      return holidayInfo.holidayName;
                                    } else if (isHoliday(day)) {
                                      return day.status.includes("Holiday")
                                        ? day.status.replace("Holiday - ", "")
                                        : "Holiday";
                                    } else {
                                      return day.status;
                                    }
                                  })()}
                                </Badge>
                              )}

                              {/* Additional info for unmarked days */}
                              {!day.status && !isHoliday(day) && (
                                <Badge
                                  variant="outline"
                                  className={`mt-2 text-xs ${styling?.badgeClass}`}
                                >
                                  Not Marked
                                </Badge>
                              )}

                              {/* Show holiday even if no status but date matches holiday */}
                              {!day.status &&
                                (() => {
                                  const holidayInfo = getHolidayInfo(day.date);
                                  return holidayInfo ? (
                                    <Badge
                                      variant="outline"
                                      className={`mt-2 text-xs border-purple-200 bg-purple-100 text-purple-800 dark:border-purple-800 dark:bg-purple-900/30 dark:text-purple-300`}
                                    >
                                      {holidayInfo.holidayName}
                                    </Badge>
                                  ) : null;
                                })()}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  No attendance data available for {MonthName[currentIndex]}{" "}
                  {currentYear}
                </div>
              )}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
              <span className="text-sm">Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
              <span className="text-sm">Absent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-purple-500"></div>
              <span className="text-sm">Holiday</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-600"></div>
              <span className="text-sm">Unmarked</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
