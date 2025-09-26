import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

const activities = [
  {
    id: 1,
    student: "Emily Johnson",
    action: "marked present",
    time: "10 minutes ago",
    status: "present",
    avatar: "EJ",
  },
  {
    id: 2,
    student: "Michael Smith",
    action: "marked absent",
    time: "25 minutes ago",
    status: "absent",
    avatar: "MS",
  },
  {
    id: 3,
    student: "Sarah Williams",
    action: "marked late",
    time: "42 minutes ago",
    status: "late",
    avatar: "SW",
  },
  {
    id: 4,
    student: "David Brown",
    action: "marked present",
    time: "1 hour ago",
    status: "present",
    avatar: "DB",
  },
  {
    id: 5,
    student: "Jessica Davis",
    action: "marked absent",
    time: "1 hour ago",
    status: "absent",
    avatar: "JD",
  },
];

export function RecentActivity() {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src={`/placeholder.svg?text=${activity.avatar}`} />
            <AvatarFallback>{activity.avatar}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">
              {activity.student}{" "}
              <span className="text-muted-foreground">
                was {activity.action}
              </span>
            </p>
            <p className="flex items-center text-xs text-muted-foreground">
              <Clock className="mr-1 h-3 w-3" />
              {activity.time}
            </p>
          </div>
          <div>
            {activity.status === "present" && (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            )}
            {activity.status === "absent" && (
              <XCircle className="h-5 w-5 text-red-500" />
            )}
            {activity.status === "late" && (
              <Clock className="h-5 w-5 text-amber-500" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
