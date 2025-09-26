"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SkeletonCard } from "@/components/ImageSkeletten/ImageSkeletten";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CalendarIcon,
  LayoutDashboard,
  Camera,
  User,
  Settings,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AttendanceCalendar } from "@/components/studentsComponents/attendance-calendar";
import { StudentInfo } from "@/components/studentsComponents/student-info";
import { AttendanceStatistics } from "@/components/studentsComponents/attendance-statistics";
import { AttendanceReports } from "@/components/studentsComponents/attendance-reports";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ApiServices } from "@/components/ApiServices/ApiServices";
import type React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  update_Student_Profile,
  fetch_Student_With_Id,
  fetch_Single_Student_Attendence,
  get_student_wise_permission,
  get_Single_Student_Attendence_WIth_Monthly_Wise,
} from "@/components/ApiServices/AllApiServices";
import { useToast } from "@/hooks/use-toast";
import { useAuthStudent } from "@/lib/AuthUsers/AuthStudents";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import CommonSpinner from "@/components/CommonSpinner/CommonSpinner";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";

export default function StudentProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const [attendanceData, setAttendenceData] = useState({});
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadType, setUploadType] = useState<"avatar" | "background" | null>(
    null,
  );

  const [newPassword, setNewPassword] = useState("");
  const [studentId, setStudentId] = useState("");
  const { authAdmin } = useAuthAdmin();
  const { authStudent } = useAuthStudent();
  const { authTeacher } = useAuthTeacher();
  const organisationId = authAdmin?._id
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;

  const [studentProfileformData, setStudentProfileformData] = useState({});
  const [avatarImagePreview, setAvatarImagePreview] = useState("");
  const [backgroundImagePreview, setBackgroundImagePreview] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toLocaleString("default", { month: "long" }),
  );
  const [seletedYear, setSelectedYear] = useState("");

  const [studentPermission, setStudentPermissions] = useState([]);

  const { toast } = useToast();

  const isAuthStudentsOrNot = Object.keys(authStudent).length > 0;

  // Update Students Profile with proper FormData handling
  const { mutate: updateStudentImage, isPending: isUpdatingStudentImage } =
    useMutation({
      mutationFn: async (formData: FormData) =>
        await update_Student_Profile(formData),
      onSuccess: (data) => {
        toast({
          title: "Success",
          description: data?.message,
          duration: 3000,
        });
        setIsUploading(false);
        setUploadProgress(0);
        setUploadType(null);
        setDialogOpen(false);
        // Refetch student data to get updated images
        refetch();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error?.response?.data?.message,
          variant: "destructive",
        });
        setIsUploading(false);
        setUploadProgress(0);
        setUploadType(null);
      },
    });

  const {
    data: StudentsData,
    isLoading,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["fetchSTudentWithId", params?.id, organisationId],
    queryFn: async () =>
      await fetch_Student_With_Id(params?.id, organisationId),
    enabled: !!params?.id,
  });

  useEffect(() => {
    if (StudentsData) {
      setStudentProfileformData({
        Class: StudentsData?.data?.Class || "",
        RollNo: StudentsData?.data?.RollNo || "",
        Section: StudentsData?.data?.Section || "",
        avatarImge: StudentsData?.data?.avatarImge || null,
        backgroundImage: StudentsData?.data?.backgroundImage || null,
        barcode: StudentsData?.data?.barcode || "",
        customPermissions: StudentsData?.data?.customPermissions || [],
        email: StudentsData?.data?.email || "",
        fatherEmail: StudentsData?.data?.fatherEmail || "",
        firstName: StudentsData?.data?.firstName || "",
        lastName: StudentsData?.data?.lastName || "",
        organizationId: StudentsData?.data?.organizationId || "",
        password: StudentsData?.data?.password || "",
        phoneNumber: StudentsData?.data?.phoneNumber || "",
        role: StudentsData?.data?.role?.role || "",
        studentId: isAuthStudentsOrNot ? authStudent?._id : params?.id,
      });
    }
  }, [StudentsData]);

  // Fetch Attendance Data

  const { data: studentPermissionData } = useQuery({
    queryKey: ["studentPermissionData", params?.id],
    queryFn: async () =>
      await get_student_wise_permission(params?.id, organisationId),
    enabled: !!params?.id || !!organisationId,
  });

  useEffect(() => {
    if (studentPermissionData) {
      setStudentPermissions(studentPermissionData?.data);
    }
  }, [studentPermissionData, organisationId]);

  const selctedYear = new Date().getFullYear().toString();

  let query = {
    studentRoll: studentProfileformData?.RollNo,
    organizationId: studentProfileformData?.organizationId,
    month: selectedMonth,
    year: new Date().getFullYear().toString(),
  };

  const {
    data: AttendenceData,
    isLoading: isAttendenceLoading,
    isFetching: isAttendenceFetching,
  } = useQuery({
    queryKey: [
      "fetchSingleStudentAttendence",
      params?.id,
      organisationId,
      selectedMonth,
      selctedYear,
    ],
    queryFn: async () =>
      await get_Single_Student_Attendence_WIth_Monthly_Wise(query),
    enabled: !!params?.id && !!selectedMonth,
  });

  useEffect(() => {
    if (Array.isArray(AttendenceData) && AttendenceData?.length > 0) {
      setAttendenceData(AttendenceData[0]);
    }
  }, [AttendenceData, selectedMonth]);

  // Improved image upload handler
  const handleUploadImage = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "avatar" | "background",
  ) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;

      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid file type",
          description: "Please select an image file",
          variant: "destructive",
        });
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 5MB",
          variant: "destructive",
        });
        return;
      }

      setIsUploading(true);
      setUploadType(type);
      setUploadProgress(10);

      // Create preview
      const previewUrl = URL.createObjectURL(file);
      if (type === "avatar") {
        setAvatarImagePreview(previewUrl);
      } else {
        setBackgroundImagePreview(previewUrl);
      }

      setUploadProgress(30);

      // Create FormData properly
      const formData = new FormData();

      if (type === "avatar") {
        formData.append("avatar", file);
      } else {
        formData.append("coverImage", file);
      }

      formData.append("studentId", studentProfileformData.studentId);
      formData.append("organizationId", studentProfileformData.organizationId);

      setUploadProgress(60);

      // Call the API with FormData
      updateStudentImage(formData);

      setUploadProgress(100);
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: "An error occurred while uploading the image",
        variant: "destructive",
      });
      setIsUploading(false);
      setUploadProgress(0);
      setUploadType(null);
    }
  };

  const handle_Update_Student_Profile = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setStudentProfileformData((prevFormData) => ({
      ...prevFormData,
      [e.target.name]: e.target.value,
    }));
  };

  const resetPreviews = () => {
    setAvatarImagePreview("");
    setBackgroundImagePreview("");
    setUploadProgress(0);
    setUploadType(null);
  };

  const getCurrentBackgroundImage = () => {
    if (backgroundImagePreview && uploadType === "background") {
      return backgroundImagePreview;
    }
    return (
      studentProfileformData?.backgroundImage ||
      "/placeholder.svg?height=300&width=800"
    );
  };

  const getCurrentAvatarImage = () => {
    if (avatarImagePreview && uploadType === "avatar") {
      return avatarImagePreview;
    }
    return (
      studentProfileformData?.avatarImge ||
      "/placeholder.svg?height=128&width=128"
    );
  };

  const handle_Submit_Student_Profile = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    try {
      e.preventDefault();
      const formData = new FormData();
      formData.append("firstName", studentProfileformData.firstName);
      formData.append("lastName", studentProfileformData.lastName);
      formData.append("Section", studentProfileformData.Section);
      formData.append("email", studentProfileformData.email);
      formData.append("phoneNumber", studentProfileformData.phoneNumber);
      formData.append("fatherEmail", studentProfileformData.fatherEmail);
      formData.append("studentId", studentProfileformData.studentId);
      formData.append("organizationId", studentProfileformData.organizationId);
      if (studentProfileformData.password) {
        formData.append("password", studentProfileformData.password);
        formData.append("newPassword", newPassword);
      }
      updateStudentImage(formData);
    } catch (error) {
      console.error("Error updating student profile:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <CommonSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* LinkedIn-style header with background and avatar */}
      <div className="relative">
        <div className="h-48 w-full relative  overflow-hidden sm:h-64 md:h-80 relative group">
          {isLoading ? (
            <SkeletonCard className="h-full w-full" />
          ) : (
            <>
              <img
                src={getCurrentBackgroundImage() || "/placeholder.svg"}
                className="h-full w-full object-cover transition-all duration-300"
              />
              {isUploading && uploadType === "background" && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center text-white">
                    <SkeletonCard className="h-8 w-8 rounded-full mx-auto mb-2" />
                    <p className="text-sm">Uploading background...</p>
                  </div>
                </div>
              )}
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

          {/* Background upload button */}
          <Dialog
            open={dialogOpen && uploadType === "background"}
            onOpenChange={(open) => {
              setDialogOpen(open);
              if (!open) resetPreviews();
            }}
          >
            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setUploadType("background");
                  setDialogOpen(true);
                }}
                variant="secondary"
                size="sm"
                className="absolute bottom-4 right-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                <Camera className="h-4 w-4 mr-2" />
                Change Background
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Upload Background Image</DialogTitle>
                <DialogDescription>
                  Choose a new background image. Recommended size: 1200x400
                  pixels.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="aspect-video overflow-hidden rounded-lg border">
                  <img
                    src={getCurrentBackgroundImage() || "/placeholder.svg"}
                    alt="Background preview"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="background-upload">Background Image</Label>
                  <Input
                    id="background-upload"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadImage(e, "background")}
                    disabled={isUploading}
                  />
                  <p className="text-xs text-muted-foreground">
                    Maximum file size: 5MB. Supported formats: JPG, PNG, WebP
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setDialogOpen(false);
                    resetPreviews();
                  }}
                  disabled={isUpdatingStudentImage}
                >
                  {isUpdatingStudentImage ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                      <span>Updating cover image...</span>
                    </div>
                  ) : (
                    <span>Cancel</span>
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-10 -mb-10 flex items-end gap-4 sm:left-12 sm:-mb-16">
            <div className="relative group">
              {/* Avatar */}
              {isLoading ? (
                <SkeletonCard className="h-32 w-32 rounded-full" />
              ) : (
                <>
                  <img
                    src={getCurrentAvatarImage() || "/placeholder.svg"}
                    alt="Avatar"
                    className="h-32 w-32 rounded-full border-2 border-white"
                  />
                  {isUploading && uploadType === "avatar" && (
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                      <SkeletonCard className="h-6 w-6 rounded-full" />
                    </div>
                  )}
                </>
              )}

              {/* Camera Icon on Hover */}
              <Dialog
                open={dialogOpen && uploadType === "avatar"}
                onOpenChange={(open) => {
                  setDialogOpen(open);
                  if (!open) resetPreviews();
                }}
              >
                <DialogTrigger asChild>
                  <Button
                    onClick={() => {
                      setUploadType("avatar");
                      setDialogOpen(true);
                    }}
                    variant="secondary"
                    size="icon"
                    className="absolute bottom-0 right-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Upload Profile Picture</DialogTitle>
                    <DialogDescription>
                      Choose a new profile picture. Recommended size: 400x400
                      pixels.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <Avatar className="h-32 w-32">
                        <AvatarImage
                          src={getCurrentAvatarImage() || "/placeholder.svg"}
                          alt="Preview"
                        />
                        <AvatarFallback className="text-2xl">
                          {`${studentProfileformData?.firstName?.charAt(
                            0,
                          )}${studentProfileformData?.lastName?.charAt(0)}`}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="grid w-full items-center gap-1.5">
                      <Label htmlFor="avatar-upload">Profile Picture</Label>
                      <Input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleUploadImage(e, "avatar")}
                        disabled={isUploading}
                      />
                      <p className="text-xs text-muted-foreground">
                        Maximum file size: 5MB. Supported formats: JPG, PNG,
                        WebP
                      </p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setDialogOpen(false);
                        resetPreviews();
                      }}
                      disabled={isUploading}
                    >
                      {isUpdatingStudentImage ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400 mr-2"></div>
                          <span>Updating avatar image...</span>
                        </div>
                      ) : (
                        <span>Cancel</span>
                      )}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {/* Student name next to avatar on larger screens */}
            <div className="hidden sm:block">
              {isLoading ? (
                <div className="space-y-2">
                  <SkeletonCard className="h-8 w-48" />
                  <SkeletonCard className="h-5 w-32" />
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-white sm:text-3xl drop-shadow-lg">
                    {`${studentProfileformData?.firstName} ${studentProfileformData?.lastName}`}
                  </h1>
                  <p className="text-gray-200 drop-shadow">
                    {`${studentProfileformData?.Class} | Roll No: ${studentProfileformData?.RollNo}`}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-16 px-4 pb-10 sm:mt-20 sm:px-6 md:px-8">
        {/* Student name for mobile view */}
        <div className="mb-8 sm:hidden">
          {isLoading ? (
            <div className="space-y-3">
              <SkeletonCard className="h-7 w-48" />
              <SkeletonCard className="h-5 w-32" />
              <div className="flex gap-2">
                <SkeletonCard className="h-6 w-16" />
                <SkeletonCard className="h-6 w-20" />
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold">
                {`${studentProfileformData?.firstName} ${studentProfileformData?.lastName}`}
              </h1>
              <p className="text-muted-foreground">
                {`${studentProfileformData?.Class} | Roll No: ${studentProfileformData?.RollNo}`}
              </p>
              <div className="mt-2 flex gap-2">
                <Badge variant="outline" className="bg-primary/10">
                  {studentProfileformData?.role}
                </Badge>
                {studentProfileformData?.Section && (
                  <Badge variant="outline" className="bg-green-500/10">
                    Section {studentProfileformData?.Section}
                  </Badge>
                )}
              </div>
            </>
          )}
        </div>

        <Tabs defaultValue="profile" className="mx-auto max-w-5xl">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">
              <User className="mr-2 h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="attendance">
              <CalendarIcon className="mr-2 h-4 w-4" />
              Attendance
            </TabsTrigger>
            <TabsTrigger value="Permissions">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Permissions
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile">
            {isLoading ? (
              <div className="space-y-6 p-6">
                <SkeletonCard className="h-32 w-full" />
                <SkeletonCard className="h-24 w-full" />
                <SkeletonCard className="h-16 w-full" />
              </div>
            ) : (
              <StudentInfo studentData={studentProfileformData} />
            )}
          </TabsContent>
          <TabsContent value="attendance">
            {isAttendenceLoading || isAttendenceFetching ? (
              <div className="space-y-6 p-6">
                <SkeletonCard className="h-64 w-full" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <SkeletonCard className="h-24 w-full" />
                  <SkeletonCard className="h-24 w-full" />
                  <SkeletonCard className="h-24 w-full" />
                </div>
              </div>
            ) : (
              <AttendanceCalendar
                attendanceData={AttendenceData?.data[0]}
                setSelectedMonth={setSelectedMonth}
                setSelectedYear={setSelectedYear}
                selectedMonth={selectedMonth}
                selectedYear={seletedYear}
              />
            )}
          </TabsContent>
          <TabsContent value="Permissions">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Role Permissions</CardTitle>
                <CardDescription>
                  Permissions assigned based on the teacher role
                </CardDescription>
              </CardHeader>
              <CardContent>
                {studentPermission?.role?.permission ? (
                  <div className="space-y-3">
                    {studentPermission?.role?.permission.map(
                      (permission: any) => (
                        <div
                          key={permission._id}
                          className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                        >
                          <div>
                            <p className="font-medium">
                              {permission?.description}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {permission?.name}
                            </p>
                          </div>
                          <Badge variant="secondary">Role</Badge>
                        </div>
                      ),
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                      >
                        <div className="space-y-2">
                          <SkeletonCard className="h-4 w-40" />
                          <SkeletonCard className="h-3 w-24" />
                        </div>
                        <SkeletonCard className="h-6 w-12" />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Custom Permissions</CardTitle>
                <CardDescription>
                  Additional permissions assigned to this teacher
                </CardDescription>
              </CardHeader>
              <CardContent>
                {studentPermission?.customPermissions?.length > 0 ? (
                  <div className="space-y-3">
                    {studentPermission?.customPermissions?.map(
                      (permission: any) => (
                        <div
                          key={permission._id}
                          className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                        >
                          <div>
                            <p className="font-medium">
                              {permission?.description}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {permission?.name}
                            </p>
                          </div>
                          <Badge>Custom</Badge>
                        </div>
                      ),
                    )}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    No custom permissions assigned.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="settings">
            {isAttendenceLoading || isAttendenceFetching ? (
              <div className="space-y-6 p-6">
                <SkeletonCard className="h-48 w-full" />
                <SkeletonCard className="h-32 w-full" />
              </div>
            ) : (
              <AttendanceReports
                studentProfileData={studentProfileformData}
                handlechangeprofile={handle_Update_Student_Profile}
                handleSubmit={handle_Submit_Student_Profile}
                setNewPassword={setNewPassword}
                newPassword={newPassword}
                isUpdating={isUpdatingStudentImage}
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
