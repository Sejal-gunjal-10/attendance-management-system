"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";

interface EditTeacherModalProps {
  teacher: any;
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

export function EditTeacherModal({
  teacher,
  isOpen,
  onClose,
}: EditTeacherModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  console.log("teacher111", teacher);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    avatarImage: null as File | null,
    backgroundImage: null as File | null,
    permissions: [] as string[],
  });

  useEffect(() => {
    if (teacher) {
      setFormData({
        name: teacher.name || "",
        email: teacher.email || "",
        avatarImage: null,
        backgroundImage: null,
        permissions:
          teacher.customPermissions?.map((p: any) => p._id || p) || [],
      });
    }
  }, [teacher]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "avatarImage" | "backgroundImage",
  ) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.files?.[0] || null,
      }));
    }
  };

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      permissions: checked
        ? [...prev.permissions, permissionId]
        : prev.permissions.filter((id) => id !== permissionId),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Teacher</DialogTitle>
            <DialogDescription>
              Update teacher information and permissions.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="avatarImage" className="text-right">
                Profile Image
              </Label>
              <div className="col-span-3 flex items-center gap-2">
                <Input
                  id="avatarImage"
                  name="avatarImage"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, "avatarImage")}
                />
                {teacher.avatarImge && (
                  <div className="h-10 w-10 rounded-full overflow-hidden">
                    <img
                      src={teacher.avatarImge || "/placeholder.svg"}
                      alt="Current avatar"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="backgroundImage" className="text-right">
                Cover Image
              </Label>
              <Input
                id="backgroundImage"
                name="backgroundImage"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, "backgroundImage")}
                className="col-span-3"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              <Label className="text-right pt-2">Permissions</Label>
              <div className="col-span-3 space-y-2">
                {availablePermissions.map((permission) => (
                  <div
                    key={permission.id}
                    className="flex items-center space-x-2"
                  >
                    <Checkbox
                      id={permission.id}
                      checked={formData.permissions.includes(permission.id)}
                      onCheckedChange={(checked) =>
                        handlePermissionChange(
                          permission.id,
                          checked as boolean,
                        )
                      }
                    />
                    <Label
                      htmlFor={permission.id}
                      className="text-sm font-normal"
                    >
                      {permission.description}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Teacher"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
