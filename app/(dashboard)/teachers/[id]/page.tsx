"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { EditTeacherModal } from "@/components/teacherComponents/edit-teacher-modal";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import { Calendar, Edit, Mail, MapPin, Phone, Camera } from "lucide-react";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import { SkeletonCard } from "@/components/ImageSkeletten/ImageSkeletten";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { Switch } from "@/components/ui/switch";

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
  update_Teacher_profile,
  get_Single_Teacher_data,
} from "@/components/ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";

export default function TeacherProfile({ params }: { params: { id: string } }) {
  const [teacher, setTeacher] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  const [newPassword, setNewPassword] = useState("");

  const { toast } = useToast();

  const [TeacherUserData, setTeacherUserData] = useState<any>(null);

  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();

  const [backgroundImagePreview, setBackgroundImagePreview] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadType, setUploadType] = useState<"avatar" | "background" | null>(
    null,
  );

  const [teacherFormData, setTeacherFormData] = useState({});

  const [avatarImagePreview, setAvatarImagePreview] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);

  const isAdminOrNot = Object.keys(authAdmin || {}).length > 0;

  const resetPreviews = () => {
    setBackgroundImagePreview("");
    setAvatarImagePreview("");
    setUploadProgress(0);
    setUploadType(null);
  };

  const {
    data: Single_Teacher_data,
    isError,
    error: singleTeacherError,
    refetch,
  } = useQuery({
    queryKey: [
      "Single_Teacher_data",
      params.id,
      isAdminOrNot ? authAdmin?._id : authTeacher?.organizationId?._id,
    ],
    queryFn: async () => {
      const orgId = isAdminOrNot
        ? authAdmin?._id
        : authTeacher?.organizationId?._id;
      return await get_Single_Teacher_data(orgId, params.id);
    },
    enabled:
      !!params.id && !!(authAdmin?._id || authTeacher?.organizationId?._id),
  });

  useEffect(() => {
    if (isError) {
      toast({
        title: "Error",
        description: singleTeacherError?.response?.data?.message,
        variant: "destructive",
      });
    }
  }, [Single_Teacher_data, authAdmin, authTeacher, isError]);

  const { mutate: updateTeacherImage, isPending: isUpdating } = useMutation({
    mutationFn: async (formData: FormData) =>
      await update_Teacher_profile(formData),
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

  useEffect(() => {
    if (Single_Teacher_data) {
      setTeacherUserData(Single_Teacher_data?.data);
    }
  }, [Single_Teacher_data]);

  useEffect(() => {
    if (TeacherUserData) {
      setTeacherFormData({
        name: TeacherUserData?.name || "",
        email: TeacherUserData?.email || "",
        role: TeacherUserData?.role?.role || "",
        password: TeacherUserData?.password || "",
        phoneNumber: TeacherUserData?.phoneNumber || "",
        address: TeacherUserData?.address || "",
        avatarImge: TeacherUserData?.avatarImge || null,
        backgroundImage: TeacherUserData?.backgroundImage || null,
        teacherId: TeacherUserData?._id,
        organizationId: TeacherUserData?.organizationId,
      });
    }
  }, [TeacherUserData]);

  const handlechangeprofile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTeacherFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitTeacherFormData = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", teacherFormData.name);
    formData.append("email", teacherFormData.email);
    formData.append("phoneNumber", teacherFormData.phoneNumber);
    formData.append("address", teacherFormData.address);
    formData.append("teacherId", teacherFormData.teacherId);
    formData.append("organizationId", teacherFormData.organizationId);
    if (teacherFormData.password) {
      formData.append("password", teacherFormData.password);
      formData.append("newPassword", newPassword);
    }
    updateTeacherImage(formData);
  };

  const getCurrentBackgroundImage = () => {
    if (backgroundImagePreview && uploadType === "background") {
      return backgroundImagePreview;
    }
    return (
      TeacherUserData?.backgroundImage ||
      "/placeholder.svg?height=300&width=800"
    );
  };

  const getCurrentAvatarImage = () => {
    if (avatarImagePreview && uploadType === "avatar") {
      return avatarImagePreview;
    }
    return (
      TeacherUserData?.avatarImge || "/placeholder.svg?height=128&width=128"
    );
  };

  const handleUploadImage = (
    e: React.ChangeEvent<HTMLInputElement>,
    imageType: "avatar" | "background",
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select an image smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(10);
    setUploadType(imageType);

    const previewUrl = URL.createObjectURL(file);
    if (imageType === "avatar") {
      setAvatarImagePreview(previewUrl);
    } else {
      setBackgroundImagePreview(previewUrl);
    }

    setUploadProgress(30);

    const formData = new FormData();

    if (imageType === "avatar") {
      formData.append("avatar", file);
    } else {
      formData.append("coverImage", file);
    }

    formData.append("teacherId", teacherFormData?.teacherId || "");
    formData.append("organizationId", teacherFormData?.organizationId || "");
    setUploadProgress(60);
    updateTeacherImage(formData);
    setUploadProgress(100);
  };

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, [params.id]);

  if (loading || !TeacherUserData) {
    return (
      <div className="min-h-screen bg-background">
        {/* Cover Image Skeleton */}
        <div className="h-64 w-full relative">
          <SkeletonCard className="h-full w-full" />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="container mx-auto px-4 h-full relative">
            <div className="absolute bottom-0 left-4 transform translate-y-1/2">
              <SkeletonCard className="h-24 w-24 md:h-32 md:w-32 rounded-full" />
            </div>
            <div className="absolute top-4 left-4">
              <SkeletonCard className="h-10 w-20" />
            </div>
            <div className="absolute top-4 right-4">
              <SkeletonCard className="h-10 w-28" />
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 pt-16 md:pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column Skeleton */}
            <div className="space-y-6 md:col-span-1">
              <Card className="border-none shadow-md">
                <CardHeader>
                  <SkeletonCard className="h-8 w-48" />
                  <div className="flex flex-wrap gap-2 mt-2">
                    <SkeletonCard className="h-6 w-16" />
                    <SkeletonCard className="h-6 w-20" />
                  </div>
                  <SkeletonCard className="h-4 w-32 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center">
                    <SkeletonCard className="h-4 w-4 mr-3" />
                    <SkeletonCard className="h-4 w-40" />
                  </div>
                  <div className="flex items-center">
                    <SkeletonCard className="h-4 w-4 mr-3" />
                    <SkeletonCard className="h-4 w-32" />
                  </div>
                  <div className="flex items-center">
                    <SkeletonCard className="h-4 w-4 mr-3" />
                    <SkeletonCard className="h-4 w-28" />
                  </div>
                  <div className="flex items-center">
                    <SkeletonCard className="h-4 w-4 mr-3" />
                    <SkeletonCard className="h-4 w-36" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-md">
                <CardHeader>
                  <SkeletonCard className="h-6 w-24" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4">
                    <SkeletonCard className="h-10 w-10 rounded-full" />
                    <div className="space-y-2">
                      <SkeletonCard className="h-4 w-32" />
                      <SkeletonCard className="h-3 w-40" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column Skeleton */}
            <div className="md:col-span-2">
              <div className="space-y-6">
                <SkeletonCard className="h-10 w-full" />

                <Card className="border-none shadow-md">
                  <CardHeader>
                    <SkeletonCard className="h-6 w-32" />
                    <SkeletonCard className="h-4 w-48" />
                  </CardHeader>
                  <CardContent>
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
                  </CardContent>
                </Card>

                <Card className="border-none shadow-md">
                  <CardHeader>
                    <SkeletonCard className="h-6 w-36" />
                    <SkeletonCard className="h-4 w-52" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[1, 2].map((i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                        >
                          <div className="space-y-2">
                            <SkeletonCard className="h-4 w-36" />
                            <SkeletonCard className="h-3 w-20" />
                          </div>
                          <SkeletonCard className="h-6 w-16" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Cover Image */}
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

                {isUploading && uploadType === "background" && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-2" />
                  </div>
                )}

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
                  disabled={isUploading}
                >
                  Cancel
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
                          {`${teacherFormData?.name}`}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    {isUploading && uploadType === "avatar" && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Uploading...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <Progress value={uploadProgress} className="h-2" />
                      </div>
                    )}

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
                      Cancel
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
                    {`${""} ${""}`}
                  </h1>
                  <p className="text-gray-200 drop-shadow">
                    {`${teacherFormData?.name} - ${teacherFormData?.role}`}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Profile Info */}
          <div className="space-y-6 md:col-span-1">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl">
                  {teacherFormData?.name || (
                    <SkeletonCard className="h-7 w-48" />
                  )}
                </CardTitle>
                <div className="flex flex-wrap gap-2 mt-2">
                  {teacherFormData?.role ? (
                    <>
                      <Badge variant="outline" className="font-medium">
                        {teacherFormData?.role}
                      </Badge>
                      <Badge variant="secondary">
                        {teacherFormData?.department}
                      </Badge>
                    </>
                  ) : (
                    <>
                      <SkeletonCard className="h-6 w-16" />
                      <SkeletonCard className="h-6 w-20" />
                    </>
                  )}
                </div>
                <CardDescription className="mt-2">
                  at {authAdmin?.organizationName}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {teacherFormData ? (
                  <>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-3 text-muted-foreground" />
                      <span>{teacherFormData?.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-3 text-muted-foreground" />
                      <span>{teacherFormData?.phoneNumber}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-3 text-muted-foreground" />
                      <span>{teacherFormData?.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-3 text-muted-foreground" />
                      <span>
                        Joined{" "}
                        {new Date(
                          TeacherUserData?.createdAt,
                        ).toLocaleDateString()}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-center">
                        <SkeletonCard className="h-4 w-4 mr-3" />
                        <SkeletonCard className="h-4 w-32" />
                      </div>
                    ))}
                  </>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Organization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarFallback>
                      {authAdmin?.name?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{authAdmin?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {authAdmin?.role?.role}: {authAdmin?.organizationName}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Tabs */}
          <div className="md:col-span-2">
            <Tabs defaultValue="permissions" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="permissions">Permissions</TabsTrigger>
                <TabsTrigger value="classess">Assign Classess</TabsTrigger>
                <TabsTrigger value="setting">Setting</TabsTrigger>
              </TabsList>

              <TabsContent value="permissions" className="space-y-6 mt-6">
                <Card className="border-none shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">Role Permissions</CardTitle>
                    <CardDescription>
                      Permissions assigned based on the teacher role
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {TeacherUserData?.role?.permission ? (
                      <div className="space-y-3">
                        {TeacherUserData?.role?.permission.map(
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
                    <CardTitle className="text-lg">
                      Custom Permissions
                    </CardTitle>
                    <CardDescription>
                      Additional permissions assigned to this teacher
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {TeacherUserData?.customPermissions.length > 0 ? (
                      <div className="space-y-3">
                        {TeacherUserData?.customPermissions.map(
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

              <TabsContent value="classess" className="space-y-6 mt-6">
                <Card className="border-none shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">Assign Classes</CardTitle>
                    <CardDescription>
                      Assign classes to this teacher
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {TeacherUserData?.assignedClasses.length > 0 ? (
                      <div className="space-y-3">
                        {TeacherUserData?.assignedClasses?.map(
                          (permission: any) => (
                            <div
                              key={permission._id}
                              className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                            >
                              <div>
                                <p className="font-medium">
                                  {permission?.className}
                                </p>
                                {TeacherUserData?.sectionName?.map(
                                  (section: any) => (
                                    <p className="text-xs text-muted-foreground">
                                      {section?.name}
                                    </p>
                                  ),
                                )}
                              </div>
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
              </TabsContent>

              <TabsContent value="setting" className="space-y-6 mt-6">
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
                    <form onSubmit={handleSubmitTeacherFormData}>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">First Name</Label>
                            <Input
                              id="name"
                              name="name"
                              onChange={handlechangeprofile}
                              defaultValue={teacherFormData?.name}
                              disabled={!isEditing}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              defaultValue={teacherFormData?.email}
                              type="email"
                              onChange={handlechangeprofile}
                              name="email"
                              disabled={!isEditing}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phoneNumber">Phone Number</Label>
                            <Input
                              id="phoneNumber"
                              defaultValue={teacherFormData?.phoneNumber}
                              onChange={handlechangeprofile}
                              type="phoneNumber"
                              name="phoneNumber"
                              disabled={!isEditing}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="address">address</Label>
                            <Input
                              id="address"
                              name="address"
                              onChange={handlechangeprofile}
                              defaultValue={teacherFormData?.address}
                              disabled={!isEditing}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="role">Role</Label>
                            <Input
                              id="role"
                              name="role"
                              defaultValue={teacherFormData?.role}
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
                                onChange={handlechangeprofile}
                                defaultValue={teacherFormData?.password}
                                disabled={!isEditing}
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="new-password">New Password</Label>
                              <Input
                                id="new-password"
                                name="newpassword"
                                onChange={(e) => setNewPassword(e.target.value)}
                                defaultValue={newPassword}
                                type="password"
                                disabled={!isEditing}
                              />
                            </div>
                          </div>
                        </div>

                        <div
                          // onClick={handle_Submit_Update_Admin_Profile}
                          className="flex justify-end"
                        >
                          {/* <Button disabled={!isEditing}>Save Changes</Button> */}
                          <Button disabled={!isEditing} type="submit">
                            {isUpdating ? (
                              <SkeletonCard className="animate-spin mr-2" />
                            ) : (
                              "Save Changes"
                            )}
                          </Button>
                        </div>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {isEditModalOpen && (
        <EditTeacherModal
          teacher={teacher}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
        />
      )}
    </div>
  );
}
