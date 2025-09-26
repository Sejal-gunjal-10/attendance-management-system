// "use client";
// import type React from "react";
// import { use, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { useAppDispatch, useAppSelector } from "@/lib/store";
// import { Create_Teacher } from "../AllSlices/createTeacherSlice";
// import { useToast } from "../ui/use-toast";

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Loader2 } from "lucide-react";
// import {
//   updateTeacherFormData,
//   clearTeacherFormData,
// } from "../AllSlices/createTeacherSlice";

// interface CreateTeacherModalProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// // Mock permissions data
// const availablePermissions = [
//   {
//     id: "68261b7c946a2c3470380acb",
//     name: "create_student",
//     description: "Can create students",
//   },
//   {
//     id: "68261b7c946a2c3470380acd",
//     name: "view_students",
//     description: "Can view students",
//   },
//   {
//     id: "68261b7c946a2c3470380ace",
//     name: "mark_attendance",
//     description: "Can mark attendance",
//   },
//   {
//     id: "68261b7c946a2c3470380ad0",
//     name: "view_attendance",
//     description: "Can view attendance",
//   },
// ];

// export function CreateTeacherModal({
//   isOpen,
//   onClose,
// }: CreateTeacherModalProps) {
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phoneNumber: "",
//     address: "",
//     avatarImage: null as File | null,
//     backgroundImage: null as File | null,
//   });

//   const { toast } = useToast();

//   const { teacherFormdata } = useAppSelector((state) => state.Teacher_user);

//   const dispatch = useAppDispatch();

//   const handleTeacherChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     dispatch(updateTeacherFormData({ [name]: value }));
//   };

//   const handleTeacherFileChange = (
//     e: React.ChangeEvent<HTMLInputElement>,
//     field: "avatar" | "coverImage"
//   ) => {
//     if (e.target.files && e.target.files[0]) {
//       dispatch(updateTeacherFormData({ [field]: e.target.files?.[0] || null }));
//     }
//   };

//   const handleTeacherSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const teacherFormData = new FormData();
//     teacherFormData.append("name", teacherFormdata.name);
//     teacherFormData.append("email", teacherFormdata.email);
//     teacherFormData.append("password", teacherFormdata.password);
//     teacherFormData.append("phoneNumber", teacherFormdata.phoneNumber);
//     teacherFormData.append("address", teacherFormdata.address);
//     if (teacherFormdata?.avatar)
//       teacherFormData.append("avatar", teacherFormdata?.avatar || null);
//     if (teacherFormdata?.coverImage)
//       teacherFormData.append("coverImage", teacherFormdata?.coverImage || null);

//     const result = await dispatch(Create_Teacher(teacherFormData));

//     if (Create_Teacher.fulfilled.match(result)) {
//       toast({
//         title: "Success",
//         description: "Teacher Created Successfully",
//       });
//     } else if (Create_Teacher.rejected.match(result)) {

//       const errorMessage =
//         typeof result.payload === "string"
//           ? result.payload
//           : result?.error?.message || "Validation Failed";
//       toast({
//         title: "Error",
//         description: errorMessage,
//         variant: "destructive",
//       });
//     }
//   };

