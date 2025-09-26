"use client";
import type React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Clock,
  CloudLightning,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { useMutation } from "@tanstack/react-query";
import { ApiServices } from "./ApiServices/ApiServices";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import { admin_logout, Sudent_Logout } from "./ApiServices/AllApiServices";
import navigationRoutes from "@/components/Navigation/navigation";
import { useAuthStudent } from "@/lib/AuthUsers/AuthStudents";
import { useEffect } from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [currentTime, setCurrentTime] = useState("");
  const router = useRouter();







  useEffect(() => {
  const updateTime = () => {
    const now = new Date();
    setCurrentTime(`${now.toLocaleDateString()} | ${now.toLocaleTimeString()}`);
  };

  updateTime(); // initial call
  const interval = setInterval(updateTime, 1000);

  return () => clearInterval(interval);
}, []);


  const { toast } = useToast();

  const { authAdmin,authAdminUser } = useAuthAdmin();
  const { authStudent,fetchStudentProfile, setStudentLoginData, setAuthStudent, setStudentId } =
    useAuthStudent();

  const { authTeacher,authTeacherUser } = useAuthTeacher();


  
  const isAdminOrNot = Object.keys(authAdmin || {}).length > 0;
  const isTeacherOrNot = Object.keys(authTeacher || {}).length > 0;
  const isAuthStudent = Object.keys(authStudent || {}).length > 0;

   console.log("authAdmin", authAdmin);
    console.log("authTeacher", authTeacher);
    console.log("authStudent", authStudent);

    console.log("isAdminOrNot", isAdminOrNot);
    console.log("isTeacherOrNot", isTeacherOrNot);
    console.log("isAuthStudent", isAuthStudent);

     
  const TeacherUserLogout = async () => {
    const response = await axios.get(`${ApiServices?.teacher_logout}`, {
      withCredentials: true,
    });
       
    if (response?.status === 200) {
      return response;
    }
  };




  const { mutate: teacherlogoutMutation } = useMutation({
    mutationFn: TeacherUserLogout,
    onSuccess: (data) => {
      toast({
        title: "Logout successful",
        description: data?.data?.message,
        variant: "default",
      });

      authTeacherUser();
      router.push("/Register");
    },
    onError: (error) => {
      toast({
        title: "Logout failed",
        description:
          error?.response?.data?.message ||
          "An error occurred during logout. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleTeacherLogout = () => {
    teacherlogoutMutation();
  };

  const handleStudentLogout = () => {
    student_logout();
  };

  const mutation = useMutation({
    mutationFn: async () => await admin_logout(),
    onSuccess: (data) => {
      localStorage.clear();
      toast({
        title: "Logout successful",
        description: data?.data?.message,
        variant: "default",
      });
      authAdminUser()
      router.push("/Register");
    },
    onError: (error) => {
      toast({
        title: "Logout failed",
        description:
          error?.response?.data?.message ||
          "An error occurred during logout. Please try again.",
        variant: "destructive",
      });
    },
  });

  const { mutate: student_logout } = useMutation({
    mutationFn: async () => await Sudent_Logout(),

    onSuccess: (data) => {
      setStudentLoginData(false);
      setStudentId("");
      setAuthStudent({});
      localStorage.clear();
      toast({
        title: "Logout successful",
        description: data?.data?.message,
        variant: "default",
      });

      fetchStudentProfile()
      router.push("/Register");
    },
    onError: (error) => {
      toast({
        title: "Logout failed",
        description:
          error?.response?.data?.message ||
          "An error occurred during logout. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filterNavigation = isAdminOrNot
    ? navigationRoutes
    : isTeacherOrNot
      ? navigationRoutes.filter(
          (item) => item.name !== "Dashboard" && item.name !== "teachers",
        )
      : navigationRoutes.filter(
          (item) =>
            item.name !== "Students" &&
            item.name !== "teachers" &&
            item.name !== "Attendance" &&
            item.name !== "QR Attendance" &&
            item.name !== "Calendar" &&
            item.name !== "Reports" &&
            item.name !== "Dashboard",
        );

  const handleLogOut = () => {
    mutation.mutate();
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar for desktop */}
      <div className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 z-80">
        <div className="flex flex-col h-full py-4 border-r bg-card">
          <div className="px-6 py-4">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">EduTrack</span>
            </Link>
          </div>
          <div className="mt-2 flex flex-col flex-1 px-3 gap-1">
            {filterNavigation?.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
          </div>
          <div className="px-3 mt-auto">
            <div className="flex items-center gap-3 rounded-md px-3 py-2 border-t pt-4">
              <Avatar>
                <AvatarImage
                  src={
                    isAdminOrNot
                      ? authAdmin?.avatarImge
                      : isTeacherOrNot
                        ? authTeacher?.avatarImge
                        : authStudent?.avatarImge
                  }
                  alt={
                    isAdminOrNot
                      ? authAdmin?.name
                      : isTeacherOrNot
                        ? authTeacher?.avatarImge
                        : authStudent?.name
                  }
                />
                <AvatarFallback>
                  {isAdminOrNot
                    ? authAdmin?.name?.slice(0, 2).toUpperCase()
                    : isTeacherOrNot
                      ? authTeacher?.name?.slice(0, 2).toUpperCase()
                      : authStudent?.name?.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{authAdmin?.name}</span>
                <span className="text-xs text-muted-foreground">
                  {isAdminOrNot
                    ? "Administrator"
                    : isTeacherOrNot
                      ? "Teacher"
                      : "Student"}
                </span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="ml-auto">
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {/* <DropdownMenuItem>Profile</DropdownMenuItem> */}
                  <DropdownMenuSeparator />

                  <DropdownMenuItem asChild>
                    <button
                      onClick={
                        isAdminOrNot
                          ? handleLogOut
                          : isTeacherOrNot
                            ? handleTeacherLogout
                            : handleStudentLogout
                      }
                      className="flex items-center w-full text-left"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden fixed top-4 left-4 z-40"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0">
          <div className="flex flex-col h-full py-4">
            <div className="px-6 py-4 flex items-center justify-between">
              <Link href="/dashboard" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">EduTrack</span>
              </Link>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <X className="h-5 w-5" />
                </Button>
              </SheetTrigger>
            </div>
            <div className="mt-2 flex flex-col flex-1 px-3 gap-1">
              {filterNavigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    pathname === item.href ||
                      pathname.startsWith(`${item.href}/`)
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted",
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="px-3 mt-auto">
              <div className="flex items-center gap-3 rounded-md px-3 py-2 border-t pt-4">
                <Avatar>
                  <AvatarImage src={authAdmin?.avatarImge} alt="Admin Avatar" />
                  <AvatarFallback>
                    {authAdmin?.name?.slice(0, 2).toUpperCase() || "AD"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{authAdmin?.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {isAdminOrNot
                      ? "Administrator"
                      : isTeacherOrNot
                        ? "Teacher"
                        : "Student"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Main content */}
      <div className="lg:pl-72 flex flex-col flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background px-6 lg:px-10">
          <div className="hidden lg:flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className="text-sm">
              {currentTime} |{" "}
              {currentTime} | {""}
            </span>
          </div>

          <div className="flex-1 flex justify-center">
            <span className="text-lg font-semibold">
              {authAdmin?.organizationName}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar>
                    <AvatarImage
                      src={
                        isAdminOrNot
                          ? authAdmin?.avatarImge
                          : authTeacher?.avatarImge
                      }
                      alt={isAdminOrNot ? authAdmin?.name : authTeacher?.name}
                    />
                    <AvatarFallback>
                      {isAdminOrNot
                        ? authAdmin?.name?.slice(0, 2).toUpperCase()
                        : authTeacher?.name?.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  {!isAuthStudent && (
                    <button
                      type="button"
                      onClick={() =>
                        isAdminOrNot
                          ? router.push("/adminprofile")
                          : router.push(`/teachers/${authTeacher?._id}`)
                      }
                      className="flex items-center w-full text-left"
                    >
                      <span>Profile</span>
                    </button>
                  )}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <button
                    type="button"
                    onClick={
                      isAdminOrNot
                        ? handleLogOut
                        : isTeacherOrNot
                          ? handleTeacherLogout
                          : handleStudentLogout
                    }
                    className="flex items-center w-full text-left"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1 p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
