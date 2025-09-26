// "use client"

// import type React from "react"

// import { useState } from "react"
// import { useForm } from "react-hook-form"
// import { zodResolver } from "@hookform/resolvers/zod"
// import * as z from "zod"
// import { Eye, EyeOff, Loader2 } from "lucide-react"
// import { updateAdminFormData,Create_Admin,clearAdminFormData } from "../AllSlices/AdminSlice"
// import { Button } from "@/components/ui/button"
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import { useAppDispatch, useAppSelector } from "@/lib/store"

// const formSchema = z.object({
//   name: z.string().min(2, { message: "Name must be at least 2 characters" }),
//   email: z.string().email({ message: "Please enter a valid email address" }),
//   password: z.string().min(6, { message: "Password must be at least 6 characters" }),
//   organizationName: z.string().min(2, { message: "Organization name is required" }),
//   // Avatar and coverImage are optional in the schema
//   avatar: z.any().optional(),
//   coverImage: z.any().optional(),
// })

// export default function SignupForm() {
//   const [isLoading, setIsLoading] = useState(false)
//   const [showPassword, setShowPassword] = useState(false)
//   const [avatar, setAvatar] = useState(null)
//   const [backgroundImage, setBackgroundImage] = useState(null)
//   const [avatarPreview, setAvatarPreview] = useState("")
//   const [coverImagePreview, setCoverImagePreview] = useState("")

//   const dispatch = useAppDispatch()
//   const {loading,adminFormdata} = useAppSelector((state) => state.Admin_user)

