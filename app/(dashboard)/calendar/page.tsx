// "use client";

// import type React from "react";
// import { useEffect, useState } from "react";
// import {
//   CalendarIcon,
//   ChevronLeft,
//   ChevronRight,
//   Download,
//   Plus,
//   Trash2,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Badge } from "@/components/ui/badge";
// import { useMutation } from "@tanstack/react-query";
// import { useAppDispatch, useAppSelector } from "@/lib/store";
// import axios from "axios";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { setFormData, clearevent } from "@/components/AllSlices/EventSlice";
// import { setGetAllEvents } from "@/components/AllSlices/AllStudentSlice";
// import { ApiServices } from "@/components/ApiServices/ApiServices";
// import { useToast } from "@/hooks/use-toast";
// import useGetAllEvent from "@/hooks/useGetAllEvent";
// import { upload_Holidays } from "@/components/ApiServices/AllApiServices";
// import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
// import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
// import { set } from "date-fns";

// // Sample events data
// const events = [
//   {
//     id: 1,
//     title: "Class 10-A Mathematics",
//     date: new Date(2025, 2, 3), // March 3, 2025
//     time: "09:00 AM - 10:30 AM",
//     type: "class",
//     attendance: 92,
//   },
//   {
//     id: 2,
//     title: "Class 9-B Science",
//     date: new Date(2025, 2, 3), // March 3, 2025
//     time: "11:00 AM - 12:30 PM",
//     type: "class",
//     attendance: 88,
//   },
//   {
//     id: 3,
//     title: "Class 11-A English",
//     date: new Date(2025, 2, 3), // March 3, 2025
//     time: "01:30 PM - 03:00 PM",
//     type: "class",
//     attendance: 90,
//   },
//   {
//     id: 4,
//     title: "Parent-Teacher Meeting",
//     date: new Date(2025, 2, 5), // March 5, 2025
//     time: "04:00 PM - 06:00 PM",
//     type: "meeting",
//     attendance: null,
//   },
//   {
//     id: 5,
//     title: "School Assembly",
//     date: new Date(2025, 2, 7), // March 7, 2025
//     time: "08:30 AM - 09:30 AM",
//     type: "event",
//     attendance: null,
//   },
//   {
//     id: 6,
//     title: "Science Exhibition",
//     date: new Date(2025, 2, 10), // March 10, 2025
//     time: "10:00 AM - 02:00 PM",
//     type: "event",
//     attendance: null,
//   },
//   {
//     id: 7,
//     title: "Class 12-C Computer Science",
//     date: new Date(2025, 2, 12), // March 12, 2025
//     time: "09:00 AM - 10:30 AM",
//     type: "class",
//     attendance: 95,
//   },
//   {
//     id: 8,
//     title: "Annual Sports Day",
//     date: new Date(2025, 2, 15), // March 15, 2025
//     time: "09:00 AM - 04:00 PM",
//     type: "event",
//     attendance: null,
//   },
// ];

// // Helper function to format date
// const formatDate = (date: Date) => {
//   return date.toLocaleDateString("en-US", {
//     weekday: "long",
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//   });
// };

// export default function CalendarPage() {
//   const [date, setDate] = useState<Date>(new Date());
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());
//   const [isAddEventOpen, setIsAddEventOpen] = useState(false);
//   const [isAddHolidayOpen, setIsAddHolidayOpen] = useState(false);
//   const [selectedView, setSelectedView] = useState("month");
//   const dispatch = useAppDispatch();
//   const { formData } = useAppSelector((state) => state.event);

//   const {authAdmin} = useAuthAdmin();

//   const {authTeacher} = useAuthTeacher();

//   console.log("authTeacher",authTeacher)

//   const organizationId = authAdmin?._id ? authAdmin._id : authTeacher?.organizationId?._id

//   console.log("org id",organizationId)

//   // Holiday form state
//   const [holidayFormData, setHolidayFormData] = useState({
//     holodays: [] as string[],
//     organizationId: organizationId,
//     holidayName: "",
//   });

//   useEffect(()=>{
//     setHolidayFormData({
//       ...holidayFormData,
//       organizationId: organizationId
//     })
//   },[organizationId])

//   const [currentDate, setCurrentDate] = useState("");

//   const { data: getAllevents, isLoading, refetch } = useGetAllEvent();
//   const { GetAllEvents } = useAppSelector((state) => state.AllStudent);

