"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function AttendanceReports({
  studentProfileData,
  handlechangeprofile,
  handleSubmit,
  setNewPassword,
  newPassword,
  isUpdating,
}: any) {
  const [isEditing, setIsEditing] = useState(false);

  console.log("studentProfileData", studentProfileData);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold mb-4">Profile Settings</h3>
            <div className="flex items-center space-x-2">
              <Label htmlFor="edit-mode" className="text-sm">
                Edit Mode
              </Label>
              <Switch
                id="edit-mode"
                checked={isEditing}
                onCheckedChange={(checked) => setIsEditing(checked)}
              />
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">First Name</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    onChange={handlechangeprofile}
                    defaultValue={studentProfileData?.firstName}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    onChange={handlechangeprofile}
                    defaultValue={studentProfileData?.lastName}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    defaultValue={studentProfileData?.email}
                    type="email"
                    onChange={handlechangeprofile}
                    name="email"
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    defaultValue={studentProfileData?.phoneNumber}
                    onChange={handlechangeprofile}
                    type="phoneNumber"
                    name="phoneNumber"
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="Class">Class</Label>
                  <Input
                    id="Class"
                    defaultValue={studentProfileData?.Class}
                    type="Class"
                    name="Class"
                    disabled
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fatherEmail">fatherEmail</Label>
                  <Input
                    id="fatherEmail"
                    defaultValue={studentProfileData?.fatherEmail}
                    type="fatherEmail"
                    onChange={handlechangeprofile}
                    name="fatherEmail"
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input
                    id="organization"
                    name="organizationName"
                    onChange={handlechangeprofile}
                    defaultValue={studentProfileData?.organizationName}
                    disabled
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    name="role"
                    defaultValue={studentProfileData?.role}
                    disabled
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2">Password</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input
                      id="current-password"
                      type="password"
                      name="password"
                      onChange={handlechangeprofile}
                      defaultValue={studentProfileData?.password}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input
                      id="new-password"
                      name="newpassword"
                      onChange={(e) => setNewPassword(e.target.value)}
                      defaultValue={newPassword}
                      type="password"
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </div>

              <div
                // onClick={handle_Submit_Update_Admin_Profile}
                className="flex justify-end"
              >
                {/* <Button disabled={!isEditing}>Save Changes</Button> */}
                <Button disabled={!isEditing} type="submit">
                  {isUpdating ? (
                    <>
                      <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Updating...
                    </>
                  ) : (
                    <>Save Changes</>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
