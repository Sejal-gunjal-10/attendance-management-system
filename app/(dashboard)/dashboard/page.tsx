"use client";
import { useState, useEffect } from "react";
import { Bell, Calendar, CheckCircle2, Users, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { useQuery } from "@tanstack/react-query";
import {
  getTeacherData,
  getAllStudents,
  get_students_persentage,
  get_Absent_Present_Students_today,
} from "@/components/ApiServices/AllApiServices";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import AttendanceOverview from "@/components/AttendenceOverview/AttendenceOverView";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import AssignClass from "@/components/AssignClasses/AssignClassess";
import { useAuthStudent } from "@/lib/AuthUsers/AuthStudents";

const TeacherCardSkeleton = () => (
  <Card className="bg-pink-500 text-white animate-pulse">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="h-4 w-20 bg-pink-400 rounded"></div>
      <div className="h-4 w-4 bg-pink-400 rounded"></div>
    </CardHeader>
    <CardContent>
      <div className="h-8 w-12 bg-pink-400 rounded mb-2"></div>
      <div className="h-3 w-24 bg-pink-400 rounded"></div>
    </CardContent>
  </Card>
);

const StudentCardSkeleton = () => (
  <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white animate-pulse">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="h-4 w-24 bg-blue-400 rounded"></div>
      <div className="h-4 w-4 bg-blue-400 rounded"></div>
    </CardHeader>
    <CardContent>
      <div className="h-8 w-16 bg-blue-400 rounded mb-2"></div>
      <div className="h-3 w-28 bg-blue-400 rounded"></div>
    </CardContent>
  </Card>
);

const PresentCardSkeleton = () => (
  <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white animate-pulse">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="h-4 w-20 bg-green-400 rounded"></div>
      <div className="h-4 w-4 bg-green-400 rounded"></div>
    </CardHeader>
    <CardContent>
      <div className="h-8 w-12 bg-green-400 rounded mb-2"></div>
      <div className="h-1 w-full bg-green-400 rounded"></div>
    </CardContent>
  </Card>
);

const AbsentCardSkeleton = () => (
  <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white animate-pulse">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="h-4 w-20 bg-red-400 rounded"></div>
      <div className="h-4 w-4 bg-red-400 rounded"></div>
    </CardHeader>
    <CardContent>
      <div className="h-8 w-12 bg-red-400 rounded mb-2"></div>
      <div className="h-1 w-full bg-red-400 rounded"></div>
    </CardContent>
  </Card>
);

const SchoolDaysCardSkeleton = () => (
  <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white animate-pulse">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="h-4 w-28 bg-yellow-400 rounded"></div>
      <div className="h-4 w-4 bg-yellow-400 rounded"></div>
    </CardHeader>
    <CardContent>
      <div className="h-8 w-16 bg-yellow-400 rounded mb-2"></div>
      <div className="h-3 w-32 bg-yellow-400 rounded"></div>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedSection, setSelectedSection] = useState("all");
  const [selectedFilter, setSelectedFilter] = useState("monthly");
  const [today_comes_students, setTodayComesStudents] = useState({});
  const [attendanceLoading, setAttendanceLoading] = useState(true);

  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();
  const { authStudent } = useAuthStudent();

  const date = new Date();
  const year = date.getFullYear();

  const { data: persentageData, isLoading: isPercentageLoading } = useQuery({
    queryKey: ["classWise2", authAdmin, year],
    queryFn: async () => await get_students_persentage(year, authAdmin?._id),
    enabled: !!authAdmin?._id || !!year,
  });

  const { data: allStudents, isLoading: isStudentsLoading } = useQuery({
    queryKey: ["allStudents", authAdmin?._id],
    queryFn: async () => await getAllStudents(authAdmin?._id),
    enabled: !!authAdmin?._id,
  });

  
  const { data: allTeachers, isLoading: isTeachersLoading } = useQuery({
    queryKey: ["allTeachers", authAdmin?._id],
    queryFn: async () => await getTeacherData(authAdmin?._id),
    enabled: !!authAdmin?._id,
  });

  const { data: present_absent_studentse } = useQuery({
    queryKey: ["present_absent_studentse", authAdmin],
    queryFn: async () =>
      await get_Absent_Present_Students_today(authAdmin?._id),
    enabled: !!authAdmin?._id,
  });

  useEffect(() => {
    if (present_absent_studentse) {
      setTodayComesStudents(present_absent_studentse?.data);
      setAttendanceLoading(false);
    }
  }, [authAdmin, present_absent_studentse]);

  return (
    <>
      <Card className="p-4">
        <div className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
              <p className="text-muted-foreground">
                Welcome back, {authAdmin?.name} Here&apos;s an overview of your
                attendance system.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">
                    <Bell className="h-4 w-4 mr-2" />
                    Notifications
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Notifications</SheetTitle>
                    <SheetDescription>
                      Your latest notifications and updates
                    </SheetDescription>
                  </SheetHeader>
                  {/* Add notification content here */}
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {/* Total Teacher Card */}
            {isTeachersLoading ? (
              <TeacherCardSkeleton />
            ) : (
              <Card className="bg-pink-500 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Teacher
                  </CardTitle>
                  <Users className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {allTeachers?.data?.length || 0}
                  </div>
                  <p className="text-xs">+12 from last month</p>
                </CardContent>
              </Card>
            )}

            {/* Total Students Card */}
            {isStudentsLoading ? (
              <StudentCardSkeleton />
            ) : (
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Students
                  </CardTitle>
                  <Users className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {allStudents?.data?.students?.length}
                  </div>
                  <p className="text-xs">+12 from last month</p>
                </CardContent>
              </Card>
            )}

            {/* Present Today Card */}
            {attendanceLoading ? (
              <PresentCardSkeleton />
            ) : (
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Present Today
                  </CardTitle>
                  <CheckCircle2 className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {today_comes_students?.presentStudents}
                  </div>
                  <div className="flex items-center pt-1"></div>
                </CardContent>
              </Card>
            )}

            {/* Absent Today Card */}
            {attendanceLoading ? (
              <AbsentCardSkeleton />
            ) : (
              <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Absent Today
                  </CardTitle>
                  <XCircle className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {today_comes_students?.absentStudents}
                  </div>
                  <div className="flex items-center pt-1"></div>
                </CardContent>
              </Card>
            )}

            {/* Total School Open days Card */}
            {isPercentageLoading ? (
              <SchoolDaysCardSkeleton />
            ) : (
              <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total School Open days
                  </CardTitle>
                  <XCircle className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {persentageData?.data[0]?.schoolopendays}
                  </div>
                  <div className="flex items-center pt-1"></div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </Card>

      <Card className="mt-3">
        <AttendanceOverview />
      </Card>

      <Card className="mt-3">
        <AssignClass />
      </Card>
    </>
  );
}
