"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { delete_particular_class } from "../ApiServices/AllApiServices";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Edit, Trash2, Search, GraduationCap } from "lucide-react";
import { ClassData } from "./ClassHome";
import { useMutation } from "@tanstack/react-query";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
interface ClassListProps {
  classes: ClassData[];
  onEdit: (classData: ClassData) => void;
  onDelete: (classId: string) => void;
  refetchallclassess: () => void;
}

export function ClassList({
  classes,
  onEdit,
  onDelete,
  refetchallclassess,
}: ClassListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModel, setShowDeleteModel] = useState(false);

  const { toast } = useToast();

  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();

  const organizationId = authAdmin
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;

  const filteredClasses = classes?.filter(
    (cls) =>
      cls.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.sectionName.some((section) =>
        section.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );

  // useEffect(()=>{
  //    if (classes?.length === 0) {
  //   return (
  //     <Card>
  //       <CardContent className="flex flex-col items-center justify-center py-12">
  //         <GraduationCap className="h-12 w-12 text-muted-foreground mb-4" />
  //         <h3 className="text-lg font-semibold mb-2">No classes found</h3>
  //         <p className="text-muted-foreground text-center">Get started by creating your first class</p>
  //       </CardContent>
  //     </Card>
  //   )
  // }
  // },[classes])

  const { mutate: delete_mutation, isPending: delete_isPending } = useMutation({
    mutationFn: async (classId) =>
      await delete_particular_class(classId, organizationId),
    onSuccess: () => {
      refetchallclassess();
      setShowDeleteModel(false);
      toast({
        title: "Class Deleted",
        description: "Class deleted successfully",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error?.response?.data?.message,
        variant: "destructive",
      });
    },
  });

  const handle_delete_Mutation = (classId: any) => {
    setShowDeleteModel(true);
    delete_mutation(classId);
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search classes or sections..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Classes Grid */}
      <div className="w-full grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredClasses?.map((classData) => (
          <Card
            key={classData.classId}
            className="hover:shadow-md transition-shadow"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">
                  Class {classData?.className}
                </CardTitle>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(classData)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>

                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Class</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete Class{" "}
                          {classData?.className}? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() =>
                            handle_delete_Mutation(classData?.className)
                          }
                          className="bg-red-600 hover:bg-red-700"
                        >
                          {delete_isPending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          ) : (
                            "Delete"
                          )}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Sections:</p>
                <div className="flex flex-wrap gap-1">
                  {classData.sectionName.map((section) => (
                    <Badge key={section} variant="outline">
                      {section}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClasses?.length === 0 && searchTerm && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <Search className="h-8 w-8 text-muted-foreground mb-2" />
            <p className="text-muted-foreground">
              No classes found matching "{searchTerm}"
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
