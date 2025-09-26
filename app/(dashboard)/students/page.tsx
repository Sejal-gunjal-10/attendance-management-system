"use client";

import type React from "react";
import { useState, useEffect, useMemo } from "react";
import {
  Download,
  Filter,
  MoreHorizontal,
  Search,
  Trash,
  UserPlus,
  QrCode,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye,
  Loader2,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import Image from "next/image";
import {
  create_Student,
  getAllStudents,
  delete_Student,
  delete_Bulk_Students,
} from "@/components/ApiServices/AllApiServices";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMutation } from "@tanstack/react-query";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useGetAllClasses from "@/hooks/useGetAllClassess";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { clearStudent, setFormData } from "@/components/AllSlices/StudentSlice";
import { useSections } from "@/lib/sectionContext";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { Badge } from "@/components/ui/badge";
import StatsCardSkeleton from "@/components/StatsCardSkeleton/StatsCardSkeleton";
import StudentTableSkeleton from "@/components/StudentTableSkeleton/StudentTableSkeleton";
import { useRouter } from "next/navigation";
import { ExcelPopup } from "@/components/Excelfilemodel/ExcelfileModel";
import { Checkbox } from "@/components/ui/checkbox";
import StudentDeleteModal from "@/components/StudentDeleteModel/StudentDeleteModel";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import ClassHome from "@/components/CreateClass/ClassHome";