//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: adminFormdata || {
//       name: "",
//       email: "",
//       password: "",
//       organizationName: "",
//     },
//   })

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         if(e.target.name==="avatar" || e.target.name==="coverImage"){
//           if(! e.target.files && ! e.target.files[0] ) return
//            const file = e.target.files[0]
//               e.target.name === "avatar" ? setAvatarPreview(URL.createObjectURL(file)) : setCoverImagePreview(URL.createObjectURL(file))
//           dispatch(
//             updateAdminFormData({
//               [e.target.name]:  file ? file : null,
//             })
//           )
//         }else  {
//           dispatch(
//             updateAdminFormData({
//               [e.target.name]: e.target.value,
//             })
//           )
//         }
//   }

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//   e.preventDefault();

//   const formData = new FormData();
//   formData.append("name", adminFormdata.name);
//   formData.append("email", adminFormdata.email);
//   formData.append("password", adminFormdata.password);
//   formData.append("organizationName", adminFormdata.organizationName);

//   if (adminFormdata.avatar) {
//     formData.append("avatar", adminFormdata.avatar);
//   }

//   if (adminFormdata.coverImage) {
//     formData.append("coverImage", adminFormdata.coverImage);
//   }

//   try {
//     dispatch(Create_Admin(formData));
//     dispatch(clearAdminFormData())
//   } catch (err) {
//     throw new Error("Admin creation failed");
//   }
// };

//    console.log("adminFormdata",adminFormdata)

//   return (
//     <div className="space-y-6">
//       <div className="space-y-2">
//         <h2 className="text-2xl font-semibold">Create Admin Account</h2>
//         <p className="text-sm text-muted-foreground">Register as an administrator for your organization</p>
//       </div>
//       <Form {...form}>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <FormField
//             control={form.control}
//             name="name"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Name</FormLabel>
//                 <FormControl>
//                   <Input
//                    placeholder="Enter Admin Name"
//                     name = "name"
//                     value={adminFormdata.name}
//                     onChange={handleChange}
//                     className="h-10" />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//           <FormField
//             control={form.control}
//             name="email"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Email</FormLabel>
//                 <FormControl>
//                   <Input
//                    placeholder="admin@school.com"
//                     name = "email"
//                     value={adminFormdata.email}
//                     onChange={handleChange}
//                   className="h-10" />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//           <FormField
//             control={form.control}
//             name="password"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Password</FormLabel>
//                 <FormControl>
//                   <div className="relative">
//                     <Input
//                     type={showPassword ? "text" : "password"}
//                      placeholder="••••••"
//                       name = "password"
//                       value={adminFormdata.password}
//                       onChange={handleChange}
//                       className="h-10" />
//                     <Button
//                       type="button"
//                       variant="ghost"
//                       size="icon"
//                       className="absolute right-0 top-0 h-full px-3"
//                       onClick={() => setShowPassword(!showPassword)}
//                     >
//                       {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                       <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
//                     </Button>
//                   </div>
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//           <FormField
//             control={form.control}
//             name="organizationName"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Organization Name</FormLabel>
//                 <FormControl>
//                   <Input
//                   placeholder="School/College Name"
//                    name = "organizationName"
//                     value={adminFormdata.organizationName}
//                     onChange={handleChange}
//                   className="h-10" />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           {/* Avatar Upload Field */}
//           <FormField
//             control={form.control}
//             name="avatar"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Profile Picture</FormLabel>
//                 <FormControl>
//                   <div className="space-y-2">
//                     <div className="flex items-center gap-4">
//                       <Input
//                         type="file"
//                         accept="image/*"
//                         className="h-10"
//                         onChange={handleChange}
//                         onBlur={field.onBlur}
//                         name='avatar'
//                       />
//                       {avatarPreview && (
//                         <div className="h-12 w-12  overflow-hidden border">
//                           <img
//                             src={avatarPreview || "/placeholder.svg"}
//                             alt="Avatar preview"
//                             className="h-full w-full object-cover"
//                           />
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           {/* Cover Image Upload Field */}
//           <FormField
//             control={form.control}
//             name="coverImage"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Cover Image</FormLabel>
//                 <FormControl>
//                   <div className="space-y-2">
//                     <div className="flex items-center gap-4">
//                       <Input
//                         type="file"
//                         accept="image/*"
//                         className="h-10"
//                         onChange={handleChange}
//                         onBlur={field.onBlur}
//                         name="coverImage"
//                       />
//                       {coverImagePreview && (
//                         <div className="h-12 w-24 overflow-hidden">
//                           <img
//                             src={coverImagePreview || "/placeholder.svg"}
//                             alt="Cover image preview"
//                             className="h-full w-full object-cover"
//                           />
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <Button type="submit" className="w-full h-10 mt-2" disabled={isLoading}>
//             {isLoading ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Creating account...
//               </>
//             ) : (
//               "Create Admin Account"
//             )}
//           </Button>
//         </form>
//       </Form>
//     </div>
//   )
// }

"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff, Loader2, Upload, X } from "lucide-react";
import {
  updateAdminFormData,
  Create_Admin,
  clearAdminFormData,
} from "../AllSlices/AdminSlice";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";

// import { Toast } from "./toast-notification"

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
  organizationName: z
    .string()
    .min(2, { message: "Organization name is required" }),
  avatar: z.any().optional(),
  coverImage: z.any().optional(),
});

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [coverImagePreview, setCoverImagePreview] = useState("");
  const { toast } = useToast();
  const [formSteps, setFormSteps] = useState({ current: 1, total: 2 });

  const dispatch = useAppDispatch();
  const { loading, adminFormdata, error } = useAppSelector(
    (state) => state.Admin_user,
  );

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: adminFormdata || {
      name: "",
      email: "",
      password: "",
      organizationName: "",
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.name === "avatar" || e.target.name === "coverImage") {
      if (!e.target.files || !e.target.files[0]) return;
      const file = e.target.files[0];

      // Validate file size (max 5MB)

      e.target.name === "avatar"
        ? setAvatarPreview(URL.createObjectURL(file))
        : setCoverImagePreview(URL.createObjectURL(file));

      dispatch(
        updateAdminFormData({
          [e.target.name]: file,
        }),
      );
    } else {
      dispatch(
        updateAdminFormData({
          [e.target.name]: e.target.value,
        }),
      );
    }
  };

  const calculateFormProgress = () => {
    let filledFields = 0;
    const totalFields = 4; // Required fields: name, email, password, organizationName

    if (adminFormdata.name) filledFields++;
    if (adminFormdata.email) filledFields++;
    if (adminFormdata.password) filledFields++;
    if (adminFormdata.organizationName) filledFields++;

    return (filledFields / totalFields) * 100;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate required fields

    const formData = new FormData();
    formData.append("name", adminFormdata.name);
    formData.append("email", adminFormdata.email);
    formData.append("password", adminFormdata.password);
    formData.append("organizationName", adminFormdata.organizationName);

    if (adminFormdata.avatar) {
      formData.append("avatar", adminFormdata.avatar);
    }

    if (adminFormdata.coverImage) {
      formData.append("coverImage", adminFormdata.coverImage);
    }

    const result = await dispatch(Create_Admin(formData));

    console.log("result", result);
    if (Create_Admin.fulfilled.match(result)) {
      toast({
        title: "Success",
        description: "Admin Created Successfully",
      });
      dispatch(clearAdminFormData());
    } else if (Create_Admin.rejected.match(result)) {
      toast({
        title: "Error",
        description: result.payload,
      });
    }
  };

  const nextStep = () => {
    if (formSteps.current < formSteps.total) {
      setFormSteps((prev) => ({ ...prev, current: prev.current + 1 }));
    }
  };

  const prevStep = () => {
    if (formSteps.current > 1) {
      setFormSteps((prev) => ({ ...prev, current: prev.current - 1 }));
    }
  };

  return (
    <div className="space-y-6 relative">
      {loading && (
        <div className="w-full bg-muted h-1 overflow-hidden rounded-full">
          <div
            className="bg-primary h-full animate-pulse"
            style={{ width: "100%" }}
          ></div>
        </div>
      )}
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">Create Admin Account</h2>
        <p className="text-sm text-muted-foreground">
          Register as an administrator for your organization
        </p>

        <div className="w-full bg-muted h-1.5 mt-2 rounded-full overflow-hidden">
          <div
            className="bg-primary h-full transition-all duration-300 ease-in-out"
            style={{ width: `${calculateFormProgress()}%` }}
          ></div>
        </div>

        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>
            Step {formSteps.current} of {formSteps.total}
          </span>
          <span>{Math.round(calculateFormProgress())}% complete</span>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {formSteps.current === 1 ? (
            <>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Name <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter Admin Name"
                        name="name"
                        value={adminFormdata.name || ""}
                        onChange={handleChange}
                        className="h-10"
                        disabled={loading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Email <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="admin@school.com"
                        name="email"
                        value={adminFormdata.email || ""}
                        onChange={handleChange}
                        className="h-10"
                        disabled={loading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Password <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••"
                          name="password"
                          value={adminFormdata.password || ""}
                          onChange={handleChange}
                          className="h-10"
                          disabled={loading}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowPassword(!showPassword)}
                          disabled={loading}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                          <span className="sr-only">
                            {showPassword ? "Hide password" : "Show password"}
                          </span>
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="organizationName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Organization Name <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="School/College Name"
                        name="organizationName"
                        value={adminFormdata.organizationName || ""}
                        onChange={handleChange}
                        className="h-10"
                        disabled={loading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="button"
                className="w-full h-10 mt-4"
                onClick={nextStep}
                disabled={
                  loading ||
                  !adminFormdata.name ||
                  !adminFormdata.email ||
                  !adminFormdata.password ||
                  !adminFormdata.organizationName
                }
              >
                Continue to Profile Images
              </Button>
            </>
          ) : (
            <>
              {/* Avatar Upload Field */}
              <FormField
                control={form.control}
                name="avatar"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Profile Picture</FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                          {avatarPreview ? (
                            <div className="relative h-16 w-16 rounded-full overflow-hidden border">
                              <img
                                src={avatarPreview || "/placeholder.svg"}
                                alt="Avatar preview"
                                className="h-full w-full object-cover"
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="absolute top-0 right-0 h-6 w-6 rounded-full"
                                onClick={() => {
                                  setAvatarPreview("");
                                  dispatch(
                                    updateAdminFormData({ avatar: null }),
                                  );
                                }}
                                disabled={loading}
                              >
                                <span className="sr-only">Remove</span>
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                              <Upload className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                          <div className="flex-1 w-full">
                            <Input
                              type="file"
                              accept="image/*"
                              className="h-10"
                              onChange={handleChange}
                              onBlur={field.onBlur}
                              name="avatar"
                              disabled={loading}
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                              Recommended: Square image, 300x300px or larger
                            </p>
                          </div>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Cover Image Upload Field */}
              <FormField
                control={form.control}
                name="coverImage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cover Image</FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                          {coverImagePreview ? (
                            <div className="relative h-16 w-32 rounded overflow-hidden border">
                              <img
                                src={coverImagePreview || "/placeholder.svg"}
                                alt="Cover image preview"
                                className="h-full w-full object-cover"
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="absolute top-0 right-0 h-6 w-6 rounded-full"
                                onClick={() => {
                                  setCoverImagePreview("");
                                  dispatch(
                                    updateAdminFormData({ coverImage: null }),
                                  );
                                }}
                                disabled={loading}
                              >
                                <span className="sr-only">Remove</span>
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex h-16 w-32 items-center justify-center rounded bg-muted">
                              <Upload className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                          <div className="flex-1 w-full">
                            <Input
                              type="file"
                              accept="image/*"
                              className="h-10"
                              onChange={handleChange}
                              onBlur={field.onBlur}
                              name="coverImage"
                              disabled={loading}
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                              Recommended: 1200x300px banner image
                            </p>
                          </div>
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-2 mt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 h-10"
                  onClick={prevStep}
                  disabled={loading}
                >
                  Back
                </Button>

                <Button
                  type="submit"
                  className="flex-1 h-10"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    "Create Admin Account"
                  )}
                </Button>
              </div>
            </>
          )}
        </form>
      </Form>
    </div>
  );
}
