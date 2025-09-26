"use client";

import type React from "react";

import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Filter,
  Search,
  XCircle,
  Users,
  CalendarDays,
  ClipboardCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSections } from "@/lib/sectionContext";
import useGetAllClasses from "@/hooks/useGetAllClassess";
import { ApiServices } from "@/components/ApiServices/ApiServices";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import useGetAllAttendence from "@/hooks/useGetAllAttendence";
import { useAppDispatch } from "@/lib/store";
import { setAllStudentWithAttendence } from "@/components/AllSlices/AllStudentSlice";
import { useAppSelector } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { useGetMonthlyWise } from "@/hooks/useGetMonthlyWise";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { ExcelPopup } from "@/components/Excelfilemodel/ExcelfileModel";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";

import { 
  getAllAttendence,
  get_All_Students_With_Monthly_Wise,
  get_Class_Wise_Students,
  upload_Bulk_Attendences,
  update_Attendence_Single_Student,
} from "@/components/ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";
import {
  AttendanceTableSkeleton,
  MonthlyViewSkeleton,
  MarkAttendanceSkeleton,
} from "@/components/AttendenceSkeletten/AttendenceSkeletten";
import { PaginationControls } from "@/components/AttendencePagination/AttendencePagination";

type AttendanceStatus = "present" | "absent" | "late" | "excused";

interface AttendanceDay {
  day: number;
  status: AttendanceStatus;
}

interface AttendanceData {
  student: string;
  rollNumber: string;
  class: string;
  month: string;
  days: AttendanceDay[];
}