//   const { toast } = useToast();

//   const {mutate:holidayMutation} = useMutation({
//       mutationFn: async(formData)=> await upload_Holidays(formData),
//       onSuccess: () => {
//         refetch();
//         toast({
//           title: "✅ Success",
//           description: "Holiday added successfully",
//           variant:"default"
//         });
//         setIsAddHolidayOpen(false);
//         dispatch(clearevent());
//       },
//       onError: (error) => {
//         toast({
//           title: "Error",
//           description: "Coming to Error",
//           variant:"destructive"
//         });
//       },
//   })

//    const handleUploadHoliday = ()=>{
//       holidayMutation(holidayFormData)
//    }

//   useEffect(() => {
//     if (getAllevents) {
//       dispatch(setGetAllEvents(getAllevents));
//     }
//   }, [getAllevents, dispatch, refetch]);

//   // Event API
//   const postFormData = (formData: any) => {
//     return axios.post(ApiServices?.create_event, formData);
//   };

//   const { mutate } = useMutation({
//     mutationFn: postFormData,
//     onSuccess: () => {
//       refetch();
//       toast({
//         title: "✅ Success",
//         description: "Event added successfully",
//       });
//       setIsAddEventOpen(false);
//       dispatch(clearevent());
//     },
//     onError: (error) => {
//       toast({
//         title: "Error",
//         description: "Coming to Error",
//       });
//     },
//   });

//   const handleSubmit = () => {
//     mutate(formData);
//     setIsAddEventOpen(false);
//   };

//   // const handleHolidaySubmit = () => {
//   //   if (!holidayFormData.holidayName.trim()) {
//   //     toast({
//   //       title: "Error",
//   //       description: "Please enter a holiday name",
//   //       variant: "destructive",
//   //     });
//   //     return;
//   //   }

//   //   if (holidayFormData.holodays.length === 0) {
//   //     toast({
//   //       title: "Error",
//   //       description: "Please add at least one holiday date",
//   //       variant: "destructive",
//   //     });
//   //     return;
//   //   }

//   //   console.log("Holiday Form Data:", holidayFormData);
//   //   mutateHoliday(holidayFormData);
//   // };

//   // Filter events for the selected date
//   const filteredEvents = events.filter(
//     (event) =>
//       event.date.getDate() === selectedDate.getDate() ||
//       event.date.getMonth() === selectedDate.getMonth() ||
//       event.date.getFullYear() === selectedDate.getFullYear()
//   );

//   // Function to get event type badge
//   const getEventTypeBadge = (type: string) => {
//     switch (type) {
//       case "class":
//         return <Badge className="bg-blue-500">Class</Badge>;
//       case "meeting":
//         return <Badge className="bg-amber-500">Meeting</Badge>;
//       case "event":
//         return <Badge className="bg-green-500">Event</Badge>;
//       default:
//         return null;
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     dispatch(setFormData({ [name]: value }));
//   };

//   const handleHolidayInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setHolidayFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const addDate = () => {
//      setHolidayFormData((prev) => ({
//        ...prev,
//        holodays:  prev.holodays.includes(currentDate) ? prev.holodays : [...prev.holodays, currentDate],
//      }))
//   };

//   const removeDate = (dateToRemove: string) => {
//     setHolidayFormData((prev) => ({
//       ...prev,
//       holodays: prev.holodays.filter((date) => date !== dateToRemove),
//     }));
//   };

//   return (
//     <div className="space-y-8">
//       <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//         <div>
//           <h2 className="text-3xl font-bold tracking-tight">Calendar</h2>
//           <p className="text-muted-foreground">
//             View and manage classes, events, and attendance schedules
//           </p>
//         </div>
//         <div className="flex items-center gap-2">

//           {/* Add Event Dialog */}
//           <Dialog open={isAddEventOpen} onOpenChange={setIsAddEventOpen}>
//             <DialogTrigger asChild>
//               <Button>
//                 <Plus className="h-4 w-4 mr-2" />
//                 Add Event
//               </Button>
//             </DialogTrigger>

