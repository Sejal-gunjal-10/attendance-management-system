// "use client"

// import { useState } from "react"
// import {
//   ChevronLeft,
//   ChevronRight,
//   Users,
//   Calendar,
//   Search,
//   Filter,
//   Eye,
// } from "lucide-react"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Input } from "@/components/ui/input"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// import { get_Dashboard_Data ,
//   daily_attendence_recodrs_day_wise,
//   get_students_persentage
// } from "../ApiServices/AllApiServices"
// import { useQuery } from "@tanstack/react-query"
// import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin"
// import AttendanceCalendar from "./AttendenceCalander"

// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetDescription,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet"

// const months = [
//   "January",
//   "February",
//   "March",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December",
// ]

// export default function AttendanceOverview() {
//   const [selectedMonth, setSelectedMonth] = useState("January")
//   const [selectedClass, setSelectedClass] = useState<any>(null)
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [filterStatus, setFilterStatus] = useState("all")
//   const [hoveredDate, setHoveredDate] = useState<any>(null)

//   const{authAdmin} = useAuthAdmin();

//      const {data:dashboarddata} = useQuery({
//        queryKey: ["dashboard",authAdmin,selectedMonth],
//        queryFn: async() =>await get_Dashboard_Data(selectedMonth, year, authAdmin?._id),
//        enabled: !!authAdmin?._id || !!selectedMonth
//      })

//      const {data:getClassWisedata} = useQuery({
//          queryKey:["classWise",authAdmin,selectedMonth,selectedClass?.class],
//          queryFn: async() =>await daily_attendence_recodrs_day_wise(selectedMonth, year, authAdmin?._id, selectedClass?.class),
//          enabled: !!authAdmin?._id || !!selectedMonth || !!selectedClass
//      })

//       const date = new Date()
//       const year = date.getFullYear()

//       const {data:persentageData} = useQuery({
//           queryKey:["classWise2",authAdmin,year],
//           queryFn: async() =>await get_students_persentage(year,authAdmin?._id),
//           enabled: !!authAdmin?._id || !!year
//       })

//   const currentMonthIndex = months.indexOf(selectedMonth)

//   const handlePrevMonth = () => {
//     const prevIndex = currentMonthIndex > 0 ? currentMonthIndex - 1 : 11
//     setSelectedMonth(months[prevIndex])
//   }

//   const handleNextMonth = () => {
//     const nextIndex = currentMonthIndex < 11 ? currentMonthIndex + 1 : 0
//     setSelectedMonth(months[nextIndex])
//   }

//   const handleClassClick = (classData: any) => {
//     setSelectedClass(classData)
//     setIsDialogOpen(true)
//   }

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "perfect":
//         return "bg-green-500"
//       case "excellent":
//         return "bg-blue-500"
//       case "good":
//         return "bg-yellow-500"
//       case "average":
//         return "bg-orange-500"
//       case "poor":
//         return "bg-red-500"
//       case "holiday":
//         return "bg-gray-300 dark:bg-gray-600"
//       default:
//         return "bg-gray-500"
//     }
//   }
//   const getStatusBadge = (status: string) => {
//     switch (status) {
//       case "perfect":
//         return "Perfect"
//       case "excellent":
//         return "Excellent"
//       case "good":
//         return "Good"
//       case "average":
//         return "Average"
//       case "poor":
//         return "Poor"
//       case "holiday":
//         return "Holiday"
//       default:
//         return "Unknown"
//     }
//   }

//   const filteredStudents = persentageData?.data?.filter((student:any) => {
//     const matchesSearch =
//       student.Name.toLowerCase().includes(searchTerm.toLowerCase()) || student.RollNo.includes(searchTerm)
//     const matchesFilter = filterStatus === "all" || student?.status === filterStatus
//     return matchesSearch && matchesFilter
//   })

//   return (
//     <div className="min-h-screen  sm:p-4 md:p-6">
//       <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">

//         {/* Month Slider */}
//         <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-0 shadow-xl">
//           <CardContent className="p-4 sm:p-6">
//             <div className="flex items-center justify-between">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={handlePrevMonth}
//                 className="h-10 w-10 sm:h-12 sm:w-12 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-all duration-200"
//               >
//                 <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
//               </Button>