export default function StudentsPage({ className }: { className?: string }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState("All"); // Default value changed to "All"
  // const [OrganizationId, setOrganizationId] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [activeTab, setActiveTab] = useState("all");
  const [excelpopup, setExcelPopup] = useState(false);
  const [studentIds, setStudentsIds] = useState([]);

  const [openStudentModel, setStudentOpenModel] = useState(false);

  const { authTeacher } = useAuthTeacher();

  const router = useRouter();

  const { authAdmin } = useAuthAdmin();

  const organizationId = authAdmin?._id
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;

  const isLoginAdminOrNot = Object.keys(authAdmin).length > 0;

  const authAdminId = authAdmin?._id;

  const dispatch = useAppDispatch();
  const { formData } = useAppSelector((state) => state.student);
  const { toast } = useToast();

  const handleSelectAll = () => {
    if (studentIds.length === 0) {
      setStudentsIds(
        allStudents?.data?.students?.map((student: any) => student._id),
      );
    } else {
      setStudentsIds([]);
    }
  };

  const unCheckedPerticularStudent = (studentId: string) => {
    if (studentIds.includes(studentId)) {
      setStudentsIds(studentIds.filter((id: string) => id !== studentId));
    } else {
      setStudentsIds([...studentIds, studentId]);
    }
  };

  const {
    mutate: mutateDeleteBulkStudents,
    isPending: isLoadingDeleteBulkStudents,
  } = useMutation({
    mutationFn: async (formdata: any) => await delete_Bulk_Students(formdata),
    onSuccess: (data) => {
      toast({
        title: "✅ Success",
        description: data.message || "Students deleted successfully",
      });
      setStudentOpenModel(false);
      refetchAllStudents();
      dispatch(clearStudent());
      setIsAddStudentOpen(false);
      setStudentsIds([]);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error?.response?.data?.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handleDeleteBulkStudents = async() => {
    const formdata = {
      ids: studentIds,
      organizationId: organizationId,
    };
    mutateDeleteBulkStudents(formdata);
    await refetchAllStudents()

  };

  const { sections, fetchSections, fetch_Data_Class_And_Section_Wise } =
    useSections();

  const { data: fetchAllClassess, isLoading: isLoadingClasses } =
    useGetAllClasses();

  const {
    data: allStudents,
    refetch: refetchAllStudents,
    isLoading: isLoadingStudents,
  } = useQuery({
    queryKey: ["allStudents", organizationId],
    queryFn: async () => await getAllStudents(organizationId),
    enabled: !!organizationId,
    staleTime: 0,
  });

  const { mutate, isPending: isLoadingAddStudent } = useMutation({
    mutationFn: async (formdata: any) => await create_Student(formdata),
    onSuccess: async (data) => {
      toast({
        title: "✅ Success",
        description: data?.data?.message || "Student added successfully",
      });

      await refetchAllStudents();
      dispatch(clearStudent());
      setIsAddStudentOpen(false);
    },

    onError: (error) => {
      console.log("error", error);
      toast({
        title: "Error",
        description: error?.response?.data?.message || "Something went wrong",
      });
    },
  });



  // ✅ Fix: accept an object as parameter
  const { mutate: studentDeleteMutation } = useMutation({
    mutationFn: async ({
      organizationId,
      studentId,
    }: {
      organizationId: string;
      studentId: string;
    }) => {
      return await delete_Student(organizationId, studentId);
    },
    onSuccess: () => {
      toast({
        title: "✅ Success",
        description: "Student deleted successfully",
      });
      refetchAllStudents();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete student",
      });
    },
  });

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

  const handleInputChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | { target: { name: string; value: string } },
  ) => {
    const { name, value } = e.target;
    dispatch(setFormData({ [name]: value }));
  };

  const handleTeacherFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "avatar" | "coverImage",
  ) => {
    if (e.target.files && e.target.files[0]) {
      dispatch(setFormData({ [field]: e.target.files?.[0] || null }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const studentformData = new FormData();
    studentformData.append("firstName", formData.firstName);
    studentformData.append("lastName", formData.lastName);
    studentformData.append("RollNo", formData.RollNo);
    studentformData.append("Class", formData.Class);
    studentformData.append("Section", selectedSection);
    studentformData.append("email", formData.email);
    studentformData.append("password", formData.password);
    if (formData.avatar) {
      studentformData.append("avatar", formData.avatar);
    }
    if (formData.coverImage) {
      studentformData.append("coverImage", formData.coverImage);
    }
    studentformData.append("phoneNumber", formData.phoneNumber);
    studentformData.append("fatherEmail", formData.fatherEmail);

    mutate(studentformData);
    setIsLoading(false);
  };



  const downloadQRCode = (barcodeUrl: string, studentName: string) => {
    if (!barcodeUrl) {
      toast({
        title: "❌ Error",
        description: "QR code not available for this student",
        variant: "destructive",
      });
      return;
    }

    const link = document.createElement("a");
    link.href = barcodeUrl;
    link.download = `${studentName.replace(/\s+/g, "_")}_qrcode.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "✅ Success",
      description: "QR code downloaded successfully",
    });
  };

  const PaginationControls = () => (
    <div className="flex items-center justify-between px-2 py-4">
      <div className="flex items-center space-x-2">
        <p className="text-sm text-muted-foreground">
          Showing {startIndex + 1} to{" "}
          {Math.min(endIndex, filteredStudents.length)} of{" "}
          {filteredStudents.length} entries
        </p>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">Rows per page</p>
          <Select
            value={entriesPerPage.toString()}
            onValueChange={(value) => setEntriesPerPage(Number(value))}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent side="top">
              {[5, 10, 20, 30, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={pageSize.toString()}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center space-x-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Filter and pagination logic
  const filteredStudents = useMemo(() => {
    if (!allStudents?.data?.students) return [];

    return allStudents.data.students.filter((student: any) => {
      const matchesSearch =
        student?.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student?.RollNo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student?.Class?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student?.Section?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student?.email?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesClass =
        selectedClass === "All" || student?.Class === selectedClass;
      const matchesSection =
        selectedSection === "" || student?.Section === selectedSection;
      const matchesTab = activeTab === "all" || student?.status === activeTab;

      return matchesSearch && matchesClass && matchesSection && matchesTab;
    });
  }, [allStudents, searchQuery, selectedClass, selectedSection, activeTab]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredStudents.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const currentStudents = filteredStudents.slice(startIndex, endIndex);

  // Statistics
  const stats = useMemo(() => {
    const students = allStudents?.data?.students || [];
    return {
      total: students.length,
      active: students.filter((s: any) => s.status === "active").length,
      inactive: students.filter((s: any) => s.status === "inactive").length,
      classes: new Set(students.map((s: any) => s.Class)).size,
    };
  }, [allStudents]);

  const StudentModelClose = () => {
    setStudentOpenModel(false);
  };

  const handleClose = () => {
    setExcelPopup(false);
  };

  return (
    <>
      {openStudentModel && (
        <StudentDeleteModal
          open={openStudentModel}
          onClose={StudentModelClose}
          isLoadingDeleteBulkStudents={isLoadingDeleteBulkStudents}
          handleDeleteBulkStudents={handleDeleteBulkStudents}
          refetchAllStudents={refetchAllStudents}
          studentIds={studentIds}
        />
      )}
      {excelpopup && (
        <ExcelPopup
          ExcelPopup={excelpopup}
          handleClose={handleClose}
          refetchAllStudents={refetchAllStudents}
        />
      )}
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Student Management
            </h2>
            <p className="text-muted-foreground">
              Add, edit, and manage student information
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => setExcelPopup(true)} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Dialog open={isAddStudentOpen} onOpenChange={setIsAddStudentOpen}>
              <DialogTrigger asChild>
                <Button>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Student
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Student</DialogTitle>
                  <DialogDescription>
                    Enter the student details below to add them to the system.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="first-name">First Name</Label>
                        <Input
                          id="first-name"
                          placeholder="First name"
                          name="firstName"
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="last-name">Last Name</Label>
                        <Input
                          id="last-name"
                          placeholder="Last name"
                          name="lastName"
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="roll-number">Roll Number</Label>
                      <Input
                        id="roll-number"
                        placeholder="Roll number"
                        name="RollNo"
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="class">Class</Label>
                        <Select
                          required
                          onValueChange={(value) => {
                            const parseData = JSON.parse(value);
                            handleInputChange({
                              target: {
                                name: "Class",
                                value: parseData.className,
                              },
                            });
                            fetchSections(parseData.className, organizationId);
                          }}
                        >
                          <SelectTrigger id="class">
                            <SelectValue placeholder="Select class" />
                          </SelectTrigger>
                          <SelectContent>
                            {fetchAllClassess?.data.map((classData: any) => (
                              <SelectItem
                                key={classData?.id}
                                value={JSON.stringify({
                                  className: classData?.className,
                                  organizationId: classData?.organizationId,
                                })}
                              >
                                {classData?.className}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="section">Section</Label>

                        <Select
                          value={selectedSection}
                          onValueChange={(value) => {
                            setSelectedSection(value);
                            handleInputChange({
                              target: {
                                name: "Section",
                                value: value,
                              },
                            });
                          }}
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
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Email address"
                        name="email"
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Password"
                        name="password"
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="Phone number"
                        name="phoneNumber"
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="parent-email">Parent Email</Label>
                      <Input
                        id="parent-email"
                        type="email"
                        placeholder="Parent email address"
                        name="fatherEmail"
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="avatar">Profile Image</Label>
                      <Input
                        id="avatar"
                        name="avatar"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleTeacherFileChange(e, "avatar")}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="coverImage">Cover Image</Label>
                      <Input
                        id="coverImage"
                        name="coverImage"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleTeacherFileChange(e, "coverImage")
                        }
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setIsAddStudentOpen(false)}
                      type="button"
                    >
                      Cancel
                    </Button>
                    
<Button type="submit" disabled={isLoadingAddStudent} className="flex items-center gap-2">
  {isLoadingAddStudent ? (
    <>
      <Loader2 className="h-4 w-4 animate-spin" />
      Adding...
    </>
  ) : (
    "Add Student"
  )}
</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Statistics Cards */}
        {isLoadingStudents ? (
          <StatsCardSkeleton />
        ) : (
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <UserPlus className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Total Students
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.total}</div>
                <p className="text-xs text-muted-foreground">
                  All registered students
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-4"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="all">All Students ({stats.total})</TabsTrigger>
            <TabsTrigger value="createclass">Create Class</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Student Directory</CardTitle>
                <CardDescription>
                  View and manage all students in the system
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col gap-4 md:flex-row md:items-end mb-6">
                  <div className="grid gap-2 flex-1">
                    <Label htmlFor="search">Search</Label>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="search"
                        type="search"
                        placeholder="Search by name, roll number, or email..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid gap-2 w-full md:w-[180px]">
                    <Label htmlFor="class-filter">Class</Label>
                    <Select
                      value={selectedClass}
                      onValueChange={setSelectedClass}
                    >
                      <SelectTrigger id="class-filter">
                        <SelectValue placeholder="All Classes" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Classes</SelectItem>
                        {fetchAllClassess?.data.map((classData: any) => (
                          <SelectItem
                            key={classData?.id}
                            value={classData?.className}
                          >
                            {classData?.className}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2 w-full md:w-[180px]">
                    <Label htmlFor="section-filter">Section</Label>
                    <Select
                      value={selectedSection}
                      onValueChange={setSelectedSection}
                    >
                      <SelectTrigger id="section-filter">
                        <SelectValue placeholder="All Sections" />
                      </SelectTrigger>
                      <SelectContent>
                        {/* <SelectItem value="">All Sections</SelectItem> */}

                        {sections?.map((section: any) => (
                          <SelectItem key={section} value={section}>
                            {section}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Table */}
                {isLoadingStudents ? (
                  <StudentTableSkeleton />
                ) : (
                  <>
                    <div className="rounded-xl border border-border/50 overflow-hidden shadow-sm bg-card">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-b border-border/50 bg-muted/30 hover:bg-muted/50 transition-colors">
                            <TableHead className="w-[70px] font-semibold">
                              <div className="flex items-center gap-3 py-1">
                                <Checkbox
                                  className="h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-200"
                                  checked={
                                    studentIds.length ===
                                    allStudents?.data?.students?.length
                                  }
                                  onCheckedChange={handleSelectAll}
                                  disabled={allStudents === undefined}
                                />

                                <span
                                  onClick={() => setStudentOpenModel(true)}
                                  className="text-xs font-medium bg-primary/10 cursor-pointer text-primary px-2 py-1 rounded-full min-w-[24px] text-center"
                                >
                                  {studentIds.length}
                                </span>
                              </div>
                            </TableHead>
                            <TableHead className="font-semibold text-foreground">
                              Student
                            </TableHead>
                            <TableHead className="font-semibold text-foreground">
                              Roll Number
                            </TableHead>
                            <TableHead className="font-semibold text-foreground">
                              Class
                            </TableHead>
                            <TableHead className="font-semibold text-foreground">
                              Section
                            </TableHead>
                            {/* <TableHead className="font-semibold text-foreground">
                              Status
                            </TableHead> */}
                            <TableHead className="font-semibold text-foreground">
                              Email
                            </TableHead>
                            <TableHead className="font-semibold text-foreground">
                              QR Code
                            </TableHead>
                            <TableHead className="text-right font-semibold text-foreground">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {currentStudents.length > 0 ? (
                            currentStudents.map(
                              (student: any, index: number) => (
                                <TableRow
                                  key={student?._id}
                                  className={`
                  group transition-all duration-200 ease-in-out border-b border-border/30 last:border-b-0
                  ${
                    studentIds.includes(student._id)
                      ? "bg-primary/5 border-primary/20 shadow-sm ring-1 ring-primary/10"
                      : "hover:bg-muted/30"
                  }
                `}
                                >
                                  <TableCell className="py-4">
                                    <Checkbox
                                      checked={studentIds.includes(student._id)}
                                      onCheckedChange={() =>
                                        unCheckedPerticularStudent(student._id)
                                      }
                                      className="h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-200"
                                    />
                                  </TableCell>
                                  <TableCell className="py-4">
                                    <div className="flex items-center gap-3">
                                      <div className="relative">
                                        <Avatar className="h-11 w-11 ring-2 ring-border/20 transition-all duration-200 group-hover:ring-primary/30">
                                          <AvatarImage
                                            src={
                                              student?.avatarImge ||
                                              "/placeholder.svg"
                                            }
                                            className="object-cover"
                                          />
                                          <AvatarFallback className="bg-primary/10 text-primary font-medium text-sm">
                                            {student.firstName?.charAt(0)}
                                            {student.lastName?.charAt(0)}
                                          </AvatarFallback>
                                        </Avatar>
                                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                                      </div>
                                      <div className="space-y-1">
                                        <div className="font-medium text-foreground leading-none">
                                          {student?.firstName}{" "}
                                          {student?.lastName}
                                        </div>
                                        <div className="text-sm text-muted-foreground leading-none">
                                          {student?.email}
                                        </div>
                                      </div>
                                    </div>
                                  </TableCell>
                                  <TableCell className="py-4">
                                    <Badge
                                      variant="outline"
                                      className="font-mono text-xs bg-muted/50 border-border/50 hover:bg-muted transition-colors"
                                    >
                                      {student?.RollNo}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="py-4">
                                    <span className="font-medium text-sm">
                                      {student?.Class}
                                    </span>
                                  </TableCell>
                                  <TableCell className="py-4">
                                    <span className="font-medium text-sm">
                                      {student?.Section}
                                    </span>
                                  </TableCell>

                                  <TableCell className="py-4">
                                    <span className="text-sm text-muted-foreground">
                                      {student?.fatherEmail}
                                    </span>
                                  </TableCell>
                                  <TableCell className="py-4">
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <div
                                            className="flex items-center gap-2 cursor-pointer group/qr transition-all duration-200"
                                            onClick={() =>
                                              downloadQRCode(
                                                student?.barcode,
                                                `${student?.firstName}_${student?.lastName}`,
                                              )
                                            }
                                          >
                                            {student?.barcode ? (
                                              <div className="relative overflow-hidden rounded-lg border border-border/50 bg-background p-1 group-hover/qr:border-primary/50 transition-all duration-200">
                                                <Image
                                                  src={
                                                    student?.barcode ||
                                                    "/placeholder.svg"
                                                  }
                                                  alt="QR Code"
                                                  width={48}
                                                  height={48}
                                                  className="rounded-md transition-all duration-200 group-hover/qr:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-black/0 group-hover/qr:bg-black/10 flex items-center justify-center transition-all duration-200 rounded-lg">
                                                  <Download className="h-3 w-3 text-white opacity-0 group-hover/qr:opacity-100 transition-all duration-200" />
                                                </div>
                                              </div>
                                            ) : (
                                              <div className="flex items-center justify-center w-[50px] h-[50px] border border-dashed border-border/50 rounded-lg bg-muted/30 group-hover/qr:border-primary/50 group-hover/qr:bg-primary/5 transition-all duration-200">
                                                <QrCode className="h-5 w-5 text-muted-foreground group-hover/qr:text-primary transition-colors duration-200" />
                                              </div>
                                            )}
                                          </div>
                                        </TooltipTrigger>
                                        <TooltipContent
                                          side="top"
                                          className="bg-popover border border-border/50 shadow-lg"
                                        >
                                          <p className="text-xs">
                                            Click to download QR code
                                          </p>
                                        </TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  </TableCell>
                                  <TableCell className="text-right py-4">
                                    <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          className="h-8 w-8 hover:bg-muted/80 transition-all duration-200 group-hover:opacity-100 opacity-60"
                                        >
                                          <MoreHorizontal className="h-4 w-4" />
                                          <span className="sr-only">
                                            Actions
                                          </span>
                                        </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent
                                        align="end"
                                        className="w-48 bg-popover border border-border/50 shadow-lg"
                                      >
                                        <DropdownMenuItem
                                          onClick={() =>
                                            router.push(
                                              `/studentprofile/${student._id}`,
                                            )
                                          }
                                          className="cursor-pointer hover:bg-muted/80 transition-colors duration-200"
                                        >
                                          <Eye className="h-4 w-4 mr-2" />
                                          View Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator className="bg-border/50" />
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  </TableCell>
                                </TableRow>
                              ),
                            )
                          ) : (
                            <TableRow>
                              <TableCell
                                colSpan={9}
                                className="h-32 text-center"
                              >
                                <div className="flex flex-col items-center gap-4 py-8">
                                  <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center">
                                    <UserPlus className="h-8 w-8 text-muted-foreground" />
                                  </div>
                                  <div className="space-y-2">
                                    <p className="text-lg font-semibold text-foreground">
                                      No students found
                                    </p>
                                    <p className="text-sm text-muted-foreground max-w-md">
                                      {searchQuery ||
                                      selectedClass ||
                                      selectedSection
                                        ? "Try adjusting your filters or search terms to find students."
                                        : "Get started by adding your first student to the system."}
                                    </p>
                                  </div>
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>

                    {/* Pagination */}
                    {filteredStudents.length > 0 && <PaginationControls />}
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="createclass">
            <ClassHome />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