//             <DialogContent className="sm:max-w-[525px]">
//               <DialogHeader>
//                 <DialogTitle>Add New Event</DialogTitle>
//                 <DialogDescription>
//                   Create a new event or class in the calendar.
//                 </DialogDescription>
//               </DialogHeader>
//               <div className="grid gap-4 py-4">
//                 <div className="grid gap-2">
//                   <Label htmlFor="event-title">Event Title</Label>
//                   <Input
//                     id="event-title"
//                     placeholder="Enter event title"
//                     name="title"
//                     value={formData?.title}
//                     onChange={handleInputChange}
//                   />
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="grid gap-2">
//                     <Label htmlFor="event-date">Date</Label>
//                     <Input
//                       id="event-date"
//                       type="date"
//                       name="date"
//                       value={formData?.date}
//                       onChange={handleInputChange}
//                     />
//                   </div>
//                   <div className="grid gap-2">
//                     <Label htmlFor="event-type">Event Type</Label>
//                     <Select
//                       defaultValue="class"
//                       onValueChange={(value) => {
//                         handleInputChange({
//                           target: { name: "eventType", value },
//                         });
//                       }}
//                     >
//                       <SelectTrigger id="event-type">
//                         <SelectValue placeholder="Select type" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="class">Class</SelectItem>
//                         <SelectItem value="meeting">Meeting</SelectItem>
//                         <SelectItem value="event">Event</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="grid gap-2">
//                     <Label htmlFor="start-time">Start Time</Label>
//                     <Input
//                       id="start-time"
//                       type="time"
//                       name="startTime"
//                       value={formData?.startTime}
//                       onChange={handleInputChange}
//                     />
//                   </div>
//                   <div className="grid gap-2">
//                     <Label htmlFor="end-time">End Time</Label>
//                     <Input
//                       id="end-time"
//                       type="time"
//                       name="endTime"
//                       value={formData?.endTime}
//                       onChange={handleInputChange}
//                     />
//                   </div>
//                 </div>
//                 <div className="grid gap-2">
//                   <Label htmlFor="event-description">Description</Label>
//                   <Textarea
//                     id="event-description"
//                     placeholder="Enter event description"
//                     name="description"
//                     value={formData?.description}
//                     onChange={handleInputChange}
//                   />
//                 </div>
//               </div>
//               <DialogFooter>
//                 <Button
//                   variant="outline"
//                   onClick={() => setIsAddEventOpen(false)}
//                 >
//                   Cancel
//                 </Button>
//                 <Button type="submit" onClick={handleSubmit}>
//                   Add Event
//                 </Button>
//               </DialogFooter>
//             </DialogContent>
//           </Dialog>

//           {/* Add Holiday Dialog */}
//           <Dialog open={isAddHolidayOpen} onOpenChange={setIsAddHolidayOpen}>
//             <DialogTrigger asChild>
//               <Button variant="outline">
//                 <Plus className="h-4 w-4 mr-2" />
//                 Add Holiday
//               </Button>
//             </DialogTrigger>

//             <DialogContent className="sm:max-w-[525px]">
//               <DialogHeader>
//                 <DialogTitle>Add New Holiday</DialogTitle>
//                 <DialogDescription>
//                   Create a new holiday for your organization.
//                 </DialogDescription>
//               </DialogHeader>
//               <div className="grid gap-4 py-4">
//                 <div className="grid gap-2">
//                   <Label htmlFor="holidayName">Holiday Name</Label>
//                   <Input
//                     id="holidayName"
//                     name="holidayName"
//                     placeholder="Enter holiday name (e.g., Deepawali)"
//                     value={holidayFormData.holidayName}
//                     onChange={handleHolidayInputChange}
//                   />
//                 </div>

//                 <div className="grid gap-2">
//                   <Label>Holiday Dates</Label>
//                   <div className="flex gap-2">
//                     <Input
//                       type="date"
//                       value={currentDate}
//                       onChange={(e) => setCurrentDate(e.target.value)}
//                       className="flex-1"
//                     />
//                     <Button type="button" onClick={addDate} size="sm">
//                       <Plus className="h-4 w-4" />
//                     </Button>
//                   </div>

//                   {holidayFormData.holodays.length > 0 && (
//                     <div className="space-y-2 mt-2">
//                       <Label className="text-sm text-muted-foreground">
//                         Selected Dates:
//                       </Label>
//                       <div className="flex flex-wrap gap-2">
//                         {holidayFormData.holodays.map((date, index) => (
//                           <Badge
//                             key={index}
//                             variant="secondary"
//                             className="flex items-center gap-1"
//                           >
//                             {date}
//                             <Button
//                               type="button"
//                               variant="ghost"
//                               size="sm"
//                               className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
//                               onClick={() => removeDate(date)}
//                             >
//                               <Trash2 className="h-3 w-3" />
//                             </Button>
//                           </Badge>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <DialogFooter>
//                 <Button
//                   variant="outline"
//                   onClick={() => setIsAddHolidayOpen(false)}
//                 >
//                   Cancel
//                 </Button>
//                 <Button type="submit" onClick={handleUploadHoliday}>
//                   Add Holiday
//                 </Button>
//               </DialogFooter>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>