//   return (
//     <Dialog open={isOpen} onOpenChange={onClose}>
//       <DialogContent className="sm:max-w-[500px]">
//         <form onSubmit={handleTeacherSubmit}>
//           <DialogHeader>
//             <DialogTitle>Create New Teacher</DialogTitle>
//             <DialogDescription>
//               Fill in the details to create a new teacher account.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid gap-4 py-4">
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="name" className="text-right">
//                 Name
//               </Label>
//               <Input
//                 id="name"
//                 name="name"
//                 value={teacherFormdata?.name}
//                 onChange={handleTeacherChange}
//                 className="col-span-3"
//                 required
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="email" className="text-right">
//                 Email
//               </Label>
//               <Input
//                 id="email"
//                 name="email"
//                 type="email"
//                 value={teacherFormdata?.email}
//                 onChange={handleTeacherChange}
//                 className="col-span-3"
//                 required
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="phoneNumber" className="text-right">
//                 Phone Number
//               </Label>
//               <Input
//                 id="phoneNumber"
//                 name="phoneNumber"
//                 type="phoneNumber"
//                 value={teacherFormdata?.phoneNumber}
//                 onChange={handleTeacherChange}
//                 className="col-span-3"
//                 required
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="address" className="text-right">
//                 Address
//               </Label>
//               <Input
//                 id="address"
//                 name="address"
//                 type="address"
//                 value={teacherFormdata?.address}
//                 onChange={handleTeacherChange}
//                 className="col-span-3"
//                 required
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="password" className="text-right">
//                 Password
//               </Label>
//               <Input
//                 id="password"
//                 name="password"
//                 type="password"
//                 value={teacherFormdata?.password}
//                 onChange={handleTeacherChange}
//                 className="col-span-3"
//                 required
//               />
//             </div>

//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="avatarImage" className="text-right">
//                 Profile Image
//               </Label>
//               <Input
//                 id="avatarImage"
//                 name="avatarImage"
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => handleTeacherFileChange(e, "avatar")}
//                 className="col-span-3"
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="backgroundImage" className="text-right">
//                 Cover Image
//               </Label>
//               <Input
//                 id="backgroundImage"
//                 name="backgroundImage"
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => handleTeacherFileChange(e, "coverImage")}
//                 className="col-span-3"
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Creating...
//                 </>
//               ) : (
//                 "Create Teacher"
//               )}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }

"use client";
import type React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { Create_Teacher } from "../AllSlices/createTeacherSlice";
import { useToast } from "@/hooks/use-toast";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Upload, X } from "lucide-react";
import {
  updateTeacherFormData,
  clearTeacherFormData,
} from "../AllSlices/createTeacherSlice";

interface CreateTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Mock permissions data
const availablePermissions = [
  {
    id: "68261b7c946a2c3470380acb",
    name: "create_student",
    description: "Can create students",
  },
  {
    id: "68261b7c946a2c3470380acd",
    name: "view_students",
    description: "Can view students",
  },
  {
    id: "68261b7c946a2c3470380ace",
    name: "mark_attendance",
    description: "Can mark attendance",
  },
  {
    id: "68261b7c946a2c3470380ad0",
    name: "view_attendance",
    description: "Can view attendance",
  },
];

