import {
  BarChart3,
  BookOpen,
  Calendar,
  ClipboardList,
  QrCode,
  Users,
  X,
} from "lucide-react";

const navigationRoutes = [
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "Students", href: "/students", icon: Users },
  { name: "teachers", href: "/teachers", icon: Users },
  { name: "Attendance", href: "/attendance", icon: ClipboardList },
  { name: "QR Attendance", href: "/qr-attendance", icon: QrCode },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "Reports", href: "/reports", icon: BookOpen },
];

export default navigationRoutes;