//       <Tabs defaultValue="calendar" className="space-y-4">
//         <TabsList>

//         </TabsList>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <Card className="md:col-span-2 md:row-span-2">
//               <CardHeader>
//                 <CardTitle>Events</CardTitle>
//                 <CardDescription>{formatDate(selectedDate)}</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 {GetAllEvents?.length > 0 ? (
//                   <div className="space-y-4">
//                     {GetAllEvents?.map((event) => (
//                       <div
//                         key={event?._id}
//                         className="flex flex-col space-y-2 rounded-md border p-3"
//                       >
//                         <div className="flex items-center justify-between">
//                           <h3 className="font-medium">{event?.title}</h3>
//                           {getEventTypeBadge(event?.eventType)}
//                         </div>
//                         <div className="flex items-center text-sm text-muted-foreground">
//                           <CalendarIcon className="mr-1 h-4 w-4" />
//                           {`${event?.startTime}-${event?.endTime}`}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-[200px] text-center">
//                     <CalendarIcon className="h-10 w-10 text-muted-foreground mb-2" />
//                     <p className="text-muted-foreground">
//                       No events scheduled for this day
//                     </p>
//                     <Button
//                       variant="outline"
//                       className="mt-4"
//                       onClick={() => setIsAddEventOpen(true)}
//                     >
//                       <Plus className="h-4 w-4 mr-2" />
//                       Add Event
//                     </Button>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>

//              <Card className="md:col-span-2 md:row-span-2">
//               <CardHeader>
//                 <CardTitle>Holidays</CardTitle>
//                 <CardDescription>{formatDate(selectedDate)}</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 {GetAllEvents?.length > 0 ? (
//                   <div className="space-y-4">
//                     {GetAllEvents?.map((event) => (
//                       <div
//                         key={event?._id}
//                         className="flex flex-col space-y-2 rounded-md border p-3"
//                       >
//                         <div className="flex items-center justify-between">
//                           <h3 className="font-medium">{event?.title}</h3>
//                           {getEventTypeBadge(event?.eventType)}
//                         </div>
//                         <div className="flex items-center text-sm text-muted-foreground">
//                           <CalendarIcon className="mr-1 h-4 w-4" />
//                           {`${event?.startTime}-${event?.endTime}`}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-[200px] text-center">
//                     <CalendarIcon className="h-10 w-10 text-muted-foreground mb-2" />
//                     <p className="text-muted-foreground">
//                       No events scheduled for this day
//                     </p>
//                     <Button
//                       variant="outline"
//                       className="mt-4"
//                       onClick={() => setIsAddEventOpen(true)}
//                     >
//                       <Plus className="h-4 w-4 mr-2" />
//                       Add Event
//                     </Button>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </div>
//       </Tabs>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { Plus, Calendar, Edit, Trash2, Building2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { upload_Holiday_new } from "@/components/ApiServices/AllApiServices";
import { useMutation } from "@tanstack/react-query";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import {
  get_All_Holidays,
  delete_Particular_Holidays,
  UpdateHolidays,
} from "@/components/ApiServices/AllApiServices";
import { useQuery } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
// import { ModeToggle } from "@/components/mode-toggle"
import { Checkbox } from "@/components/ui/checkbox";

interface Holiday {
  id: string;
  name: string;
  date: string | Array<{ date: string; name: string }>;
  type: "organization" | "common";
  organizationId?: string;
  isCommonHoliday?: boolean;
}