//               <div className="text-center space-y-2 sm:space-y-3">
//                 <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">
//                   {selectedMonth}
//                 </h2>
//                 <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
//                   <div className="flex items-center gap-1 sm:gap-2">
//                     <Users className="h-3 w-3 sm:h-4 sm:w-4" />
//                     <span>{persentageData?.data?.length} Students</span>
//                   </div>

//                 </div>
//               </div>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={handleNextMonth}
//                 className="h-10 w-10 sm:h-12 sm:w-12 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-all duration-200"
//               >
//                 <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
//               </Button>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Classes Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//           {dashboarddata?.data?.getclasswisestudents.map((classItem:any) => (
//             <Card
//               key={classItem.id}
//               className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-0 shadow-lg hover:bg-white dark:hover:bg-gray-800"
//               onClick={() => handleClassClick(classItem)}
//             >
//               <CardHeader className="pb-3">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full ${classItem.color} shadow-lg`}></div>
//                     <CardTitle className="text-lg sm:text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
//                       {classItem?.class}
//                     </CardTitle>
//                   </div>
//                   <div className="flex flex-col items-end gap-1">
//                     <Badge
//                       variant={classItem.persentage >= 90 ? "default" : "secondary"}
//                       className="text-xs sm:text-sm font-semibold"
//                     >
//                       {classItem.persentage}%
//                     </Badge>
//                     {/* {classItem.lowAttendanceStudents > 0 && (
//                       <Badge variant="destructive" className="text-xs">
//                         {classItem.lowAttendanceStudents} Low
//                       </Badge>
//                     )} */}
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-4">
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div className="space-y-1">
//                     <p className="text-muted-foreground text-xs sm:text-sm">Total Students</p>
//                     <p className="text-xl sm:text-2xl font-bold">{persentageData?.data?.length}</p>
//                   </div>
//                   <div className="space-y-1">
//                     <p className="text-muted-foreground text-xs sm:text-sm">Present Days</p>
//                     <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">
//                       {classItem?.goodDays}/{classItem.schoolopendays}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
//                   <p className="text-xs text-muted-foreground text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-medium">
//                     Click to view detailed analytics →
//                   </p>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>

//         {/* Enhanced Class Detail Modal */}

// <Sheet   open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//   <SheetTrigger>Open</SheetTrigger>
//   <SheetContent side="top" className="w-full  mx-auto max-h-[80vh] overflow-auto rounded-b-xl border-b">
//     <SheetHeader>
//       <SheetTitle>

//          <div>
//              {selectedClass && (
//                     <>
//                       <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full ${selectedClass.color} shadow-lg`}></div>
//                       <span className="break-words">
//                         {selectedClass.name} - {selectedMonth} Analytics
//                       </span>
//                     </>
//                   )}
//          </div>
//       </SheetTitle>
//       <SheetDescription>

//             {selectedClass && (
//               <div className="space-y-4 sm:space-y-6 mt-4">

//                 {/* Tabs for different views */}
//                 <Tabs defaultValue="calendar" className="space-y-4">
//                   <TabsList className="grid w-full grid-cols-2">
//                     <TabsTrigger value="calendar" className="text-xs sm:text-sm">
//                       Date-wise View
//                     </TabsTrigger>
//                     {/* <TabsTrigger value="chart" className="text-xs sm:text-sm">
//                       Attendance Chart
//                     </TabsTrigger> */}
//                     <TabsTrigger value="students" className="text-xs sm:text-sm">
//                       Student List
//                     </TabsTrigger>
//                   </TabsList>

//                   {/* Date-wise Calendar View */}
//                   <TabsContent value="calendar" className="space-y-4">

//                     <Card>
//                       <CardHeader>
//                         <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
//                           <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
//                           Daily Attendance Record - {selectedMonth}
//                         </CardTitle>
//                       </CardHeader>
//                       <CardContent>

//                        <AttendanceCalendar getClassWisedata={getClassWisedata}/>

//                       </CardContent>
//                     </Card>
//                   </TabsContent>

