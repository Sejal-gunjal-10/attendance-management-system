"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Trash2, AlertTriangle, Users, XCircle } from "lucide-react";

interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  class: string;
  avatar?: string;
}

interface StudentDeleteModalProps {
  open: boolean;
  onClose: () => void;
  isLoadingDeleteBulkStudents?: boolean;
  handleDeleteBulkStudents: () => void;
  refetchAllStudents: () => void;
  studentIds: string[];
  students?: Student[]; // Added to show student details
}

export default function StudentDeleteModal({
  open,
  onClose,
  isLoadingDeleteBulkStudents,
  handleDeleteBulkStudents,
  studentIds,

  students = [],
}: StudentDeleteModalProps) {
  const studentCount = studentIds?.length || 0;
  const isMultiple = studentCount > 1;

  // Get student details for the ones being deleted
  const studentsToDelete = students.filter((student) =>
    studentIds?.includes(student.id),
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <XCircle className="h-6 w-6" />
            Delete {isMultiple ? "Students" : "Student"}
          </DialogTitle>
          <DialogDescription>
            You are about to permanently delete{" "}
            {isMultiple ? "multiple students" : "a student"}. This action cannot
            be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Student Count Highlight */}
          <div className="flex items-center justify-center p-4 bg-destructive/10 rounded-lg border border-destructive/20">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="h-5 w-5 text-destructive" />
                <Badge variant="destructive" className="text-lg px-3 py-1">
                  {studentCount} Student{isMultiple ? "s" : ""}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {isMultiple
                  ? "will be permanently deleted"
                  : "will be permanently deleted"}
              </p>
            </div>
          </div>

          {/* Students List */}
          {studentsToDelete.length > 0 && (
            <div className="max-h-32 overflow-y-auto space-y-2 p-3 bg-muted/30 rounded-lg">
              <p className="text-sm font-medium text-destructive mb-2">
                Students to be deleted:
              </p>
              {studentsToDelete.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center gap-2 p-2 bg-background rounded border"
                >
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={student.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-xs">
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {student.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {student.rollNumber} • {student.class}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Separator />

          {/* Warning Alert */}
          <Alert className="border-destructive bg-destructive/5">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <AlertDescription className="text-destructive font-medium">
              <div className="space-y-2">
                <p className="font-semibold">⚠️ PERMANENT DELETION WARNING</p>
                <p className="text-sm">
                  Once deleted,{" "}
                  <span className="font-bold underline">
                    ALL student data will be PERMANENTLY LOST
                  </span>{" "}
                  including:
                </p>
                <ul className="text-sm list-disc list-inside space-y-1 ml-2">
                  <li>Academic records & grades</li>
                  <li>Attendance history</li>
                  <li>Personal information</li>
                  <li>All associated documents</li>
                </ul>
                <p className="text-sm font-bold bg-destructive/20 p-2 rounded mt-2">
                  🚫 This data CANNOT be recovered after deletion!
                </p>
              </div>
            </AlertDescription>
          </Alert>
        </div>

        <DialogFooter className="gap-2 pt-4">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoadingDeleteBulkStudents}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDeleteBulkStudents}
            disabled={isLoadingDeleteBulkStudents}
            className="bg-destructive hover:bg-destructive/90"
          >
            {isLoadingDeleteBulkStudents ? (
              <>
                <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4 mr-2" />
                Yes, Delete {studentCount} Student{isMultiple ? "s" : ""}{" "}
                Permanently
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
