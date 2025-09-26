"use client";
import type React from "react";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  get_All_teacher,
  getStudentPermissions,
  getAllStudents,
} from "@/components/ApiServices/AllApiServices";
import {
  User,
  Mail,
  Building2,
  Shield,
  Calendar,
  Edit,
  Camera,
  UserCog,
  Users,
  ShieldCheck,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { ApiServices } from "@/components/ApiServices/ApiServices";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import {
  teacher_custom_permission,
  give_Custom_Permission_To_Students,
} from "@/components/ApiServices/AllApiServices";
import {
  updateAdminProfile,
  grand_students_permissions,
} from "@/components/ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";
import CommonSpinner from "@/components/CommonSpinner/CommonSpinner";
import { Loader2 } from "lucide-react";
import { set } from "date-fns";

export default function AdminProfile() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [avatarUploadOpen, setAvatarUploadOpen] = useState(false);
  const [bgUploadOpen, setBgUploadOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("teacher");
  const [teacherPermission, setTeacherPermissio] = useState([]);
  const [studentPermission, setStudentPermissio] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const [studentdefaultpermissions, setStudentDefaultPermissions] = useState({
    action: "",
    permissionId: [],
    organizationId: "",
  });

  const { authAdmin, authloading, authAdminUser } = useAuthAdmin();

  const [addedPermissions, setAddedPermissions] = useState<string[]>([]);
  const [addstudentpermissions, setAddstudentpermissions] = useState([]);
  const [removedPermissions, setRemovedPermissions] = useState<string[]>([]);
  const [removedStudentsPermissions, setRemovedStudentPermissions] = useState<
    string[]
  >([]);

  const [customPermission, setCustomPermission] = useState([]);
  const [studentCustomPermissions, setStudentcustomPermission] = useState([]);
  const [newpassword, setNewPassword] = useState("");
  const [allStudentsData, setStudentsData] = useState([]);
  const [imageLoader, setImageLoader] = useState(false);

  const [studentsPermission, setStudentsPermission] = useState([]);

  // ======================update admin profile=====================
  const [updateformData, setUpdateformData] = useState({});

  const { toast } = useToast();
  // Admin data

  const [permissionData, setPermissionData] = useState({
    action: "",
    permissionId: [],
    organizationId: "",
  });

  const [teacherCustomPermission, setTeacherCustomPermision] = useState({
    action: "",
    userId: "",
    permissionIds: [],
  });

  const [studentCustomPermission, setStudentCustomPermision] = useState({
    action: "",
    userId: "",
    permissionIds: [],
    organizationId: authAdmin?._id,
  });

  const get_teachers_permissions = async (permissionId: any) => {
    const response = await axios.get(
      `${ApiServices?.get_Teacher_permissions}?organizationId=${permissionId}`,
      {
        withCredentials: true,
      },
    );
    if (response.status === 200) {
      setTeacherPermissio(response?.data?.data);
    }
  };

  const update_Permissions = async (formdata: any) => {
    try {
      const response = await axios.post(
        `${ApiServices?.update_teacher_permission}`,
        formdata,
        {
          withCredentials: true,
        },
      );
      if (response.status === 200) {
        return response;
      }
    } catch (error) {
      console.error("Error updating permissions:", error);
      throw error;
    }
  };

  const { data: AllStudents } = useQuery({
    queryKey: ["AllStudents"],
    queryFn: async () => await getAllStudents(authAdmin?._id),
    enabled: !!authAdmin?._id,
  });

  useEffect(() => {
    if (AllStudents?.data?.students.length > 0) {
      setStudentsData(AllStudents?.data?.students);
    }
  }, [authAdmin, AllStudents]);

  const { data: studentsPermissions } = useQuery({
    queryKey: ["studentsPermissions", authAdmin?._id],
    queryFn: async () => await getStudentPermissions(authAdmin?._id),
    enabled: !!authAdmin?._id,
  });

  useEffect(() => {
    if (studentsPermissions) {
      setStudentsPermission(studentsPermissions?.data);
    }
  }, [studentsPermissions]);

  const { mutate } = useMutation({
    mutationFn: update_Permissions,
    onSuccess: (data) => {
      toast({
        title: "Success",
        description: "Permissions updated successfully",
        duration: 3000,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update permissions",
        duration: 3000,
      });
    },
  });

  // =========================updateAdmin profile cover and avatar image ===========================

  const handleUpdateCoverImageAndAvatarImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    imageType: string,
  ) => {
    setUpdateformData((prev) => ({
      ...prev,
      [imageType]: e.target.files?.[0] || null,
    }));
  };

  const handleUpdateImages = async (
    e: React.ChangeEvent<HTMLInputElement>,
    imageType: string,
  ) => {
    e.preventDefault();
    setImageLoader(true);

    const formData = new FormData();

    if (imageType === "avatar" && updateformData.avatar) {
      formData.append("avatar", updateformData.avatar);
    }

    if (imageType === "coverImage" && updateformData.coverImage) {
      formData.append("coverImage", updateformData.coverImage);
    }

    const response = await updateAdminProfile(formData);

    if (Object.keys(response).length > 0) {
      toast({
        title: "Success",
        description: "Profile Updated Successfully",
        duration: 3000,
      });
      setImageLoader(false);
      await authAdminUser();
      setBgUploadOpen(false);
      setAvatarUploadOpen(false);
    }
  };

  useEffect(() => {
    const currentUserPermissionId = authAdmin?._id;
    if (currentUserPermissionId) {
      get_teachers_permissions(currentUserPermissionId);
    }
  }, [authAdmin]);

  useEffect(() => {
    setUpdateformData({
      name: authAdmin?.name || "",
      email: authAdmin?.email || "",
      organizationName: authAdmin?.organizationName || "",
      role: authAdmin?.role?.role || "",
      password: authAdmin?.password || "",
      avatar: authAdmin?.avatarImge || null,
      coverImage: authAdmin?.backgroundImage || null,
    });
  }, [authAdmin, imageLoader]);

  const handleUpdateSettingDetails = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = e.target;
    setUpdateformData((prev) => ({ ...prev, [name]: value }));
  };

  const handle_Submit_Update_Admin_Profile = async () => {
    setImageLoader(true);
    const formData = new FormData();
    formData.append("name", updateformData.name);
    formData.append("email", updateformData.email);
    formData.append("organizationName", updateformData.organizationName);

    if (updateformData.password) {
      formData.append("password", updateformData.password);
      formData.append("newPassword", newpassword);
    }

    const response = await updateAdminProfile(formData);
    if (Object.keys(response).length > 0) {
      toast({
        title: "Success",
        description: "Admin Profile Updated Successfully",
        duration: 3000,
      });
      await authAdminUser();
      setImageLoader(false);
    }
  };

  const { data: allteachersdata } = useQuery({
    queryKey: ["allteachersdata", authAdmin?._id],
    queryFn: async () => await get_All_teacher(authAdmin?._id),
    enabled: !!authAdmin?._id,
  });

  useEffect(() => {
    if (allteachersdata?.data?.length) {
      setCustomPermission(allteachersdata?.data);
    }
  }, [authAdmin, allteachersdata]);

  useEffect(() => {
    if (AllStudents?.data?.students.length > 0) {
      setStudentcustomPermission(AllStudents?.data?.students);
    }
  }, [authAdmin, AllStudents]);

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };
  // Handle avatar upload

  const handle_teacher_grand_permission = (
    action: string,
    permissionId: string,
    organizationId: string,
  ) => {
    if (action === "add") {
      setAddedPermissions((prev) => {
        const updated = prev.includes(permissionId)
          ? prev
          : [...prev, permissionId];
        setRemovedPermissions((prevRemove) =>
          prevRemove.filter((id) => id !== permissionId),
        );

        // Update global permissionData
        setPermissionData({
          action: "add",
          permissionId: updated,
          organizationId,
        });
        return updated;
      });
    }

    if (action === "remove") {
      setRemovedPermissions((prev) => {
        const updated = prev.includes(permissionId)
          ? prev
          : [...prev, permissionId];

        setAddedPermissions((prevAdd) =>
          prevAdd.filter((id) => id !== permissionId),
        );

        setPermissionData({
          action: "remove",
          permissionId: updated,
          organizationId,
        });

        return updated;
      });
    }
  };

  const handle_Students_Grand_Permissions = (
    action: string,
    permissionId: string,
    organizationId: string,
  ) => {
    if (action === "add") {
      setAddstudentpermissions((prev) => {
        const updated = prev.includes(permissionId)
          ? prev
          : [...prev, permissionId];
        setRemovedStudentPermissions((prevRemove) =>
          prevRemove.filter((id) => id !== permissionId),
        );

        // Update global permissionData
        setStudentDefaultPermissions({
          action: "add",
          permissionId: updated,
          organizationId,
        });
        return updated;
      });
    }

    if (action === "remove") {
      setRemovedStudentPermissions((prev) => {
        const updated = prev.includes(permissionId)
          ? prev
          : [...prev, permissionId];

        setAddstudentpermissions((prevAdd) =>
          prevAdd.filter((id) => id !== permissionId),
        );

        setStudentDefaultPermissions({
          action: "remove",
          permissionId: updated,
          organizationId,
        });

        return updated;
      });
    }
  };

  const { mutate: mutate_teacher_custom_permission } = useMutation({
    mutationFn: async (formData) => await teacher_custom_permission(formData),
    onSuccess: (data) => {
      setTeacherCustomPermision({});
      toast({
        title: "Success",
        description: data?.massage || "Permissions updated successfully",
        duration: 3000,
      });
    },

    onError: (error) => {
      toast({
        title: "Error",
        description: error?.response?.data?.message || "Something went wrong",
        variant: "destructive",
        duration: 3000,
      });
    },
  });

  useEffect(() => {
    if (teacherCustomPermission?.permissionIds?.length > 0) {
      mutate_teacher_custom_permission(teacherCustomPermission);
    }
  }, [teacherCustomPermission]);

  const handle_teacher_custom_permission = (
    action: "add" | "remove",
    userId: string,
    permissionId: string,
  ) => {
    setTeacherCustomPermision((prev: any) => {
      const currentIds = prev?.permissionIds || [];

      let updatedPermissionIds;

      if (action === "add") {
        updatedPermissionIds = currentIds.includes(permissionId)
          ? currentIds
          : [...currentIds, permissionId];
      } else {
        updatedPermissionIds = [...currentIds, permissionId];
      }

      const updated = {
        action,
        userId,
        permissionIds: updatedPermissionIds,
      };

      return updated;
    });
  };

  const handle_Student_custom_Permission = (
    action: "add" | "remove",
    userId: string,
    permissionId: string,
  ) => {
    setStudentCustomPermision((prev: any) => {
      const currentIds = prev?.permissionIds || [];

      let updatedPermissionIds;

      if (action === "add") {
        updatedPermissionIds = currentIds.includes(permissionId)
          ? currentIds
          : [...currentIds, permissionId];
      } else {
        updatedPermissionIds = [...currentIds, permissionId];
      }

      const updated = {
        action,
        userId,
        permissionIds: updatedPermissionIds,
        organizationId: authAdmin?._id,
      };
      return updated;
    });
  };

  const { mutate: mutate_student_custom_permission } = useMutation({
    mutationFn: async (formData) =>
      await give_Custom_Permission_To_Students(formData),
    onSuccess: (data) => {
      setStudentCustomPermision({});
      toast({
        title: "Success",
        description: data?.massage || "Permissions updated successfully",
        duration: 3000,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error?.response?.data?.message || "Something went wrong",
        variant: "destructive",
        duration: 3000,
      });
    },
  });

  useEffect(() => {
    if (studentCustomPermission?.permissionIds?.length > 0) {
      mutate_student_custom_permission(studentCustomPermission);
    }
  }, [studentCustomPermission]);

  const { mutate: students_default_permissions } = useMutation({
    mutationFn: (formData) => grand_students_permissions(formData),
    onSuccess: (data) => {
      toast({
        title: "Success",
        description: "Default Permissions updated successfully",
        duration: 3000,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update default permissions",
        variant: "destructive",
        duration: 3000,
      });
    },
  });

  const handleSubmitStudentDefaultPermissions = () => {
    toast({
      title: "Saving permissions",
      description: "Your permission changes are being saved...",
      duration: 2000,
    });
    students_default_permissions(studentdefaultpermissions);
  };

  const handleSubmitpermissions = () => {
    if (permissionData.permissionId.length > 0 || permissionData.action) {
      mutate(permissionData);
      toast({
        title: "Saving permissions",
        description: "Your permission changes are being saved...",
        duration: 2000,
      });
    } else {
      toast({
        title: "No changes",
        description: "No permission changes to save",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  // Ensure hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (authloading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <CommonSpinner />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="overflow-hidden">
        {/* Background Banner */}
        <div
          className="h-48 md:h-64 w-full bg-cover bg-center relative"
          style={{
            backgroundImage: `url(${authAdmin?.backgroundImage})`,
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

          {/* Background Edit Button */}

          <Dialog open={bgUploadOpen} onOpenChange={setBgUploadOpen}>
            <DialogTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                className="absolute bottom-4 right-4 rounded-full opacity-80 hover:opacity-100"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Update Background Image</DialogTitle>
                <DialogDescription>
                  Upload a new background image for your profile.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={(e) => handleUpdateImages(e, "coverImage")}>
                <div className="grid gap-4 py-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bg-image">Background Image</Label>
                    <Input
                      id="bg-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleUpdateCoverImageAndAvatarImage(e, "coverImage")
                      }
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">
                    {imageLoader ? (
                      <div className="flex items-center">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                        ...update cover Image
                      </div>
                    ) : (
                      "Upload Image"
                    )}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Profile Section */}
        <div className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="absolute -top-16 left-6 border-4 border-background rounded-full overflow-hidden shadow-lg group">
            <img
              src={authAdmin?.avatarImge || "/placeholder.svg"}
              alt="Profile"
              className="w-32 h-32 object-cover"
            />

            {/* Avatar Edit Button */}
            <Dialog open={avatarUploadOpen} onOpenChange={setAvatarUploadOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute bottom-0 right-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Update Profile Picture</DialogTitle>
                  <DialogDescription>
                    Upload a new profile picture.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={(e) => handleUpdateImages(e, "avatar")}>
                  <div className="grid gap-4 py-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="avatar-image">Profile Picture</Label>
                      <Input
                        id="avatar-image"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleUpdateCoverImageAndAvatarImage(e, "avatar")
                        }
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">
                      {imageLoader ? (
                        <div className="flex items-center">
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                          ...update avatar Image
                        </div>
                      ) : (
                        "Upload Image"
                      )}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex justify-end mt-4 space-x-2">
            {/* <Button
              variant="outline" 
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit className="h-4 w-4 mr-2" />
              {isEditing ? "Cancel Edit" : "Edit Profile"}
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button> */}
          </div>

          {/* Profile Info */}
          <div className="mt-16">
            <h1 className="text-2xl font-bold">{authAdmin?.name}</h1>
            <p className="text-muted-foreground">
              {authAdmin?.organizationName}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-3 py-1">
                <Shield className="h-3.5 w-3.5 mr-1" />
                {authAdmin?.role?.role}
              </Badge>
              <Badge variant="outline" className="px-3 py-1">
                <Calendar className="h-3.5 w-3.5 mr-1" />
                Joined {formatDate(authAdmin?.createdAt)}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">
                    Contact Information
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <User className="h-5 w-5 mr-3 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Full Name
                        </p>
                        <p>{authAdmin?.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 mr-3 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p>{authAdmin?.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Building2 className="h-5 w-5 mr-3 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Organization
                        </p>
                        <p>{authAdmin?.organizationName}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold mb-4">
                    Account Information
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 mr-3 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Role</p>
                        <p>{authAdmin?.role?.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 mr-3 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Member Since
                        </p>
                        {/* <p>{formatDate(authAdmin?.createdAt)}</p> */}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs
              defaultValue="overview"
              className="mt-8"
              value={activeTab}
              onValueChange={setActiveTab}
            >
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="permissions">Permissions</TabsTrigger>
                <TabsTrigger value="customPermissions">
                  Teacher Custom Permissions
                </TabsTrigger>
                <TabsTrigger value="studentCustomPermissions">
                  Students Custom Permisson
                </TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">
                      Admin Overview
                    </h3>
                    <p className="text-muted-foreground">
                      As an administrator at {authAdmin?.organizationName}, you
                      have access to manage users, content, and system settings.
                      Use the navigation menu to access different administrative
                      functions.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <Card>
                        <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                          <UserCog className="h-8 w-8 mb-2 text-primary" />
                          <h4 className="font-medium">Teachers</h4>
                          <p className="text-2xl font-bold">
                            {allteachersdata?.data?.length
                              ? allteachersdata?.data?.length
                              : 0}
                          </p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                          <ShieldCheck className="h-8 w-8 mb-2 text-primary" />
                          <h4 className="font-medium">Students</h4>
                          <p className="text-2xl font-bold">
                            {AllStudents?.data?.students.length
                              ? AllStudents?.data?.students.length
                              : 0}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Permissions Tab */}
              <TabsContent value="permissions" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">
                        Role Permissions
                      </h3>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor="edit-permissions" className="text-sm">
                            Edit Mode
                          </Label>
                          <Switch
                            id="edit-permissions"
                            checked={isEditing}
                            onCheckedChange={(checked) => setIsEditing(checked)}
                          />
                        </div>
                        <Select
                          value={selectedRole}
                          onValueChange={(value) => setSelectedRole(value)}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="teacher">Teacher</SelectItem>
                            <SelectItem value="student">Student</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {selectedRole === "teacher" && (
                        <div className="rounded-md border">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead className="w-[300px]">
                                  Permission
                                </TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right w-[100px]">
                                  Status
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {authAdmin?.role?.permission.map(
                                (permission: any) => (
                                  <TableRow key={permission.id}>
                                    <TableCell className="font-medium">
                                      {permission?.name}
                                    </TableCell>
                                    <TableCell>
                                      {permission.description}
                                    </TableCell>

                                    <TableCell className="text-right">
                                      <Switch
                                        checked={teacherPermission?.permission?.some(
                                          (p: any) => p._id === permission._id,
                                        )}
                                        disabled={!isEditing}
                                        onCheckedChange={(checked) => {
                                          // Make sure the toggle actually works by properly handling the state

                                          handle_teacher_grand_permission(
                                            checked ? "add" : "remove",
                                            permission?._id,
                                            authAdmin?._id,
                                          );

                                          // Update local state immediately for UI feedback
                                          if (checked) {
                                            setTeacherPermissio(
                                              (prev: any) => ({
                                                ...prev,
                                                permission: [
                                                  ...(prev?.permission || []),
                                                  { _id: permission._id },
                                                ],
                                              }),
                                            );
                                          } else {
                                            setTeacherPermissio(
                                              (prev: any) => ({
                                                ...prev,
                                                permission: (
                                                  prev?.permission || []
                                                ).filter(
                                                  (p: any) =>
                                                    p._id !== permission._id,
                                                ),
                                              }),
                                            );
                                          }
                                        }}
                                      />
                                    </TableCell>
                                  </TableRow>
                                ),
                              )}
                            </TableBody>
                          </Table>
                        </div>
                      )}

                      {selectedRole === "student" && (
                        <div className="rounded-md border">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead className="w-[300px]">
                                  Permission
                                </TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right w-[100px]">
                                  Status
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {authAdmin?.role?.permission.map(
                                (permission: any) => (
                                  <TableRow key={permission.id}>
                                    <TableCell className="font-medium">
                                      {permission?.name}
                                    </TableCell>
                                    <TableCell>
                                      {permission.description}
                                    </TableCell>
                                    <TableCell className="text-right">
                                      <Switch
                                        checked={studentsPermission?.permission.includes(
                                          permission._id,
                                        )}
                                        disabled={!isEditing}
                                        onCheckedChange={(checked) => {
                                          // Make sure the toggle actually works by properly handling the state

                                          handle_Students_Grand_Permissions(
                                            checked ? "add" : "remove",
                                            permission?._id,
                                            authAdmin?._id,
                                          );

                                          // Update local state immediately for UI feedback
                                          if (checked) {
                                            setStudentsPermission(
                                              (prev: any) => ({
                                                ...prev,
                                                permission: [
                                                  ...(prev?.permission || []),
                                                  permission._id,
                                                ],
                                              }),
                                            );
                                          } else {
                                            setStudentsPermission(
                                              (prev: any) => ({
                                                ...prev,
                                                permission: (
                                                  prev?.permission || []
                                                ).filter(
                                                  (id: any) =>
                                                    id !== permission._id &&
                                                    id._id !== permission._id,
                                                ),
                                              }),
                                            );
                                          }
                                        }}
                                      />
                                    </TableCell>
                                  </TableRow>
                                ),
                              )}
                            </TableBody>
                          </Table>
                        </div>
                      )}

                      <div className="flex justify-end mt-4">
                        <Button
                          onClick={
                            selectedRole === "teacher"
                              ? handleSubmitpermissions
                              : handleSubmitStudentDefaultPermissions
                          }
                          className="bg-primary hover:bg-primary/90"
                        >
                          Save Permission Changes
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Custom Permissions Tab */}
              <TabsContent value="customPermissions" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">
                        Custom User Permissions
                      </h3>
                      <Button variant="outline" size="sm">
                        <UserCog className="h-4 w-4 mr-2" />
                        Add Custom Permission
                      </Button>
                    </div>

                    <div className="space-y-6">
                      {customPermission?.map((user) => (
                        <Card key={user?._id} className="overflow-hidden">
                          <div className="p-4 bg-muted/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback>
                                  {user?.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-medium">{user?.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {user?.role?.role}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant={
                                user.role === "Teacher"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {user?.role?.role}
                            </Badge>
                          </div>
                          <div className="p-4">
                            <h5 className="text-sm font-medium mb-3">
                              Assigned Permissions
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {authAdmin?.role?.permission.map((permission) => (
                                <div
                                  key={`${user._id}-${permission._id}`}
                                  className="flex items-center justify-between p-2 rounded-md border"
                                >
                                  <div>
                                    <p className="text-sm font-medium">
                                      {permission?.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {permission.description}
                                    </p>
                                  </div>

                                  <Switch
                                    checked={user?.customPermissions?.includes(
                                      permission._id,
                                    )}
                                    onCheckedChange={(checked) => {
                                      // Call the handler function
                                      handle_teacher_custom_permission(
                                        checked ? "add" : "remove",
                                        user?._id,
                                        permission._id,
                                      );

                                      // Update the UI state immediately for better user feedback
                                      setCustomPermission((prev: any) => {
                                        const updated = [...prev];
                                        const userIndex = updated.findIndex(
                                          (u) => u._id === user?._id,
                                        );

                                        if (userIndex !== -1) {
                                          // User exists in the array
                                          if (
                                            !updated[userIndex]
                                              .customPermissions
                                          ) {
                                            updated[
                                              userIndex
                                            ].customPermissions = [];
                                          }

                                          if (checked) {
                                            // Add permission if it doesn't exist
                                            if (
                                              !updated[
                                                userIndex
                                              ].customPermissions.includes(
                                                permission._id,
                                              )
                                            ) {
                                              updated[
                                                userIndex
                                              ].customPermissions = [
                                                ...updated[userIndex]
                                                  .customPermissions,
                                                permission._id,
                                              ];
                                            }
                                          } else {
                                            // Remove permission
                                            updated[
                                              userIndex
                                            ].customPermissions = updated[
                                              userIndex
                                            ].customPermissions.filter(
                                              (id: string) =>
                                                id !== permission._id,
                                            );
                                          }
                                        }
                                        return updated;
                                      });
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Activity Tab */}
              <TabsContent value="studentCustomPermissions" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">
                        Custom User Permissions
                      </h3>
                      <Button variant="outline" size="sm">
                        <UserCog className="h-4 w-4 mr-2" />
                        Add Custom Permission
                      </Button>
                    </div>

                    <div className="space-y-6">
                      {studentCustomPermissions?.map((user) => (
                        <Card key={user?._id} className="overflow-hidden">
                          <div className="p-4 bg-muted/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback>
                                  {user?.avatarImge ||
                                    user?.firstName?.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-medium">{`${user?.firstName}`}</h4>
                                <div className="flex gap-2">
                                  <p className="text-sm text-muted-foreground">
                                    {user?.role?.role}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {user?.Class}
                                  </p>

                                  <p className="text-sm text-muted-foreground">
                                    {user?.RollNo}
                                  </p>
                                </div>
                              </div>
                            </div>
                            <Badge
                              variant={
                                user.role === "Teacher"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {user?.role?.role}
                            </Badge>
                          </div>
                          <div className="p-4">
                            <h5 className="text-sm font-medium mb-3">
                              Assigned Permissions
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {authAdmin?.role?.permission.map((permission) => (
                                <div
                                  key={`${user._id}-${permission._id}`}
                                  className="flex items-center justify-between p-2 rounded-md border"
                                >
                                  <div>
                                    <p className="text-sm font-medium">
                                      {permission?.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {permission.description}
                                    </p>
                                  </div>

                                  <Switch
                                    checked={user?.customPermissions?.includes(
                                      permission._id,
                                    )}
                                    onCheckedChange={(checked) => {
                                      // Call the handler function
                                      handle_Student_custom_Permission(
                                        checked ? "add" : "remove",
                                        user?._id,
                                        permission._id,
                                      );

                                      // Update the UI state immediately for better user feedback
                                      setStudentcustomPermission(
                                        (prev: any) => {
                                          const updated = [...prev];
                                          const userIndex = updated.findIndex(
                                            (u) => u._id === user?._id,
                                          );

                                          if (userIndex !== -1) {
                                            // User exists in the array
                                            if (
                                              !updated[userIndex]
                                                .customPermissions
                                            ) {
                                              updated[
                                                userIndex
                                              ].customPermissions = [];
                                            }

                                            if (checked) {
                                              // Add permission if it doesn't exist
                                              if (
                                                !updated[
                                                  userIndex
                                                ].customPermissions.includes(
                                                  permission._id,
                                                )
                                              ) {
                                                updated[
                                                  userIndex
                                                ].customPermissions = [
                                                  ...updated[userIndex]
                                                    .customPermissions,
                                                  permission._id,
                                                ];
                                              }
                                            } else {
                                              // Remove permission
                                              updated[
                                                userIndex
                                              ].customPermissions = updated[
                                                userIndex
                                              ].customPermissions.filter(
                                                (id: string) =>
                                                  id !== permission._id,
                                              );
                                            }
                                          }
                                          return updated;
                                        },
                                      );
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="mt-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold mb-4">
                        Profile Settings
                      </h3>
                      <div className="flex items-center space-x-2">
                        <Label htmlFor="edit-mode" className="text-sm">
                          Edit Mode
                        </Label>
                        <Switch
                          id="edit-mode"
                          checked={isEditing}
                          onCheckedChange={(checked) => setIsEditing(checked)}
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            name="name"
                            onChange={handleUpdateSettingDetails}
                            defaultValue={updateformData?.name}
                            disabled={!isEditing}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            defaultValue={updateformData?.email}
                            type="email"
                            name="email"
                            onChange={handleUpdateSettingDetails}
                            disabled={!isEditing}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="organization">Organization</Label>
                          <Input
                            id="organization"
                            name="organizationName"
                            onChange={handleUpdateSettingDetails}
                            defaultValue={updateformData?.organizationName}
                            disabled={!isEditing}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="role">Role</Label>
                          <Input
                            id="role"
                            name="role"
                            defaultValue={updateformData?.role}
                            disabled
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <h4 className="font-medium mb-2">Password</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="current-password">
                              Current Password
                            </Label>
                            <Input
                              id="current-password"
                              type="password"
                              name="password"
                              onChange={handleUpdateSettingDetails}
                              defaultValue={updateformData?.password}
                              disabled={!isEditing}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="new-password">New Password</Label>
                            <Input
                              id="new-password"
                              name="newpassword"
                              onChange={(e) => setNewPassword(e.target.value)}
                              defaultValue={newpassword}
                              type="password"
                              disabled={!isEditing}
                            />
                          </div>
                        </div>
                      </div>

                      <div
                        onClick={handle_Submit_Update_Admin_Profile}
                        className="flex justify-end"
                      >
                        <Button disabled={!isEditing}>
                          {imageLoader ? (
                            <div className="flex items-center">
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              ...update profile
                            </div>
                          ) : (
                            "Save Changes"
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </Card>
    </div>
  );
}