//                   {/* Student List View */}
//                   <TabsContent value="students" className="space-y-4">
//                     <Card>
//                       <CardHeader>
//                         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//                           <CardTitle className="text-lg sm:text-xl">Student Attendance List</CardTitle>
//                           <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
//                             <div className="relative">
//                               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                               <Input
//                                 placeholder="Search students..."
//                                 value={searchTerm}
//                                 onChange={(e) => setSearchTerm(e.target.value)}
//                                 className="pl-10 w-full sm:w-[200px]"
//                               />
//                             </div>
//                             <Select value={filterStatus} onValueChange={setFilterStatus}>
//                               <SelectTrigger className="w-full sm:w-[130px]">
//                                 <Filter className="h-4 w-4 mr-2" />
//                                 <SelectValue />
//                               </SelectTrigger>
//                               <SelectContent>
//                                 <SelectItem value="all">All Status</SelectItem>
//                                 <SelectItem value="Excellent">Excellent</SelectItem>
//                                 <SelectItem value="Good">Good</SelectItem>
//                                 <SelectItem value="Average">Average</SelectItem>
//                                  <SelectItem value="Below Average">Below Average</SelectItem>
//                                 <SelectItem value="poor">Poor</SelectItem>
//                               </SelectContent>
//                             </Select>
//                           </div>
//                         </div>
//                       </CardHeader>
//                       <CardContent>
//                         <div className="space-y-2">
//                           {filteredStudents?.map((student:any) => (
//                             <div
//                               key={student.id}
//                               className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors gap-3 sm:gap-4"
//                             >
//                               <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
//                                 <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
//                                   {student?.Name
//                                     .split(" ")
//                                     .map((n) => n[0])
//                                     .join("")}
//                                 </div>
//                                 <div className="flex-1">
//                                   <p className="font-medium text-sm sm:text-base">{student?.Name}</p>
//                                   <p className="text-xs sm:text-sm text-muted-foreground">Roll No: {student?.RollNo}</p>
//                                 </div>
//                               </div>
//                               <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
//                                 <div className="text-right">
//                                   <p className="font-medium text-sm sm:text-base">{student?.persentage}%</p>
//                                   <p className="text-xs sm:text-sm text-muted-foreground">
//                                     {student?.present}P / {student?.absent}A
//                                   </p>
//                                 </div>
//                                 <Badge
//                                   variant={
//                                     student?.status === "Excellent" || student?.status === "good"
//                                       ? "default"
//                                       : "secondary"
//                                   }
//                                   className="capitalize text-xs"
//                                 >
//                                   {student?.status}
//                                 </Badge>
//                                 <Button variant="outline" size="sm">
//                                   <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
//                                 </Button>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </TabsContent>
//                 </Tabs>
//               </div>
//             )}
//       </SheetDescription>
//     </SheetHeader>
//   </SheetContent>
// </Sheet>
//       </div>
//     </div>
//   )
// }

"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Calendar,
  Search,
  Filter,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";

import {
  get_Dashboard_Data,
  daily_attendence_recodrs_day_wise,
  get_students_persentage,
} from "../ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import AttendanceCalendar from "./AttendenceCalander";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const months = [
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