export default function HolidayManagement() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingHoliday, setEditingHoliday] = useState<Holiday | null>(null);

  const [newHoliday, setNewHoliday] = useState({
    name: "",
    holidays: [""],
    holidaysDates: [""],
    isCommonHoliday: false,
  });

  const { authAdmin } = useAuthAdmin();
  const { authTeacher } = useAuthTeacher();
  const [activeTab, setActiveTab] = useState("organization");
  const { toast } = useToast();

  const organizationId = authAdmin
    ? authAdmin._id
    : authTeacher?.organizationId?._id;

  const { data: allHolidaysData, refetch: refetchHolidays } = useQuery({
    queryKey: ["allHolidays"],
    queryFn: async () => await get_All_Holidays(),
    enabled: !!organizationId,
  });

  const formatDate = (
    dateString: string | Array<{ date: string; name: string }>,
  ) => {
    if (Array.isArray(dateString)) {
      return dateString
        .map(
          (item) =>
            `${item.name}: ${new Date(item.date).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}`,
        )
        .join(", ");
    }
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const { mutate: upload_Holiday_Mutation, isPending: isPending_Holiday } =
    useMutation({
      mutationFn: async (formdata: any) => await upload_Holiday_new(formdata),
      onSuccess: () => {
        toast({
          title: "✅ Success",
          description: "Holiday added successfully",
          variant: "default",
        });
        refetchHolidays();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error?.response?.data?.message || "Something went wrong",
          variant: "destructive",
        });
      },
    });

  const { mutate: delete_holiday_Mutation } = useMutation({
    mutationFn: async (holidayId: string) =>
      await delete_Particular_Holidays(organizationId, holidayId),
    onSuccess: () => {
      refetchHolidays();
      toast({
        title: "✅ Success",
        description: "Holiday deleted successfully",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error?.response?.data?.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handleDeleteHoliday = (holidayId: string) => {
    delete_holiday_Mutation(holidayId);
  };

  const handle_Submit_Holiday = () => {
    const newData = {
      holidaysDates: newHoliday.holidaysDates,
      holidays: newHoliday.holidays,
      organizationId: organizationId,
    };

    const withCommonData = {
      holidaysDates: newHoliday.holidaysDates,
      commonHolidays: newHoliday.name,
      organizationId: organizationId,
    };

    if (newHoliday.isCommonHoliday) {
      upload_Holiday_Mutation(withCommonData);
    } else {
      upload_Holiday_Mutation(newData);
    }
  };

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const {
    mutate: update_Holiday_Mutation,
    isPending: update_Holiday_Mutation_isPending,
  } = useMutation({
    mutationFn: async (formData: any) => await UpdateHolidays(formData),
    onSuccess: (data) => {
      refetchHolidays();
      setIsEditDialogOpen(false);
      toast({
        title: "Success",
        description: "Holiday updated successfully",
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

  const handleUpdateHoliday = () => {
    update_Holiday_Mutation(editingHoliday);
  };

  const openEditDialog = (holiday: Holiday) => {
    setEditingHoliday({ ...holiday });
    setIsEditDialogOpen(true);
  };

  const HolidayCard = ({ holiday }: { holiday: Holiday }) => (
    <Card className="group hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">{holiday?.holidayName}</h3>
              <p className="text-xs text-muted-foreground">
                {formatDate(holiday?.holidayDate)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openEditDialog(holiday)}
              className="h-8 w-8 p-0"
            >
              <Edit className="h-3 w-3" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Holiday</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete "{holiday.name}"? This
                    action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => handleDeleteHoliday(holiday?._id)}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Holiday Management
              </h1>
              <p className="text-muted-foreground mt-2">
                Manage organization and common holidays
              </p>
            </div>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-6"
          >
            <TabsContent value="organization" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Building2 className="h-5 w-5" />
                        Organization Holidays
                      </CardTitle>
                      <CardDescription>
                        Holidays specific to your organization
                      </CardDescription>
                    </div>
                    <Dialog
                      open={isAddDialogOpen}
                      onOpenChange={setIsAddDialogOpen}
                    >
                      <DialogTrigger asChild>
                        <Button className="flex items-center gap-2">
                          <Plus className="h-4 w-4" />
                          Add Holiday
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>
                            Add New{" "}
                            {activeTab === "organization"
                              ? "Organization"
                              : "Common"}{" "}
                            Holiday
                          </DialogTitle>
                          <DialogDescription>
                            Add a new{" "}
                            {activeTab === "organization"
                              ? "organization"
                              : "common"}{" "}
                            holiday
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          {/* Dates Section - Always First */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <Label>Select Dates</Label>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  setNewHoliday((prev) => ({
                                    ...prev,
                                    holidaysDates: [...prev.holidaysDates, ""],
                                  }))
                                }
                              >
                                <Plus className="h-4 w-4 mr-1" /> Add Date
                              </Button>
                            </div>
                            {newHoliday.holidaysDates.map((date, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2"
                              >
                                <Input
                                  type="date"
                                  value={date}
                                  onChange={(e) => {
                                    const newDates = [
                                      ...newHoliday.holidaysDates,
                                    ];
                                    newDates[index] = e.target.value;
                                    setNewHoliday((prev) => ({
                                      ...prev,
                                      holidaysDates: newDates,
                                    }));
                                  }}
                                />
                                {newHoliday.holidaysDates.length > 1 && (
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => {
                                      const newDates =
                                        newHoliday.holidaysDates.filter(
                                          (_, i) => i !== index,
                                        );
                                      setNewHoliday((prev) => ({
                                        ...prev,
                                        holidaysDates: newDates,
                                      }));
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* Common Holiday Checkbox */}
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="isCommonHoliday"
                              checked={newHoliday.isCommonHoliday}
                              onCheckedChange={(checked) =>
                                setNewHoliday((prev) => ({
                                  ...prev,
                                  isCommonHoliday: checked === true,
                                }))
                              }
                            />
                            <Label htmlFor="isCommonHoliday">
                              Common Holiday (Same name for all selected dates)
                            </Label>
                          </div>

                          {/* holidays Section */}
                          {newHoliday.isCommonHoliday ? (
                            <div>
                              <Label htmlFor="name">
                                Holiday Name (for all dates)
                              </Label>
                              <Input
                                id="name"
                                value={newHoliday.name}
                                onChange={(e) =>
                                  setNewHoliday((prev) => ({
                                    ...prev,
                                    name: e.target.value,
                                  }))
                                }
                                placeholder="Enter holiday name"
                              />
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Label>Holiday holidays (for each date)</Label>
                              {newHoliday.holidaysDates.map((_, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-2"
                                >
                                  <span className="text-sm text-muted-foreground min-w-[80px]">
                                    Date {index + 1}:
                                  </span>
                                  <Input
                                    value={newHoliday.holidays[index] || ""}
                                    onChange={(e) => {
                                      const newholidays = [
                                        ...newHoliday.holidays,
                                      ];
                                      newholidays[index] = e.target.value;
                                      setNewHoliday((prev) => ({
                                        ...prev,
                                        holidays: newholidays,
                                      }));
                                    }}
                                    placeholder={`Holiday name for date ${
                                      index + 1
                                    }`}
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setIsAddDialogOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button onClick={handle_Submit_Holiday}>
                            {isPending_Holiday ? (
                              <div className="flex items-center gap-2">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                <span>Updating...</span>
                              </div>
                            ) : (
                              "Add Holiday"
                            )}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {allHolidaysData?.data?.map((holiday: any) => (
                      <HolidayCard key={holiday.id} holiday={holiday} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Edit Dialog */}
          <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Holiday</DialogTitle>
                <DialogDescription>
                  Update the holiday information
                </DialogDescription>
              </DialogHeader>
              {editingHoliday && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-name">Holiday Name</Label>
                    <Input
                      id="edit-name"
                      value={editingHoliday.holidayName}
                      onChange={(e) =>
                        setEditingHoliday((prev) =>
                          prev
                            ? { ...prev, holidayName: e.target.value }
                            : null,
                        )
                      }
                      placeholder="Enter holiday name"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Input
                        type="date"
                        value={editingHoliday.holidayDate || ""}
                        onChange={(e) => {
                          const newDates = [...editingHoliday.holidayDate];
                          newDates[0] = e.target.value;
                          setEditingHoliday((prev) =>
                            prev ? { ...prev, holidayDate: newDates[0] } : null,
                          );
                        }}
                      />
                      {(Array.isArray(editingHoliday.holidayDate)
                        ? editingHoliday.holidayDate
                        : []
                      ).length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            if (Array.isArray(editingHoliday.holidayDate)) {
                              const newDates =
                                editingHoliday.holidayDate.filter(
                                  (_, i) => i !== index,
                                );
                              setEditingHoliday((prev) =>
                                prev
                                  ? { ...prev, holidayDate: newDates }
                                  : null,
                              );
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleUpdateHoliday}>
                  {update_Holiday_Mutation_isPending ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Updating...</span>
                    </div>
                  ) : (
                    "Update Holiday"
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
