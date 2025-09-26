"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EditTeacherModal } from "./edit-teacher-modal";
import { DeleteTeacherModal } from "./delete-teacher-modal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Eye,
  MoreHorizontal,
  Pencil,
  Trash,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { fetch_Teacher_data } from "../AllSlices/createTeacherSlice";
import { useAppSelector, useAppDispatch } from "@/lib/store";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import { Skeleton } from "@/components/ui/skeleton";
import { delete_Teacher } from "../ApiServices/AllApiServices";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

interface TeacherTableProps {
  searchQuery: string;
}

// Skeleton components
const TableSkeleton = () => (
  <div className="hidden md:block rounded-md border bg-card">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Teacher</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Joined Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 10 }).map((_, index) => (
          <TableRow key={index}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-48" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-6 w-20" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-24" />
            </TableCell>
            <TableCell className="text-right">
              <Skeleton className="h-8 w-8 ml-auto" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

const CardSkeleton = () => (
  <div className="md:hidden space-y-4">
    {Array.from({ length: 10 }).map((_, index) => (
      <Card key={index} className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48" />
              <div className="flex gap-2">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-20" />
              </div>
            </div>
          </div>
          <Skeleton className="h-8 w-8" />
        </div>
      </Card>
    ))}
  </div>
);

export function TeacherTable({ searchQuery }: TeacherTableProps) {
  const [teacherToEdit, setTeacherToEdit] = useState<any>(null);
  const [teacherToDelete, setTeacherToDelete] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isLoading, setIsLoading] = useState(true);
  const [teacherId, setTeacherId] = useState("");
  const [teacherModel, showTeacherModel] = useState(false);
  const [teacherData, setTeacherdata] = useState(false);

  const { toast } = useToast();

  const dispatch = useAppDispatch();
  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();
  const { allTeachers, teacherFormdata, loading } = useAppSelector(
    (state) => state.Teacher_user,
  );
  const organizationId = authAdmin
    ? authAdmin?._id
    : authTeacher?.organizationId;

  const {
    mutate: delete_teacher_mutation,
    isPending: teacher_delete_isPaused,
  } = useMutation({
    mutationFn: async (formData) => {
      return await delete_Teacher(formData);
    },
    onSuccess: (data) => {
      setTeacherId("");
      setTeacherdata(true);
      showTeacherModel(false);

      toast({
        title: "Success",
        description: data?.massage || "Teacher deleted successfully",
        duration: 3000,
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error?.massage || "Something went wrong",
        duration: 3000,
        variant: "destructive",
      });
    },
  });

  const handleDeleteTeacher = (formData: any) => {
    delete_teacher_mutation(formData);
  };

  useEffect(() => {
    const organizationId = authAdmin?._id;
    if (organizationId) {
      setIsLoading(true);
      dispatch(fetch_Teacher_data(organizationId)).finally(() => {
        setTimeout(() => setIsLoading(false), 500);
      });
    }
  }, [
    authAdmin,
    teacherFormdata,
    dispatch,
    teacherData,
    delete_teacher_mutation,
  ]);

  // Filter teachers based on search query
  const filteredTeachers = useMemo(() => {
    if (!allTeachers) return [];
    return allTeachers.filter(
      (teacher) =>
        teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.email.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [allTeachers, searchQuery]);

  // Pagination logic
  const totalPages = Math.ceil(filteredTeachers.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentTeachers = filteredTeachers.slice(startIndex, endIndex);

  // Reset to first page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Reset to first page when page size changes
  useEffect(() => {
    setCurrentPage(1);
  }, [pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (newPageSize: string) => {
    setPageSize(Number(newPageSize));
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  // Mobile card view for each teacher
  const TeacherCard = ({ teacher }: { teacher: any }) => (
    <Card className="p-4 mb-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage
              src={teacher.avatarImge || "/placeholder.svg"}
              alt={teacher.name}
            />
            <AvatarFallback>
              {teacher.name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{teacher.name}</p>
            <p className="text-sm text-muted-foreground">{teacher.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs">
                {teacher.role.role}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {teacher.department}
              </Badge>
            </div>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">Open menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/teachers/${teacher._id}`}>
                <Eye className="mr-2 h-4 w-4" />
                View Profile
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => setTeacherToDelete(teacher)}
              className="text-red-600 focus:text-red-600"
            >
              <Trash className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Card>
  );

  console.log("organizationId", organizationId, "teacherId", teacherId);

  useEffect(() => {
    if (organizationId && teacherId) {
      handleDeleteTeacher({
        organozationId: organizationId,
        teacherId: teacherId,
      });
    }
  }, [organizationId, teacherId]);

  // Show loading skeleton
  if (isLoading || loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
        <TableSkeleton />
        <CardSkeleton />
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-48" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Page size selector and results info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Show</span>
          <Select
            value={pageSize.toString()}
            onValueChange={handlePageSizeChange}
          >
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-muted-foreground">entries</span>
        </div>
        <div className="text-sm text-muted-foreground">
          Showing {startIndex + 1} to{" "}
          {Math.min(endIndex, filteredTeachers.length)} of{" "}
          {filteredTeachers.length} entries
        </div>
      </div>

      {/* Mobile view - cards */}
      <div className="md:hidden space-y-4">
        {currentTeachers.map((teacher) => (
          <TeacherCard key={teacher._id} teacher={teacher} />
        ))}
        {filteredTeachers.length === 0 && (
          <div className="text-center p-8 text-muted-foreground">
            No teachers found matching your search.
          </div>
        )}
      </div>

      {/* Desktop view - table */}
      <div className="hidden md:block rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Teacher</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Joined Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentTeachers.map((teacher) => (
              <TableRow key={teacher._id} className="hover:bg-muted/50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={teacher?.avatarImge || "/placeholder.svg"}
                        alt={teacher?.name}
                      />
                      <AvatarFallback>
                        {teacher.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{teacher?.name}</p>
                      <Badge variant="outline" className="mt-1">
                        {teacher.role.role}
                      </Badge>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{teacher.email}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{teacher.department}</Badge>
                </TableCell>
                <TableCell>
                  {new Date(teacher.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/teachers/${teacher._id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Profile
                        </Link>
                      </DropdownMenuItem>
                      {/* <DropdownMenuItem onClick={() => setTeacherToEdit(teacher)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem> */}

                      <DropdownMenuItem
                        onClick={() => {
                          (setTeacherToDelete(teacher), showTeacherModel(true));
                        }}
                        className="text-red-600 focus:text-red-600"
                      >
                        <Trash className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {filteredTeachers.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No teachers found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {filteredTeachers.length > 0 && totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            {/* Page numbers */}
            <div className="hidden sm:flex items-center gap-1">
              {getPageNumbers().map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(page)}
                  className="w-8 h-8 p-0"
                >
                  {page}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {teacherToEdit && (
        <EditTeacherModal
          teacher={teacherToEdit}
          isOpen={!!teacherToEdit}
          onClose={() => setTeacherToEdit(null)}
        />
      )}

      {teacherModel && (
        <DeleteTeacherModal
          teacher={teacherToDelete}
          isOpen={!!teacherToDelete}
          setTeacherId={setTeacherId}
          teacher_delete_isPaused={teacher_delete_isPaused}
          onClose={() => setTeacherToDelete(null)}
        />
      )}
    </div>
  );
}
