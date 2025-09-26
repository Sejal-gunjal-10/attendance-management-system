"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import axios from "axios";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuthStudent } from "@/lib/AuthUsers/AuthStudents";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ApiServices } from "../ApiServices/ApiServices";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
 
import { useEffect } from "react";

import {
  get_Role,
  login_Admin,
  teacher_Login,
  student_Login,
} from "../ApiServices/AllApiServices";
import CommonSpinner from "../CommonSpinner/CommonSpinner";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { setloginadmindata, authAdminUser } = useAuthAdmin();
  const { setLoginTeacherData,authTeacherUser } = useAuthTeacher();
  const {fetchStudentProfile} = useAuthStudent()

  const {
    authStudent,
    studentloginData,
    setStudentLoginData,
    studentId,
    setStudentId,
  } = useAuthStudent();
  useEffect(() => {
    if (Object.keys(authStudent).length > 0) {
      setStudentId(authStudent?._id);
    }
  }, [authStudent]);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      role: "",
    },
  });

  
  useEffect(() => {
    if (studentId && studentloginData) {
      router.push(`/studentprofile/${studentId}`);
    }
  }, [studentId && studentloginData]);

  // Fetch all users for role validation
  const { data: userData, isLoading: isLoadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      try {
        const response = await axios.get(ApiServices?.get_All_Users, {
          withCredentials: true,
        });
        return response.data;
      } catch (error) {
        console.error("Error fetching users:", error);
        return { data: [] };
      }
    },
  });

  const { data: get_all_Students_All_Schools, isLoading: getstudentloader } =
    useQuery({
      queryKey: ["get_all_Students_All_Schools"],
      queryFn: async () => {
        try {
          const response = await axios.get(ApiServices?.getAllSchoolStudent, {
            withCredentials: true,
          });
          return response?.data;
        } catch (error) {
          console.error("Error fetching users:", error);
          return { data: [] };
        }
      },
    });

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData) => await login_Admin(formData),
    onSuccess: (data) => {
      setloginadmindata(data?.data);
      localStorage.setItem("accessToken", data?.data?.accessToken);
      toast({
        title: "Login successful",
        description: data.message,
        variant: "default",
      });
      authAdminUser();
      router.push("/dashboard");
    },
    onError: (error) => {
      console.error("Login error:", error);
      toast({
        title: "Login failed",
        description:
          error.response?.data?.message ||
          "An error occurred during login. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getRoles = async (organizationId: string) => {
    const response = await get_Role(organizationId);
    return response;
  };

  const { mutate: teacherMutation, isPending: teacherPending } = useMutation({
    mutationFn: async (formData) => await teacher_Login(formData),
    onSuccess: (data) => {
      localStorage.setItem("accessToken", data?.data?.accessToken);
      setLoginTeacherData(data?.data);
      toast({
        title: "Login successful",
        description: data.message,
        variant: "default",
      });

      authTeacherUser()
      router.push("/students");
    },
    onError: (error) => {
      console.error("Login error:", error);
      toast({
        title: "Login failed",
        description:
          error.response?.data?.message ||
          "An error occurred during login. Please try again.",
        variant: "destructive",
      });
    },
  });


  const { mutate: studentmutation, isPending: studentpending } = useMutation({
    mutationFn: async (formData) => await student_Login(formData),
    onSuccess: (data) => {
      localStorage.setItem("accessToken", data?.data?.accessToken);
      setStudentLoginData(true);
      toast({
        title: "Login successful",
        description: data.message,
        variant: "default",
      });
      fetchStudentProfile()
    },

    onError: (error) => {
      toast({
        title: "Login failed",
        description:
          error.response?.data?.message ||
          "An error occurred during login. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Form submission handler
  async function onSubmit(values: any) {
    let user = userData?.data?.find((user) => user.email === values.email);

    let studentUser = get_all_Students_All_Schools?.data?.find(
      (user) => user.email === values.email,
    );

    let finalUser = studentUser ? studentUser : user;
    const userId =
      user?.role?.role === "Admin" ? user?._id : finalUser?.organizationId;
    if (!userId) {
      toast({
        title: "Login failed",
        description: "💡 Oops! That doesn’t look like a valid email.",
        variant: "destructive",
      });
      return;
    }

    const roles = await getRoles(userId);
    const rollId = roles?.data?.find((role) => role.role === values.role);

    if (!finalUser) {
      toast({
        title: "Login failed",
        description: "please check your Internet Connection",
        variant: "destructive",
      });
    }

    if (!finalUser || !rollId) {
      toast({
        title: "Login failed",
        description:
          "User not found or role ID missing. Please check your email.",
        variant: "destructive",
      });
      return;
    }
    if (values.role === "Admin") {
      const payload = {
        email: values.email,
        password: values.password,
        role: rollId?._id,
      };
      mutate(payload);
    } else if (values.role === "Teacher") {
      const payload = {
        email: values.email,
        password: values.password,
        role: rollId?._id,
      };
      teacherMutation(payload);
    } else if (values.role === "Student") {
      const payload = {
        email: values.email,
        password: values.password,
        role: rollId?._id,
      };
      studentmutation(payload);
    }
  }

  if (isLoadingUsers || getstudentloader) {
    return <CommonSpinner />;
  }

  if (teacherPending) {
    return <CommonSpinner />;
  }

  return (
    <div className="space-y-6 w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-semibold">Welcome Back</h2>
        <p className="text-sm text-muted-foreground">
          Enter your credentials to access your account
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="example@school.com"
                    className="h-10"
                    disabled={isPending}
                    required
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
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••"
                      className="h-10 pr-10"
                      disabled={isPending}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isPending}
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
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>

                <Select
                  disabled={isPending || isLoadingUsers}
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Teacher">Teacher</SelectItem>
                    <SelectItem value="Student">Student</SelectItem>
                  </SelectContent>
                </Select>

                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full h-10 mt-4"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
