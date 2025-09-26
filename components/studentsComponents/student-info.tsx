import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Download,
  Mail,
  MapPin,
  Phone,
  QrCode,
  School,
  User,
  UserCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface StudentInfoProps {
  studentData: {
    firstName: string;
    lastName: string;
    email: string;
    role: {
      role: string;
    };
    RollNo: string;
    Class: string;
    Section: string;
    phoneNumber: string;
    fatherEmail: string;
    barcode: string;
    avatarImge: string;
    backgroundImage: string;
  };
}

import { useAuthStudent } from "@/lib/AuthUsers/AuthStudents";

export function StudentInfo({ studentData }: StudentInfoProps) {
  const { authStudent } = useAuthStudent();

  console.log("authStudent", authStudent);

  console.log("studentData", studentData);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCircle className="h-5 w-5 text-primary" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">Full Name:</div>
            <div className="font-semibold">{`${studentData?.firstName} ${studentData?.lastName}`}</div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">Email:</div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <a
                href={`mailto:${studentData?.email}`}
                className="text-primary hover:underline"
              >
                {studentData?.email}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">Phone:</div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <a
                href={`tel:${studentData?.phoneNumber}`}
                className="hover:underline"
              >
                {studentData?.phoneNumber}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">
              Parent Email:
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <a
                href={`mailto:${studentData?.fatherEmail}`}
                className="text-primary hover:underline"
              >
                {studentData?.fatherEmail}
              </a>
            </div>
          </div>
          {/* <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">Address:</div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>123 School Lane, Education City</span>
            </div>
          </div> */}
          {/* <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">Date of Birth:</div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>January 15, 2007</span>
            </div>
          </div> */}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <School className="h-5 w-5 text-primary" />
            Academic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">Role:</div>
            <div>
              <Badge
                variant="outline"
                className="bg-blue-50 dark:bg-blue-950/20"
              >
                {studentData?.role?.role}
              </Badge>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">Class:</div>
            <div>{studentData?.Class}</div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">
              Roll Number:
            </div>
            <div className="font-semibold">{studentData?.RollNo}</div>
          </div>
          {studentData?.Section && (
            <div className="grid grid-cols-[1fr_2fr] gap-2">
              <div className="font-medium text-muted-foreground">Section:</div>
              <div>{studentData?.Section}</div>
            </div>
          )}
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">
              Admission Date:
            </div>
            <div>April 5, 2023</div>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <div className="font-medium text-muted-foreground">
              Academic Year:
            </div>
            <div>2024-2025</div>
          </div>
          <div className="mt-4">
            <div className="mb-2 font-medium text-muted-foreground">
              Student ID Card:
            </div>
            <div className="flex items-center justify-between">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <QrCode className="h-4 w-4" />
                    View Barcode
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Student ID Barcode</DialogTitle>
                    <DialogDescription>
                      Scan this barcode for attendance and identification
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col items-center justify-center p-4">
                    <img
                      src={studentData?.barcode || "/placeholder.svg"}
                      alt="Student Barcode"
                      className="h-48"
                    />
                    <div className="mt-4 text-center">
                      <div className="text-lg font-bold">{`${studentData?.firstName} ${studentData?.lastName}`}</div>
                      <div className="text-sm text-muted-foreground">{`${studentData?.Class} | Roll No: ${studentData?.RollNo}`}</div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