export function CreateTeacherModal({
  isOpen,
  onClose,
}: CreateTeacherModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const { toast } = useToast();
  const { teacherFormdata, loading, error } = useAppSelector(
    (state) => state.Teacher_user,
  );
  const dispatch = useAppDispatch();

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      dispatch(clearTeacherFormData());
      setAvatarPreview(null);
      setCoverPreview(null);
      setIsSubmitting(false);
    }
  }, [isOpen, dispatch]);

  const handleTeacherChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch(updateTeacherFormData({ [name]: value }));
  };

  const handleTeacherFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "avatar" | "coverImage",
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 5MB",
          variant: "destructive",
        });
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid file type",
          description: "Please select an image file",
          variant: "destructive",
        });
        return;
      }

      dispatch(updateTeacherFormData({ [field]: file }));

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (field === "avatar") {
          setAvatarPreview(result);
        } else {
          setCoverPreview(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = (field: "avatar" | "coverImage") => {
    dispatch(updateTeacherFormData({ [field]: null }));
    if (field === "avatar") {
      setAvatarPreview(null);
    } else {
      setCoverPreview(null);
    }
  };

  const handleTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (
      !teacherFormdata.name ||
      !teacherFormdata.email ||
      !teacherFormdata.password
    ) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(teacherFormdata.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    // Validate password length
    if (teacherFormdata.password.length < 6) {
      toast({
        title: "Weak Password",
        description: "Password must be at least 6 characters long",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const teacherFormDataToSend = new FormData();
      teacherFormDataToSend.append("name", teacherFormdata.name);
      teacherFormDataToSend.append("email", teacherFormdata.email);
      teacherFormDataToSend.append("password", teacherFormdata.password);
      teacherFormDataToSend.append(
        "phoneNumber",
        teacherFormdata.phoneNumber || "",
      );
      teacherFormDataToSend.append("address", teacherFormdata.address || "");

      if (teacherFormdata?.avatar) {
        teacherFormDataToSend.append("avatar", teacherFormdata.avatar);
      }
      if (teacherFormdata?.coverImage) {
        teacherFormDataToSend.append("coverImage", teacherFormdata.coverImage);
      }

      const result = await dispatch(Create_Teacher(teacherFormDataToSend));

      if (Create_Teacher.fulfilled.match(result)) {
        toast({
          title: "Success!",
          description: "Teacher created successfully",
          duration: 3000,
        });

        // Reset form and close modal
        dispatch(clearTeacherFormData());
        setAvatarPreview(null);
        setCoverPreview(null);
        onClose();
      } else if (Create_Teacher.rejected.match(result)) {
        const errorMessage =
          typeof result.payload === "string"
            ? result.payload
            : result?.error?.message || "Failed to create teacher";

        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
          duration: 5000,
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      dispatch(clearTeacherFormData());
      setAvatarPreview(null);
      setCoverPreview(null);
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleTeacherSubmit}>
          <DialogHeader>
            <DialogTitle>Create New Teacher</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new teacher account. Fields marked
              with * are required.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Basic Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={teacherFormdata?.name || ""}
                    onChange={handleTeacherChange}
                    placeholder="Enter full name"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={teacherFormdata?.email || ""}
                    onChange={handleTeacherChange}
                    placeholder="Enter email address"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    value={teacherFormdata?.phoneNumber || ""}
                    onChange={handleTeacherChange}
                    placeholder="Enter phone number"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password *</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={teacherFormdata?.password || ""}
                    onChange={handleTeacherChange}
                    placeholder="Enter password (min 6 characters)"
                    required
                    disabled={isSubmitting}
                    minLength={6}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  name="address"
                  value={teacherFormdata?.address || ""}
                  onChange={handleTeacherChange}
                  placeholder="Enter address"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Image Uploads */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Profile Images</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Avatar Upload */}
                <div className="space-y-2">
                  <Label htmlFor="avatarImage">Profile Picture</Label>
                  <div className="space-y-2">
                    {avatarPreview ? (
                      <div className="relative">
                        <img
                          src={avatarPreview || "/placeholder.svg"}
                          alt="Avatar preview"
                          className="w-full h-32 object-cover rounded-lg border"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => removeFile("avatar")}
                          disabled={isSubmitting}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <Upload className="mx-auto h-8 w-8 text-gray-400" />
                        <p className="text-sm text-gray-500 mt-2">
                          Upload profile picture
                        </p>
                      </div>
                    )}
                    <Input
                      id="avatarImage"
                      name="avatarImage"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleTeacherFileChange(e, "avatar")}
                      disabled={isSubmitting}
                    />
                    <p className="text-xs text-gray-500">
                      Max 5MB. Supported: JPG, PNG, WebP
                    </p>
                  </div>
                </div>

                {/* Cover Image Upload */}
                <div className="space-y-2">
                  <Label htmlFor="backgroundImage">Cover Image</Label>
                  <div className="space-y-2">
                    {coverPreview ? (
                      <div className="relative">
                        <img
                          src={coverPreview || "/placeholder.svg"}
                          alt="Cover preview"
                          className="w-full h-32 object-cover rounded-lg border"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => removeFile("coverImage")}
                          disabled={isSubmitting}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                        <Upload className="mx-auto h-8 w-8 text-gray-400" />
                        <p className="text-sm text-gray-500 mt-2">
                          Upload cover image
                        </p>
                      </div>
                    )}
                    <Input
                      id="backgroundImage"
                      name="backgroundImage"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleTeacherFileChange(e, "coverImage")}
                      disabled={isSubmitting}
                    />
                    <p className="text-xs text-gray-500">
                      Max 5MB. Supported: JPG, PNG, WebP
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Teacher"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
