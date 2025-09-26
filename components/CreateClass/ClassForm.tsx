"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { X, Plus, Loader2 } from "lucide-react";
import { ClassData } from "./ClassHome";
import {
  create_Class,
  update_class_and_section,
} from "../ApiServices/AllApiServices";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
interface ClassFormProps {
  initialData?: ClassData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  refetchallclassess: () => void;
}

export function ClassForm({
  initialData,
  onSubmit,
  onCancel,
  refetchallclassess,
}: ClassFormProps) {
  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();

  const organizationId = authAdmin
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;
  const [formData, setFormData] = useState({
    className: "",
    organisationId: organizationId,
    sectionName: [] as string[],
  });
  const [newSection, setNewSection] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { toast } = useToast();

  const { mutate: create_class_Mutation, isPending: create_class_isPending } =
    useMutation({
      mutationFn: async (formdata: any) => await create_Class(formdata),
      onSuccess: (data) => {
        refetchallclassess();
        onCancel();
        toast({
          title: "Login successful",
          description: data.message || "Class created Successfully",
          variant: "default",
        });
      },
      onError: (error) => {
        toast({
          title: "Login failed",
          description:
            error.response?.data?.message || "during the errror class creation",
          variant: "destructive",
        });
      },
    });

  const {
    mutate: update_class_and_section_Mutation,
    isPending: update_class_and_section_isPending,
  } = useMutation({
    mutationFn: async (formdata: any) =>
      await update_class_and_section(formdata),
    onSuccess: (data) => {
      refetchallclassess();
      onCancel();
      toast({
        title: "Login successful",
        description: data.message || "Class updated Successfully",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Login failed",
        description:
          error.response?.data?.message || "during the errror class update",
        variant: "destructive",
      });
    },
  });

  const handleclasssubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    initialData
      ? update_class_and_section_Mutation(formData)
      : create_class_Mutation(formData);
  };

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const addSection = () => {
    if (
      newSection.trim() &&
      !formData.sectionName.includes(newSection.trim().toUpperCase())
    ) {
      setFormData({
        ...formData,
        sectionName: [...formData.sectionName, newSection.trim().toUpperCase()],
      });
      setNewSection("");
      if (errors.sectionName) {
        setErrors({ ...errors, sectionName: "" });
      }
    }
  };

  const removeSection = (section: string) => {
    setFormData({
      ...formData,
      sectionName: formData.sectionName.filter((s) => s !== section),
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSection();
    }
  };

  return (
    <form onSubmit={handleclasssubmit} className="space-y-6">
      {/* Class Name */}
      <div className="space-y-2">
        <Label htmlFor="className">Class Name</Label>
        <Input
          id="className"
          value={formData.className}
          onChange={(e) => {
            setFormData({ ...formData, className: e.target.value });
            if (errors.className) setErrors({ ...errors, className: "" });
          }}
          placeholder="e.g., 5th, 10th, 12th"
          className={errors.className ? "border-red-500" : ""}
        />
        {errors.className && (
          <p className="text-sm text-red-500">{errors.className}</p>
        )}
      </div>

      {/* Sections */}
      <div className="space-y-2">
        <Label>Sections</Label>

        {/* Add Section Input */}
        <div className="flex gap-2">
          <Input
            value={newSection}
            onChange={(e) => setNewSection(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add section (e.g., A, B, C)"
            className="flex-1"
          />
          <Button type="button" onClick={addSection} size="sm">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Current Sections */}
        {formData.sectionName.length > 0 && (
          <Card>
            <CardContent className="pt-4">
              <div className="flex flex-wrap gap-2">
                {formData.sectionName.map((section) => (
                  <Badge
                    key={section}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {section}
                    <button
                      type="button"
                      onClick={() => removeSection(section)}
                      className="ml-1 hover:bg-destructive hover:text-destructive-foreground rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {errors.sectionName && (
          <p className="text-sm text-red-500">{errors.sectionName}</p>
        )}
      </div>

      {/* Form Actions */}
      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          {create_class_isPending ||
            (update_class_and_section_isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ))}
          {initialData ? "Update Class" : "Create Class"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