export default function AttendancePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  // const [organisationId, setOrganisationId] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [RollNo, setRollNo] = useState("");
  const [attendanceStatus, setAttendenceStatus] = useState("");
  const [date, setDate] = useState("");
  const { toast } = useToast();
  const [studentsAttendenceData, setStudentAttendenceData] = useState([]);
  const [selectDate, setSelectDate] = useState(
    new Date().toISOString().split("T")[0],
  );

  const { AllStudent: selectedStudents } = useAppSelector(
    (state) => state.AllStudent,
  );

  const { authTeacher } = useAuthTeacher();

  const { sections, fetchSections, fetch_Data_Class_And_Section_Wise } =
    useSections();

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [monthlyCurrentPage, setMonthlyCurrentPage] = useState(1);
  const [monthlyItemsPerPage, setMonthlyItemsPerPage] = useState(10);

  const [attendanceData, setAttendanceData] = useState<AttendanceData | null>(
    null,
  );

  const [MonthlyWiseAttendence, setMonthlyWiseAttendence] = useState([]);
  const [absentRollNos, setAbsentRollNos] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const [formData, setFormData] = useState({
    ClassName: "",
    section: "",
    absentRollNos: [] as string[],
    organizationId: "",
  });

  const { authAdmin } = useAuthAdmin();

  const organizationId = authAdmin?._id
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;

  useEffect(() => {
    if (selectedClass && organizationId) {
      fetchSections(selectedClass, organizationId);
      fetch_Data_Class_And_Section_Wise(
        selectedClass,
        organizationId,
        selectedSection,
      );
    }
  }, [
    selectedClass,
    organizationId,
    selectedSection,
    fetch_Data_Class_And_Section_Wise,
  ]);

  const {
    data: attendenceData,
    refetch: refetchAttendence,
    isLoading: isLoadingAttendence,
  } = useQuery({
    queryKey: [
      "attendenceData",
      organizationId,
      selectedClass,
      selectedSection,
    ],
    queryFn: async () => {
      const querydata = {
        organizationId: organizationId,
        className: selectedClass ? selectedClass : "",
        sectionName: selectedSection ? selectedSection : "",
      };
      return await getAllAttendence(querydata);
    },
    enabled: !!organizationId || !!selectedClass || !!selectedSection,
  });

  useEffect(() => {
    refetchAttendence();
  }, [selectedClass, selectedSection, organizationId]);

  const {
    data: studentAttendenceDatamonthlywise,
    refetch: refetchStudentAttendencemonthlywise,
    isLoading: isLoadingMonthlyWise,
  } = useQuery({
    queryKey: ["attendenceDataMonthly", organizationId],
    queryFn: async () => {
      const querydata = {
        organizationId: organizationId,
        className: selectedClass ? selectedClass : "",
        sectionName: selectedSection ? selectedSection : "",
      };
      return await get_All_Students_With_Monthly_Wise(querydata);
    },
    enabled: !!organizationId,
  });

  const query = {
    organizationId: organizationId,
    className: selectedClass ? selectedClass : "",
    sectionName: selectedSection ? selectedSection : "",
  };

  const {
    data: getClassWiseAttendenceData,
    refetch: refetchClassAttendence,
    isLoading: isLoadingClassWise,
  } = useQuery({
    queryKey: ["getClassWiseAttendenceData", query],
    queryFn: async () => {
      if (selectedClass && organizationId) {
        return await get_Class_Wise_Students(query);
      }
    },
    enabled: !!organizationId || !!selectedClass || !!selectedSection,
  });

  useEffect(() => {
    if (getClassWiseAttendenceData) {
      setMonthlyWiseAttendence(getClassWiseAttendenceData);
      setAbsentRollNos([]);
    }
  }, [
    getClassWiseAttendenceData,
    organizationId,
    selectedClass,
    selectedSection,
  ]);

  useEffect(() => {
    if (studentAttendenceDatamonthlywise) {
      refetchStudentAttendencemonthlywise();
      setMonthlyWiseAttendence(studentAttendenceDatamonthlywise);
    }
  }, [studentAttendenceDatamonthlywise, organizationId]);

  useEffect(() => {
    if (attendenceData) {
      setStudentAttendenceData(attendenceData);
    }
  }, [attendenceData, organizationId]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectDate(e.target.value);
  };

  // const { data: allAttendenceMonthlyWise } = useGetMonthlyWise();

  const dispatch = useAppDispatch();

  const { AllStudentWithAttendence, AllStudent } = useAppSelector(
    (state) => state?.AllStudent,
  );

  const toggleStudentAttendance = (rollNo: string) => {
    setAbsentRollNos((prev) => {
      if (prev.includes(rollNo)) {
        return prev.filter((id) => id !== rollNo);
      } else {
        return [...prev, rollNo];
      }
    });
  };

  const toggleAllStudents = () => {
    if (absentRollNos.length === 0) {
      // If all students are present, mark all as absent
      setAbsentRollNos(
        filterStudentAttendence?.map((s: any) => s.RollNo) || [],
      );
    } else {
      // Mark all students as present (empty absent array)
      setAbsentRollNos([]);
    }
  };

  // ===========================upload Bulk Attendence =============================

  const { mutate: uploadBulkAttendence } = useMutation({
    mutationFn: async (formData) => await upload_Bulk_Attendences(formData),
    onSuccess: (data) => {
      setIsSubmitting(false);
      toast({
        title: "✅ Success",
        description: data?.data?.message || "Attendance updated successfully",
      });
      refetchAttendence();
    },
    onError: (error: any) => {
      setIsSubmitting(false);
      toast({
        variant: "destructive",
        title: error?.response?.data?.message || "Something went wrong",
      });
    },
  });

  const handleSubmitBulkAttendence = () => {
    if (!selectedClass) {
      toast({
        variant: "destructive",
        title: "Missing information",
        description: "Please select class ",
      });
      return;
    }
    setIsSubmitting(true);
    uploadBulkAttendence(formData);
  };

  const postAttendenceData = async () => {
    return axios.put(
      `${ApiServices?.update_student_attendence}?studentRollNo=${RollNo}&attendenceStatus=${attendanceStatus}&date=${date}`,
    );
  };

  const { mutate } = useMutation({
    mutationFn: postAttendenceData,
    onSuccess: () => {
      setIsUpdating(false);
      toast({
        title: "✅ Success",
        description: "Attendance updated successfully",
      });
      refetchAttendence();
    },
    onError: (error) => {
      setIsUpdating(false);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update attendance",
      });
    },
  });

  // ========================UpdateSingle Student Attendence =============

  const { mutate: updateStudentAttendenceMutation } = useMutation({
    mutationFn: async (formData) =>
      await update_Attendence_Single_Student(formData),
    onSuccess: (data) => {
      setIsUpdating(false);
      toast({
        title: "✅ Success",
        description: data?.data?.message || "Attendance updated successfully",
      });
      refetchAttendence();
      refetchClassAttendence();
      refetchStudentAttendencemonthlywise();
    },
    onError: (error: any) => {
      setIsUpdating(false);
      toast({
        variant: "destructive",
        title: error?.response?.data?.message || "Something went wrong",
      });
    },
  });

  // =============================================updated Attendence =========================
  const handleUpdatedAttendence = (student: any, status: string) => {
    const updateSingleStudentAttendence = {
      studentRollNo: student?.RollNo,
      attendenceStatus: status,
      date: student?.AttendanceDate,
      organizationId: organizationId,
    };

    updateStudentAttendenceMutation(updateSingleStudentAttendence);
  };

  useEffect(() => {
    setFormData({
      ClassName: selectedClass,
      section: selectedSection,
      absentRollNos: absentRollNos || [],
      organizationId: organizationId,
    });
  }, [selectedClass, selectedSection, absentRollNos]);

  useEffect(() => {
    if (selectDate) {
      const date = new Date(selectDate);
      const year = date.getFullYear();
      const month = date.getMonth();

      // Get the number of days in the selected month
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      // Format month name
      const monthName = date.toLocaleString("default", { month: "long" });

      // Generate random attendance data for the month
      const days = Array.from({ length: daysInMonth }, (_, i) => ({
        day: i + 1,
        status: generateRandomStatus(),
      }));

      setAttendanceData({
        student: "Emily Johnson",
        rollNumber: "A001",
        class: "10-A",
        month: `${monthName} ${year}`,
        days,
      });
    }
  }, [selectDate]);

  function generateRandomStatus(): AttendanceStatus {
    const random = Math.random();
    if (random > 0.2) return "present";
    if (random > 0.5) return "absent";
    if (random > 0.5) return "late";
    return "excused";
  }

  const { data: fetchAllClassess, isLoading } = useGetAllClasses();

  const {
    data: fetchAllAttendence,
    isLoading: isLoadingAttendenceOld,
    refetch,
  } = useGetAllAttendence();

  // Filter and paginate students attendance
  const filterStudentAttendence =
    studentsAttendenceData?.data?.filter(
      (student) =>
        student?.studentName
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        student?.RollNo?.toLowerCase().includes(searchQuery.toLowerCase()),
    ) || [];

  // Pagination calculations for daily attendance
  const totalPages = Math.ceil(filterStudentAttendence.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedStudents = filterStudentAttendence.slice(startIndex, endIndex);

  // Pagination calculations for monthly view
  const monthlyData = MonthlyWiseAttendence?.data || [];
  const monthlyTotalPages = Math.ceil(monthlyData.length / monthlyItemsPerPage);
  const monthlyStartIndex = (monthlyCurrentPage - 1) * monthlyItemsPerPage;
  const monthlyEndIndex = monthlyStartIndex + monthlyItemsPerPage;
  const paginatedMonthlyData = monthlyData.slice(
    monthlyStartIndex,
    monthlyEndIndex,
  );


     const present = monthlyData?.map((student: any) => {
             return student?.days.filter((days)=> days.status === "Present").length
     })

     const absent = monthlyData?.map((student: any) => {
             return student?.days.filter((days)=> days.status === "Absent").length
     })

     const upcommingDays = monthlyData?.map((student: any) => {
             return student?.days.filter((days)=> days.status === "").length
     })

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedClass, selectedSection]);

  useEffect(() => {
    setMonthlyCurrentPage(1);
  }, [selectedClass, selectedSection]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Present":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case "Absent":
        return <XCircle className="h-5 w-5 text-red-500" />;
      case "Late":
        return <Clock className="h-5 w-5 text-amber-500" />;
      case "excused":
        return <Calendar className="h-5 w-5 text-blue-500" />;
      default:
        return null;
    }
  };

  // const handleResetFilter = () => {
  //   setSelectedClass("");
  //   setSelectedSection("");
  //   refetchAttendence();
  //   refetchClassAttendence();
  //   refetchStudentAttendencemonthlywise();
  // };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Present":
        return <Badge className="bg-green-500">Present</Badge>;
      case "Absent":
        return <Badge variant="destructive">Absent</Badge>;
      case "Late":
        return <Badge className="bg-amber-500">Late</Badge>;
      case "excused":
        return <Badge className="bg-blue-500">Excused</Badge>;
      default:
        return null;
    }
  };

  useEffect(() => {
    if (fetchAllAttendence) {
      dispatch(setAllStudentWithAttendence(fetchAllAttendence));
    }
  }, [fetchAllAttendence, dispatch]);

  useEffect(() => {
    if (selectedClass && authAdmin?._id) {
      fetchSections(selectedClass, authAdmin?._id);
    }
  }, [selectedClass, organizationId, selectedSection]);

  const todayDate = new Date().toISOString().split("T")[0];

  return (
    <>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Attendance Management
            </h2>
            <p className="text-muted-foreground">
              Mark, view, and manage student attendance records
            </p>
          </div>
          {/* <div className="flex items-center gap-2">
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div> */}
        </div>

        <Tabs defaultValue="daily" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="daily" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Daily Attendance</span>
            </TabsTrigger>
            <TabsTrigger value="monthly" className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>Monthly View</span>
            </TabsTrigger>
            <TabsTrigger
              value="mark attendence"
              className="flex items-center gap-2"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Mark Attendance</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Daily Attendance</CardTitle>
                <CardDescription>
                  View and update today's attendance for all students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col  gap-4 md:flex-row md:items-end ">
                  <div className="grid gap-2 flex-1">
                    <Label htmlFor="search">Search</Label>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="search"
                        type="search"
                        placeholder="Search by name or roll number..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-2 w-full md:w-[180px]">
                    <Label htmlFor="class-mark">Class</Label>
                    <Select
                      onValueChange={(value) => {
                        const parsedValue = JSON.parse(value);
                        setSelectedClass(parsedValue.className);
                        // setOrganisationId(parsedValue.organisationId);
                        fetchSections(
                          parsedValue.classname,
                          parsedValue.organisationId,
                        );
                      }}
                    >
                      <SelectTrigger id="class-mark">
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {fetchAllClassess?.data.map((classData: any) => (
                          <SelectItem
                            key={classData?.id}
                            value={JSON.stringify({
                              className: classData?.className,
                              organisationId: classData?.organizationId,
                            })}
                          >
                            {classData?.className}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2 w-full md:w-[180px]">
                    <Label htmlFor="section">Section</Label>
                    <Select
                      onValueChange={(value) => setSelectedSection(value)}
                    >
                      <SelectTrigger id="section">
                        <SelectValue placeholder="Select section" />
                      </SelectTrigger>
                      <SelectContent>
                        {sections?.map((section: any) => (
                          <SelectItem key={section} value={section}>
                            {section}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* <div className="grid gap-2 w-full md:w-[180px]">
                  <Button
                    onClick={handleResetFilter}
                    variant="outline"
                    className="flex items-center justify-center gap-2 px-4 py-2 mt-8"
                  >
                    <Filter className="h-4 w-4" />
                    <span>Reset Filter</span>
                  </Button>
                </div> */}
                </div>

                {isLoadingAttendence ? (
                  <div className="mt-6">
                    <AttendanceTableSkeleton />
                  </div>
                ) : paginatedStudents?.length > 0 ? (
                  <div className="mt-6">
                    <div className="rounded-md border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-[50px]">#</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Roll Number</TableHead>
                            <TableHead>Class</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Date</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {paginatedStudents?.map(
                            (student: any, index: number) => (
                              <TableRow key={student._id || index}>
                                <TableCell>{startIndex + index + 1}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8">
                                      <AvatarImage
                                        src={student?.avtar || ""}
                                        alt={student?.studentName || "Student"}
                                      />
                                      <AvatarFallback>
                                        {student?.studentName?.charAt(0) || "S"}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span>{student?.studentName}</span>
                                  </div>
                                </TableCell>
                                <TableCell>{student?.RollNo}</TableCell>
                                <TableCell>{`${student?.Class || "-"}-${
                                  student?.Section || "-"
                                }`}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    {getStatusIcon(student?.AttendanceStatus)}
                                    {getStatusBadge(student?.AttendanceStatus)}
                                  </div>
                                </TableCell>
                                <TableCell className="text-right">
                                  {student?.AttendanceDate}
                                </TableCell>
                                <TableCell className="text-right">
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        disabled={isUpdating}
                                      >
                                        {isUpdating &&
                                        RollNo === student?.RollNo ? (
                                          <span className="flex items-center">
                                            <div className="animate-spin h-4 w-4 mr-2 border-2 border-primary border-t-transparent rounded-full"></div>
                                            Updating...
                                          </span>
                                        ) : (
                                          "Update Status"
                                        )}
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleUpdatedAttendence(
                                            student,
                                            "Present",
                                          )
                                        }
                                        className="text-green-600 focus:text-green-600 focus:bg-green-50"
                                      >
                                        <CheckCircle2 className="h-4 w-4 mr-2" />
                                        Present
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleUpdatedAttendence(
                                            student,
                                            "Absent",
                                          )
                                        }
                                        className="text-red-600 focus:text-red-600 focus:bg-red-50"
                                      >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        Absent
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleUpdatedAttendence(
                                            student,
                                            "Late",
                                          )
                                        }
                                        className="text-amber-600 focus:text-amber-600 focus:bg-amber-50"
                                      >
                                        <Clock className="h-4 w-4 mr-2" />
                                        Late
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </div>

                    <PaginationControls
                      currentPage={currentPage}
                      totalPages={totalPages}
                      itemsPerPage={itemsPerPage}
                      totalItems={filterStudentAttendence.length}
                      onPageChange={setCurrentPage}
                      onItemsPerPageChange={(items) => {
                        setItemsPerPage(items);
                        setCurrentPage(1);
                      }}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 mt-6 border rounded-md bg-muted/20">
                    <Users className="h-10 w-10 text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">
                      {selectedClass && selectedSection
                        ? "No attendance records found for this class and section"
                        : "Select a class and section to view attendance records"}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monthly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Attendance View</CardTitle>
                <CardDescription>
                  View attendance patterns for the entire month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4 md:flex-row md:items-end mb-6">
                  <div className="grid gap-2 w-full md:w-[180px]">
                    <Label htmlFor="class-mark">Class</Label>
                    <Select
                      onValueChange={(value) => {
                        const parsedValue = JSON.parse(value);
                        setSelectedClass(parsedValue.className);
                        // setOrganisationId(parsedValue.organisationId);
                        fetchSections(
                          parsedValue.classname,
                          parsedValue.organisationId,
                        );
                      }}
                    >
                      <SelectTrigger id="class-mark">
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {fetchAllClassess?.data.map((classData: any) => (
                          <SelectItem
                            key={classData?.id}
                            value={JSON.stringify({
                              className: classData?.className,
                              organisationId: classData?.organizationId,
                            })}
                          >
                            {classData?.className}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2 w-full md:w-[180px]">
                    <Label htmlFor="section-monthly">Section</Label>
                    <Select
                      onValueChange={(value) => setSelectedSection(value)}
                    >
                      <SelectTrigger id="section-monthly">
                        <SelectValue placeholder="Select section" />
                      </SelectTrigger>
                      <SelectContent>
                        {sections?.map((section: any) => (
                          <SelectItem key={section} value={section}>
                            {section}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="month-date">Month</Label>
                    <Input
                      id="month-date"
                      type="month"
                      value={selectDate.substring(0, 7)}
                      onChange={(e) => setSelectDate(`${e.target.value}-01`)}
                    />
                  </div>
                  
                </div>

                {isLoadingMonthlyWise ? (
                  <MonthlyViewSkeleton />
                ) : paginatedMonthlyData?.length > 0 ? (
                  <div className="space-y-8">
                    {paginatedMonthlyData?.map(
                      (student: any, index: number) => (
                        <div
                          key={student?.RollNo || index}
                          className="bg-card rounded-lg border p-4"
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <Avatar className="h-12 w-12">
                              <AvatarImage
                                src={student?.avtar || ""}
                                alt={student?.studentName || "Student"}
                              />
                              <AvatarFallback>
                                {student?.studentName?.charAt(0) || "S"}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="text-lg font-semibold">
                                {student?.studentName}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                Roll Number: {student?.RollNo} | Class:{" "}
                                {student?.Class}-{student?.Section}
                              </p>
                            </div>
                          </div>

                          <div className="attendance-grid grid grid-cols-7 gap-2 mb-4">
                            {student?.days?.map((day: any, index: number) => (
                              <div
                                key={day.day || index}
                                className={`attendance-cell p-2 rounded-md text-center text-sm ${
                                  day?.status === "Present"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                                    : day?.status === "Late"
                                      ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                                      : todayDate >= day.date
                                        ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                                        : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                                }`}
                                title={`Day ${index + 1}: ${
                                  day?.status?.charAt(0).toUpperCase() +
                                  day?.status?.slice(1)
                                }`}
                              >
                                {index + 1}
                              </div>
                            ))}
                          </div>

                          {/* <div className="flex flex-wrap gap-4 mb-4 p-2 bg-muted/20 rounded-md">
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-sm bg-green-500"></div>
                              <span className="text-sm">Present</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-sm bg-red-500"></div>
                              <span className="text-sm">Absent</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-sm bg-amber-500"></div>
                              <span className="text-sm">Late</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 rounded-sm bg-blue-500"></div>
                              <span className="text-sm">Upcoming</span>
                            </div>
                          </div> */}

                          {/* <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                            <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                              <CardContent className="p-4">
                                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                                  {student?.presentDays || 0}
                                </div>
                                <p className="text-sm text-green-600 dark:text-green-400">
                                  Present Days
                                </p>
                              </CardContent>
                            </Card>
                            <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
                              <CardContent className="p-4">
                                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                                  {student?.absentDays || 0}
                                </div>
                                <p className="text-sm text-red-600 dark:text-red-400">
                                  Absent Days
                                </p>
                              </CardContent>
                            </Card>


 
                            <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                              <CardContent className="p-4">
                                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                  {student?.upcommingDays || 0}
                                </div>
                                <p className="text-sm text-blue-600 dark:text-blue-400">
                                  Upcoming Days
                                </p>
                              </CardContent>
                            </Card>
                          </div> */}
                        </div>
                      ),
                    )}

                    <PaginationControls
                      currentPage={monthlyCurrentPage}
                      totalPages={monthlyTotalPages}
                      itemsPerPage={monthlyItemsPerPage}
                      totalItems={monthlyData.length}
                      onPageChange={setMonthlyCurrentPage}
                      onItemsPerPageChange={(items) => {
                        setMonthlyItemsPerPage(items);
                        setMonthlyCurrentPage(1);
                      }}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 mt-6 border rounded-md bg-muted/20">
                    <CalendarDays className="h-10 w-10 text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">
                      {selectedClass
                        ? "No monthly attendance data found for this class and section"
                        : "Select a class and section to view monthly attendance"}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mark attendence" className="space-y-4">
            <div className="container mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl mb-2">
                    Mark Attendance
                  </CardTitle>
                  <CardDescription>
                    Record attendance for multiple students at once
                  </CardDescription>

                  <div className="flex flex-col gap-4 md:flex-row md:items-end mt-4">
                    <div className="grid gap-2 w-full md:w-[180px]">
                      <Label htmlFor="class-mark">Class</Label>
                      <Select
                        onValueChange={(value) => {
                          const parsedValue = JSON.parse(value);
                          setSelectedClass(parsedValue.className);
                          // setOrganisationId(parsedValue.organisationId);
                          fetchSections(
                            parsedValue.classname,
                            parsedValue.organisationId,
                          );
                        }}
                      >
                        <SelectTrigger id="class-mark">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          {fetchAllClassess?.data.map((classData: any) => (
                            <SelectItem
                              key={classData?.id}
                              value={JSON.stringify({
                                className: classData?.className,
                                organisationId: classData?.organizationId,
                              })}
                            >
                              {classData?.className}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid gap-2 w-full md:w-[180px]">
                      <Label htmlFor="section-mark">Section</Label>
                      <Select
                        onValueChange={(value) => setSelectedSection(value)}
                      >
                        <SelectTrigger id="section-mark">
                          <SelectValue placeholder="Select section" />
                        </SelectTrigger>
                        <SelectContent>
                          {sections?.map((section: any) => (
                            <SelectItem key={section} value={section}>
                              {section}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* <div className="grid gap-2 w-full md:w-[180px]">
                    <Label htmlFor="attendance-date">Date</Label>
                    <Input id="attendance-date" type="date" value={selectDate} onChange={handleDateChange} />
                  </div> */}

                    {/* <div className="grid gap-2 w-full md:w-[180px]">
                    <Button
                      onClick={handleResetFilter}
                      variant="outline"
                      className="flex items-center justify-center gap-2 px-4 py-2 mt-8"
                    >
                      <Filter className="h-4 w-4" />
                      <span>Reset Filter</span>
                    </Button>
                  </div> */}
                  </div>
                </CardHeader>

                <CardContent>
                  {isLoadingClassWise ? (
                    <MarkAttendanceSkeleton />
                  ) : selectedClass &&
                    getClassWiseAttendenceData?.data?.length > 0 ? (
                    <div className="space-y-4 mt-4">
                      <div className="flex items-center justify-between border-b pb-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="selectAll"
                            checked={absentRollNos.length === 0}
                            onCheckedChange={toggleAllStudents}
                          />
                          <Label htmlFor="selectAll" className="font-semibold">
                            Mark All Present
                          </Label>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <span className="text-green-600 font-medium">
                            {getClassWiseAttendenceData?.data?.length -
                              absentRollNos.length}{" "}
                            Present
                          </span>{" "}
                          /
                          <span className="text-red-600 font-medium">
                            {" "}
                            {absentRollNos.length} Absent
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {selectedClass &&
                          getClassWiseAttendenceData?.data?.map(
                            (student: any) => (
                              <div
                                key={student.RollNo}
                                className={`flex items-center space-x-2 p-3 rounded-md transition-colors ${
                                  !absentRollNos.includes(student?.RollNo)
                                    ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50"
                                    : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50"
                                }`}
                              >
                                <Checkbox
                                  id={student.RollNo}
                                  checked={
                                    !absentRollNos.includes(student?.RollNo)
                                  }
                                  onCheckedChange={() =>
                                    toggleStudentAttendance(student?.RollNo)
                                  }
                                />
                                <Label
                                  htmlFor={student.RollNo}
                                  className="flex-1 cursor-pointer"
                                >
                                  <span className="font-medium">
                                    {student?.studentName}
                                  </span>
                                  <span className="text-sm text-muted-foreground ml-2">
                                    ({student?.RollNo})
                                  </span>
                                </Label>

                                <Avatar className="h-8 w-8">
                                  <AvatarImage
                                    src={student?.avtar || "/placeholder.svg"}
                                    alt={student?.studentName}
                                  />
                                  <AvatarFallback>
                                    {student?.studentName?.charAt(0) || "N/A"}
                                  </AvatarFallback>
                                </Avatar>
                              </div>
                            ),
                          )}
                      </div>

                      <Button
                        onClick={handleSubmitBulkAttendence}
                        className="w-full mt-6"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center">
                            <div className="animate-spin h-4 w-4 mr-2 border-2 border-background border-t-transparent rounded-full"></div>
                            Submitting...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <ClipboardCheck className="h-4 w-4 mr-2" />
                            Mark Attendance
                          </span>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-40 mt-6 border rounded-md bg-muted/20">
                      <Users className="h-10 w-10 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">
                        {selectedClass && selectedSection
                          ? "No students found for this class and section"
                          : "Select a class and section to view students"}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {paginatedStudents?.length > 0 && (
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Recent Attendance Records
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-[50px]">#</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Roll Number</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Date</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {paginatedStudents
                            ?.slice(0, 5)
                            ?.map((student: any, index: number) => (
                              <TableRow key={student._id || index}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8">
                                      <AvatarImage
                                        src={student?.avtar || ""}
                                        alt={student?.studentName || "Student"}
                                      />
                                      <AvatarFallback>
                                        {student?.studentName?.charAt(0) || "S"}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span>{student?.studentName}</span>
                                  </div>
                                </TableCell>
                                <TableCell>{student?.RollNo}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    {getStatusIcon(student?.AttendanceStatus)}
                                    {getStatusBadge(student?.AttendanceStatus)}
                                  </div>
                                </TableCell>
                                <TableCell className="text-right">
                                  {student?.AttendanceDate}
                                </TableCell>
                                <TableCell className="text-right">
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        disabled={isUpdating}
                                      >
                                        {isUpdating &&
                                        RollNo === student?.RollNo ? (
                                          <span className="flex items-center">
                                            <div className="animate-spin h-4 w-4 mr-2 border-2 border-primary border-t-transparent rounded-full"></div>
                                            Updating...
                                          </span>
                                        ) : (
                                          "Update"
                                        )}
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleUpdatedAttendence(
                                            student,
                                            "Present",
                                          )
                                        }
                                        className="text-green-600 focus:text-green-600 focus:bg-green-50"
                                      >
                                        <CheckCircle2 className="h-4 w-4 mr-2" />
                                        Present
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleUpdatedAttendence(
                                            student,
                                            "Absent",
                                          )
                                        }
                                        className="text-red-600 focus:text-red-600 focus:bg-red-50"
                                      >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        Absent
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() =>
                                          handleUpdatedAttendence(
                                            student,
                                            "Late",
                                          )
                                        }
                                        className="text-amber-600 focus:text-amber-600 focus:bg-amber-50"
                                      >
                                        <Clock className="h-4 w-4 mr-2" />
                                        Late
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <style jsx global>{`
          .attendance-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 4px;
          }

          .present {
            background-color: #22c55e;
          }

          .absent {
            background-color: #ef4444;
          }

          .late {
            background-color: #f59e0b;
          }

          .excused {
            background-color: #3b82f6;
          }

          .holiday {
            background-color: #8b5cf6;
          }
        `}</style>
      </div>
    </>
  );
}