export default function AttendanceOverview() {
  const [selectedMonth, setSelectedMonth] = useState("January");
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [selectedSection, setSelectedSection] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [hoveredDate, setHoveredDate] = useState<any>(null);

  const { authAdmin } = useAuthAdmin();

  const { data: dashboarddata } = useQuery({
    queryKey: ["dashboard", authAdmin, selectedMonth],
    queryFn: async () =>
      await get_Dashboard_Data(selectedMonth, year, authAdmin?._id),
    enabled: !!authAdmin?._id || !!selectedMonth,
  });

  const { data: getClassWisedata } = useQuery({
    queryKey: ["classWise", authAdmin, selectedMonth, selectedClass?.class],
    queryFn: async () =>
      await daily_attendence_recodrs_day_wise(
        selectedMonth,
        year,
        authAdmin?._id,
        selectedClass?.class,
        selectedClass?.section,
      ),
    enabled: !!authAdmin?._id || !!selectedMonth || !!selectedClass,
  });

  const date = new Date();
  const year = date.getFullYear();

  const { data: persentageData } = useQuery({
    queryKey: ["classWise2", authAdmin, year],
    queryFn: async () => await get_students_persentage(year, authAdmin?._id),
    enabled: !!authAdmin?._id || !!year,
  });

  const currentMonthIndex = months.indexOf(selectedMonth);

  const handlePrevMonth = () => {
    const prevIndex = currentMonthIndex > 0 ? currentMonthIndex - 1 : 11;
    setSelectedMonth(months[prevIndex]);
  };

  const handleNextMonth = () => {
    const nextIndex = currentMonthIndex < 11 ? currentMonthIndex + 1 : 0;
    setSelectedMonth(months[nextIndex]);
  };

  const handleClassClick = (classData: any) => {
    setSelectedClass(classData);
    setIsDialogOpen(true);
  };

  console.log("selectedClass", selectedClass?.section);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "perfect":
        return "Perfect";
      case "excellent":
        return "Excellent";
      case "good":
        return "Good";
      case "average":
        return "Average";
      case "poor":
        return "Poor";
      case "holiday":
        return "Holiday";
      default:
        return "Unknown";
    }
  };

  const filteredStudents = persentageData?.data?.filter((student: any) => {
    const matchesSearch =
      student.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.RollNo.includes(searchTerm);
    const matchesFilter =
      filterStatus === "all" || student?.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen  sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Month Slider */}
        <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrevMonth}
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-all duration-200"
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>

              <div className="text-center space-y-2 sm:space-y-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {selectedMonth}
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Users className="h-3 w-3 sm:h-4 sm:w-4" />
                    {persentageData?.data?.length ? (
                      <span>{persentageData.data.length} Students</span>
                    ) : (
                      <Skeleton className="h-4 w-16" />
                    )}
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleNextMonth}
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-all duration-200"
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {dashboarddata?.data?.getclasswisestudents
            ? dashboarddata.data.getclasswisestudents.map((classItem: any) => (
                <Card
                  key={classItem.id}
                  className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-0 shadow-lg hover:bg-white dark:hover:bg-gray-800"
                  onClick={() => handleClassClick(classItem)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-lg sm:text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          Class: {classItem?.class}
                        </CardTitle>
                        <Badge
                          variant="default"
                          className="text-xs sm:text-sm font-semibold"
                        >
                          {classItem?.section ? classItem?.section : "N/A"}
                        </Badge>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge
                          variant={
                            classItem.percentage >= 90 ? "default" : "secondary"
                          }
                          className="text-xs sm:text-sm font-semibold"
                        >
                          {classItem.percentage}%
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="space-y-1">
                        <p className="text-muted-foreground text-xs sm:text-sm">
                          Total Students
                        </p>
                        <p className="text-xl sm:text-2xl font-bold">
                          {classItem?.students}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-muted-foreground text-xs sm:text-sm">
                          Present Days
                        </p>
                        <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">
                          {classItem?.goodDays}/{classItem.schoolopendays}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-muted-foreground text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-medium">
                        Click to view detailed analytics →
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))
            : // Skeleton loading for class cards
              Array.from({ length: 6 }).map((_, index) => (
                <Card
                  key={index}
                  className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-0 shadow-lg"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Skeleton className="w-4 h-4 rounded-full" />
                        <Skeleton className="h-6 w-20" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Skeleton className="h-6 w-12 rounded-full" />
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-8 w-12" />
                      </div>
                      <div className="space-y-2">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-8 w-16" />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                      <Skeleton className="h-3 w-full" />
                    </div>
                  </CardContent>
                </Card>
              ))}
        </div>

        {/* Enhanced Class Detail Modal */}

        <Sheet open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <SheetContent
            side="top"
            className="w-full  mx-auto max-h-[80vh] overflow-auto rounded-b-xl border-b"
          >
            <SheetHeader>
              <SheetTitle>
                <div>
                  {selectedClass && (
                    <>
                      <div
                        className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full ${selectedClass.color} shadow-lg`}
                      ></div>
                      <span className="break-words">
                        {selectedClass.name} - {selectedMonth} Analytics
                      </span>
                    </>
                  )}
                </div>
              </SheetTitle>
              <SheetDescription>
                {selectedClass && (
                  <div className="space-y-4 sm:space-y-6 mt-4">
                    {/* Tabs for different views */}
                    <Tabs defaultValue="calendar" className="space-y-4">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger
                          value="calendar"
                          className="text-xs sm:text-sm"
                        >
                          Date-wise View
                        </TabsTrigger>
                        {/* <TabsTrigger value="chart" className="text-xs sm:text-sm">
                      Attendance Chart
                    </TabsTrigger> */}
                        <TabsTrigger
                          value="students"
                          className="text-xs sm:text-sm"
                        >
                          Student List
                        </TabsTrigger>
                      </TabsList>

                      {/* Date-wise Calendar View */}
                      <TabsContent value="calendar" className="space-y-4">
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                              <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                              Daily Attendance Record - {selectedMonth}
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <AttendanceCalendar
                              getClassWisedata={getClassWisedata}
                            />
                          </CardContent>
                        </Card>
                      </TabsContent>

                      {/* Student List View */}
                      <TabsContent value="students" className="space-y-4">
                        <Card>
                          <CardHeader>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                              <CardTitle className="text-lg sm:text-xl">
                                Student Attendance List
                              </CardTitle>
                              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                <div className="relative">
                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                  <Input
                                    placeholder="Search students..."
                                    value={searchTerm}
                                    onChange={(e) =>
                                      setSearchTerm(e.target.value)
                                    }
                                    className="pl-10 w-full sm:w-[200px]"
                                  />
                                </div>
                                <Select
                                  value={filterStatus}
                                  onValueChange={setFilterStatus}
                                >
                                  <SelectTrigger className="w-full sm:w-[130px]">
                                    <Filter className="h-4 w-4 mr-2" />
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="all">
                                      All Status
                                    </SelectItem>
                                    <SelectItem value="Excellent">
                                      Excellent
                                    </SelectItem>
                                    <SelectItem value="Good">Good</SelectItem>
                                    <SelectItem value="Average">
                                      Average
                                    </SelectItem>
                                    <SelectItem value="Below Average">
                                      Below Average
                                    </SelectItem>
                                    <SelectItem value="poor">Poor</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </CardHeader>

                          <CardContent>
                            <div className="space-y-2">
                              {filteredStudents
                                ? filteredStudents.map((student: any) => (
                                    <div
                                      key={student.id}
                                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors gap-3 sm:gap-4"
                                    >
                                      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                          {student?.Name.split(" ")
                                            .map((n) => n[0])
                                            .join("")}
                                        </div>
                                        <div className="flex-1">
                                          <p className="font-medium text-sm sm:text-base">
                                            {student?.Name}
                                          </p>
                                          <p className="text-xs sm:text-sm text-muted-foreground">
                                            Roll No: {student?.RollNo}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
                                        <div className="text-right">
                                          <p className="font-medium text-sm sm:text-base">
                                            {student?.persentage}%
                                          </p>
                                          <p className="text-xs sm:text-sm text-muted-foreground">
                                            {student?.present}P /{" "}
                                            {student?.absent}A
                                          </p>
                                        </div>
                                        <Badge
                                          variant={
                                            student?.status === "Excellent" ||
                                            student?.status === "good"
                                              ? "default"
                                              : "secondary"
                                          }
                                          className="capitalize text-xs"
                                        >
                                          {student?.status}
                                        </Badge>
                                        <Button variant="outline" size="sm">
                                          <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                                        </Button>
                                      </div>
                                    </div>
                                  ))
                                : // Skeleton loading for student list
                                  Array.from({ length: 8 }).map((_, index) => (
                                    <div
                                      key={index}
                                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 rounded-lg border bg-card gap-3 sm:gap-4"
                                    >
                                      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                                        <Skeleton className="w-8 h-8 sm:w-10 sm:h-10 rounded-full" />
                                        <div className="flex-1 space-y-2">
                                          <Skeleton className="h-4 w-32" />
                                          <Skeleton className="h-3 w-20" />
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
                                        <div className="text-right space-y-1">
                                          <Skeleton className="h-4 w-12" />
                                          <Skeleton className="h-3 w-16" />
                                        </div>
                                        <Skeleton className="h-6 w-16 rounded-full" />
                                        <Skeleton className="h-8 w-8 rounded" />
                                      </div>
                                    </div>
                                  ))}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </div>
                )}
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
