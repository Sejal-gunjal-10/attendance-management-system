"use client";

import { useState } from "react";
import { ClassList } from "./ClassList";
import { ClassForm } from "./ClassForm";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { get_All_Classes } from "../ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";

// Mock data for demonstration
const initialClasses = [
  {
    classId: "6846ed970c22d18de990fd03",
    organizationId: "683f1e37326f97c29882f9c7",
    className: "3rd",
    sectionName: ["C"],
  },
  {
    classId: "6846ed970c22d18de990fd04",
    organizationId: "683f1e37326f97c29882f9c7",
    className: "5th",
    sectionName: ["A", "B"],
  },
  {
    classId: "6846ed970c22d18de990fd05",
    organizationId: "683f1e37326f97c29882f9c7",
    className: "10th",
    sectionName: ["A", "B", "C"],
  },

  {
    classId: "6846ed970c22d18de990fd06",
    organizationId: "683f1e37326f97c29882f9c7",
    className: "11th",
    sectionName: ["A", "B", "C"],
  },
];

export type ClassData = {
  classId?: string;
  organizationId: string;
  className: string;
  sectionName: string[];
};

export default function ClassHome() {
  const [classes, setClasses] = useState<ClassData[]>(initialClasses);
  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState<ClassData | null>(null);

  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();

  const organizationId = authAdmin?._id || authTeacher?.organizationId?._id;

  const handleCreate = (classData: Omit<ClassData, "classId">) => {
    const newClass: ClassData = {
      ...classData,
      classId: `class_${Date.now()}`, // Generate mock ID
    };
    setClasses([...classes, newClass]);
    setShowForm(false);
  };

  const { data: getclassess, refetch: refetchallclassess } = useQuery({
    queryKey: ["getAllClasses"],
    queryFn: async () => await get_All_Classes(organizationId),
    enabled: !!organizationId,
  });

  const handleUpdate = (classData: ClassData) => {
    setClasses(
      classes.map((cls) =>
        cls.classId === classData.classId ? classData : cls,
      ),
    );
    setEditingClass(null);
  };

  const handleDelete = (classId: string) => {
    setClasses(classes.filter((cls) => cls.classId !== classId));
  };

  const handleEdit = (classData: ClassData) => {
    setEditingClass({
      classId: classData?._id || "",
      organizationId: classData?.organizationId || "",
      className: classData?.className || "",
      sectionName: classData?.sectionName.map((s) => s),
    });
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingClass(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full p-6 space-y-6">
        {/* Header */}
        <div className="w-full flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Class Management
            </h1>
            <p className="text-muted-foreground">
              Manage your organization's classes and sections
            </p>
          </div>
        </div>

        {/* Main Content */}
        {showForm ? (
          <Card>
            <CardHeader>
              <CardTitle>
                {editingClass ? "Edit Class" : "Add New Class"}
              </CardTitle>
              <CardDescription>
                {editingClass
                  ? "Update the class information below"
                  : "Fill in the details to create a new class"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ClassForm
                initialData={editingClass}
                onSubmit={editingClass ? handleUpdate : handleCreate}
                onCancel={handleCancelForm}
                refetchallclassess={refetchallclassess}
              />
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4 w-full">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Classes</h2>
                <p className="text-muted-foreground">
                  Total: {classes.length} classes
                </p>
              </div>
              <Button onClick={() => setShowForm(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Class
              </Button>
            </div>

            <ClassList
              classes={getclassess?.data}
              onEdit={handleEdit}
              onDelete={handleDelete}
              refetchallclassess={refetchallclassess}
            />
          </div>
        )}
      </div>
    </div>
  );
}
