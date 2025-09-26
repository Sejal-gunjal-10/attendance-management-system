// "use client"

// import { useState } from "react"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import { User, GraduationCap, Plus, Trash2, CheckCircle, Search, BookOpen, UserCheck } from "lucide-react"
// import { Input } from "@/components/ui/input"
// import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin"
// import { useAppSelector, useAppDispatch } from "@/lib/store"
// import { useEffect } from "react"
// import { fetch_Teacher_data } from "../AllSlices/createTeacherSlice"
// import useGetAllClasses from "@/hooks/useGetAllClassess"
// import { useMutation } from "@tanstack/react-query"
// import { delet_Class, teacher_assign_class } from "../ApiServices/AllApiServices"
// import { useToast } from "@/hooks/use-toast"
// import { set } from "date-fns"

// interface Teacher {
//   _id: string
//   name: string
//   email: string
//   phoneNumber: string
//   avatar?: string
//   assignedClasses: AssignedClass[]
// }

// interface Class {
//   _id: string
//   className: string
//   sectionName: string[]
// }

// interface AssignedClass {
//   _id: string
//   className: string
//   sectionName: string[]
//   assignedAt: string
// }

// export default function AssignClass() {
//   const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
//   const [selectedClasses, setSelectedClasses] = useState<Class[]>([])
//   const [selectedSections, setSelectedSections] = useState<string[]>([])
//   const [searchTerm, setSearchTerm] = useState("")
//   const [showSuccess, setShowSuccess] = useState(false)
//   const [teachers, setTeachers] = useState<Teacher[]>([
//     {
//       _id: "1",
//       name: "Khusbu Pandey",
//       email: "khusbu@gmail.com",
//       phoneNumber: "8433171312",
//       assignedClasses: [
//         {
//           _id: "class1",
//           className: "7th",
//           sectionName: ["A", "B"],
//           assignedAt: "2025-05-29T04:56:28.408Z",
//         },
//         {
//           _id: "class2",
//           className: "9th",
//           sectionName: [],
//           assignedAt: "2025-05-30T04:56:28.408Z",
//         },
//       ],
//     },
//     {
//       _id: "2",
//       name: "Rajesh Kumar",
//       email: "rajesh@gmail.com",
//       phoneNumber: "9876543210",
//       assignedClasses: [
//         {
//           _id: "class3",
//           className: "8th",
//           sectionName: ["A", "B", "C"],
//           assignedAt: "2025-05-28T04:56:28.408Z",
//         },
//       ],
//     },
//     {
//       _id: "3",
//       name: "Priya Sharma",
//       email: "priya@gmail.com",
//       phoneNumber: "8765432109",
//       assignedClasses: [
//         {
//           _id: "class4",
//           className: "10th",
//           sectionName: ["A"],
//           assignedAt: "2025-05-28T04:56:28.408Z",
//         },
//         {
//           _id: "class5",
//           className: "12th",
//           sectionName: ["Science", "Commerce"],
//           assignedAt: "2025-05-27T04:56:28.408Z",
//         },
//       ],
//     },
//     {
//       _id: "4",
//       name: "Amit Singh",
//       email: "amit@gmail.com",
//       phoneNumber: "7654321098",
//       assignedClasses: [],
//     },
//   ])
//   const [triger,setTriger] = useState(false)

//     const dispatch = useAppDispatch()

//   const { authAdmin } = useAuthAdmin()

//   const {toast} = useToast();

//   const { data: fetchAllClassess, isLoading: isLoadingClasses,refetch } = useGetAllClasses()

//     const { allTeachers, loading, } = useAppSelector((state) => state.Teacher_user)

//    const[assignclassformdata,setAssignClassFormData] = useState ({
//      classIds:[],
//      teacherId:"",
//      organizationId:""
//  })

//    const [deleteClass,setDeleteClass] = useState({
//        classIds:[],
//        teacherId:"",
//        organizationId:""
//    })

//    useEffect(() => {
//   setDeleteClass((prev) => {
//     return {
//       ...prev,
//       classIds:  [],
//        teacherId: selectedTeacher?._id || "",
//       organizationId: selectedTeacher?.organizationId || "",
//     };
//   });
// }, [selectedTeacher]);

//      const {mutate: deleteClassMutation} = useMutation({
//        mutationFn: (formData: any) => delet_Class(formData),
//        onSuccess: (data) => {
//          toast({
//            title: "Success",
//            description: data?.message,
//            variant: "default",
//          })
//          setShowSuccess(true)
//          setTriger(false)
//          refetch()
//          setDeleteClass({
//            classIds: [],
//            teacherId: "",
//            organizationId: "",
//          })
//        },
//        onError: (error: any) => {
//          toast({
//            title: "Error",
//            description: error?.message,
//            variant: "destructive",
//          })
//        },
//      })

//       const handleDeleteClass = (classId: string) => {
//        setDeleteClass((prev) => {
//          return {
//            ...prev,
//            classIds: [...prev.classIds, classId],
//            teacherId: prev?.teacherId || "",
//            organizationId: prev?.organizationId || "",
//          };
//        })
//        setTriger(true)
//     }

//     useEffect(()=>{
//       if(deleteClass.classIds.length > 0){
//         deleteClassMutation(deleteClass)
//       }
//     },[deleteClass,triger])

//  useEffect(() => {
//   setAssignClassFormData((prev) => {
//     return {
//       ...prev,
//       classIds: selectedTeacher?.assignedClasses?.map((cls) => cls._id) || [],
//        teacherId: selectedTeacher?._id || "",
//            organizationId: selectedTeacher?.organizationId || "",
//     };
//   });
// }, [selectedTeacher]);

//   useEffect(() => {
//     const organizationId = authAdmin?._id
//     if (organizationId) {
//       dispatch(fetch_Teacher_data(organizationId))
//     }
//   }, [authAdmin, dispatch,triger])

//   console.log("allTeachers", allTeachers)

//   const filteredTeachers = allTeachers.filter(
//     (teacher) =>
//       teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       teacher.email.toLowerCase().includes(searchTerm.toLowerCase()),
//   )

//   const getInitials = (name: string) => {
//     return name
//       .split(" ")
//       .map((n) => n[0])
//       .join("")
//       .toUpperCase()
//   }

//   const handleTeacherSelect = (teacher: Teacher) => {
//     setSelectedTeacher(teacher)
//     setSelectedClasses([])
//     setSelectedSections([])
//   }

//  const handleClassToggle = (classId: string) => {
//   setAssignClassFormData((prev) => {
//     const isAlreadySelected = prev.classIds.includes(classId);
//     return {
//       ...prev,
//       classIds: isAlreadySelected
//         ? prev.classIds.filter((id) => id !== classId)
//         : [...prev.classIds, classId],
//       teacherId: prev?.teacherId || "",
//       organizationId: prev?.organizationId || "",
//     };
//   });
// };

// const {mutate:teacherAssignClass} =  useMutation({
//    mutationFn: async(formData) => await teacher_assign_class(formData),
//    onSuccess:(data)=>{
//     setTriger(false)
//     refetch()
//        toast({
//         title: "Login successful",
//         description: data.message || "Class Assign Successfully",
//         variant: "default",
//       });
//    },
//    onError:(error)=>{
//              toast({
//         title: "Login failed",
//         description:
//           error.response?.data?.message ||
//           "during the errror class Assign",
//         variant: "destructive",
//       });
//    }
// })

//    const handleAssignClassess = ()=>{
//      teacherAssignClass(assignclassformdata)
//      setTriger(true)
//    }

//   const handleSectionToggle = (section: string) => {
//     setSelectedSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
//   }

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     })
//   }

//   return (
//     <div className="min-h-screen p-4 ">
//       <div className="max-w-6xl mx-auto space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div className="text-center flex-1">
//             <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Class Assignment System</h1>
//             <p className="text-gray-600 dark:text-gray-300">Assign classes to teachers efficiently</p>
//           </div>
//         </div>

//         {/* Success Alert */}
//         {showSuccess && (
//           <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20">
//             <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
//             <AlertDescription className="text-green-800 dark:text-green-300 font-medium">
//               {selectedClasses.length > 1 ? "Classes" : "Class"} assigned successfully! 🎉
//             </AlertDescription>
//           </Alert>
//         )}

//         <div className="grid lg:grid-cols-2 gap-6">
//           {/* Teacher Selection */}
//           <Card className="shadow-lg border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
//             <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
//               <CardTitle className="flex items-center gap-2">
//                 <User className="h-5 w-5" />
//                 Select Teacher
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="p-4">
//               <div className="space-y-4">
//                 <div className="relative">
//                   <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                   <Input
//                     placeholder="Search teachers..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="pl-10"
//                   />
//                 </div>

//                 <div className="space-y-3 max-h-96 overflow-y-auto">
//                   {filteredTeachers?.map((teacher) => (
//                     <Card
//                       key={teacher._id}
//                       className={`cursor-pointer transition-all hover:shadow-md ${
//                         selectedTeacher?._id === teacher._id
//                           ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20"
//                           : "hover:bg-gray-50 dark:hover:bg-gray-700/50"
//                       }`}
//                       onClick={() => handleTeacherSelect(teacher)}
//                     >
//                       <CardContent className="p-4">
//                         <div className="space-y-3">
//                           {/* Teacher Info */}
//                           <div className="flex items-center space-x-3">
//                             <Avatar className="h-12 w-12">
//                               <AvatarImage src={teacher.avatar || "/placeholder.svg?height=48&width=48"} />
//                               <AvatarFallback className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
//                                 {getInitials(teacher.name)}
//                               </AvatarFallback>
//                             </Avatar>
//                             <div className="flex-1 min-w-0">
//                               <p className="font-medium text-gray-900 dark:text-white truncate">{teacher.name}</p>
//                               <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{teacher.email}</p>
//                               <p className="text-sm text-gray-500 dark:text-gray-400">{teacher.phoneNumber}</p>
//                             </div>
//                           </div>

//                           {/* Assigned Classes */}
//                           <div className="space-y-2">
//                             <div className="flex items-center gap-2">
//                               <GraduationCap className="h-4 w-4 text-gray-400" />
//                               <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
//                                 Assigned Classes ({teacher.assignedClasses.length})
//                               </span>
//                             </div>

//                             {teacher.assignedClasses.length > 0 ? (
//                               <div className="space-y-2 pl-6">
//                                 {teacher.assignedClasses.map((assignment) => (
//                                   <div
//                                     key={assignment._id}
//                                     className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
//                                   >
//                                     <div className="flex-1">
//                                       <div className="flex items-center gap-2">
//                                         <span className="font-medium text-sm text-gray-800 dark:text-gray-200">
//                                           Class {assignment.className}
//                                         </span>
//                                         {assignment.sectionName.length > 0 && (
//                                           <div className="flex flex-wrap gap-1">
//                                             {assignment.sectionName.map((section) => (
//                                               <Badge
//                                                 key={section}
//                                                 variant="secondary"
//                                                 className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
//                                               >
//                                                 {section}
//                                               </Badge>
//                                             ))}
//                                           </div>
//                                         )}
//                                       </div>
//                                       <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                                         Assigned: {formatDate(assignment.assignedAt)}
//                                       </p>
//                                     </div>
//                                     <Button
//                                       size="sm"
//                                       variant="destructive"
//                                       onClick={(e) => {
//                                         e.stopPropagation()
//                                         handleDeleteClass(assignment?._id)
//                                       }}
//                                       className="h-7 w-7 p-0 ml-2"
//                                     >
//                                       <Trash2 className="h-3 w-3" />
//                                     </Button>
//                                   </div>
//                                 ))}
//                               </div>
//                             ) : (
//                               <p className="text-sm text-gray-500 dark:text-gray-400 pl-6">No classes assigned</p>
//                             )}
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Class Assignment */}
//           <Card className="shadow-lg border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
//             <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-t-lg">
//               <CardTitle className="flex items-center gap-2">
//                 <BookOpen className="h-5 w-5" />
//                 Assign New Class
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="p-4">
//               {selectedTeacher ? (
//                 <div className="space-y-6">
//                   {/* Selected Teacher Info */}
//                   <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
//                     <div className="flex items-center gap-3">
//                       <Avatar className="h-10 w-10">
//                         <AvatarImage src={selectedTeacher.avatar || "/placeholder.svg?height=40&width=40"} />
//                         <AvatarFallback className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
//                           {getInitials(selectedTeacher.name)}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div>
//                         <p className="font-medium text-gray-900 dark:text-white">{selectedTeacher.name}</p>
//                         <p className="text-sm text-gray-600 dark:text-gray-300">{selectedTeacher.email}</p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Class Selection */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
//                       Select Classes (Multiple Selection)
//                     </label>
//                     <div className="grid grid-cols-1 gap-3 max-h-60 overflow-y-auto">
//                       {fetchAllClassess?.data?.map((cls: any) => (
//                         <div
//                           key={cls._id}
//                           className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50"
//                         >
//                           <Checkbox
//                             id={cls._id}
//                             checked={assignclassformdata?.classIds.includes(cls._id)}
//                             onCheckedChange={() => handleClassToggle(cls._id)}
//                           />
//                           <label
//                             htmlFor={cls._id}
//                             className="flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-gray-300"
//                           >
//                             <div className="flex items-center gap-2">
//                               <span>Class {cls.className}</span>
//                               {cls.sectionName.length > 0 && (
//                                 <Badge variant="secondary" className="text-xs">
//                                   {cls.sectionName.length} sections
//                                 </Badge>
//                               )}
//                             </div>
//                           </label>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Section Selection */}
//                   {selectedClasses.length > 0 && selectedClasses.some((cls) => cls.sectionName.length > 0) && (
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
//                         Select Sections (applies to all selected classes with sections)
//                       </label>
//                       <div className="grid grid-cols-2 gap-3">
//                         {Array.from(new Set(selectedClasses.flatMap((cls) => cls.sectionName))).map((section) => (
//                           <div key={section} className="flex items-center space-x-2">
//                             <Checkbox
//                               id={section}
//                               checked={selectedSections.includes(section)}
//                               onCheckedChange={() => handleSectionToggle(section)}
//                             />
//                             <label
//                               htmlFor={section}
//                               className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-gray-300"
//                             >
//                               Section {section}
//                             </label>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* Assignment Preview */}
//                   {selectedClasses.length > 0 && (
//                     <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
//                       <p className="text-sm font-medium text-purple-800 dark:text-purple-300 mb-1">
//                         Assignment Preview:
//                       </p>
//                       <div className="space-y-1">
//                         {selectedClasses.map((cls) => (
//                           <p key={cls._id} className="text-sm text-purple-700 dark:text-purple-400">
//                             {selectedTeacher.name} → Class {cls.className}
//                             {cls.sectionName.length > 0 &&
//                               selectedSections.length > 0 &&
//                               ` (Sections: ${selectedSections.filter((section) => cls.sectionName.includes(section)).join(", ")})`}
//                           </p>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   {/* Assign Button */}
//                   <Button
//                     onClick={handleAssignClassess}
//                     disabled={assignclassformdata?.classIds.length===0}
//                     className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
//                   >
//                     <Plus className="h-4 w-4 mr-2" />
//                     Assign Classes ({assignclassformdata?.classIds.length})
//                   </Button>
//                 </div>
//               ) : (
//                 <div className="text-center py-12">
//                   <UserCheck className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
//                   <p className="text-gray-500 dark:text-gray-400 text-lg">Select a teacher to assign classes</p>
//                   <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
//                     Choose a teacher from the left panel to get started
//                   </p>
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  User,
  GraduationCap,
  Plus,
  Trash2,
  CheckCircle,
  Search,
  BookOpen,
  UserCheck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { useAppSelector, useAppDispatch } from "@/lib/store";
import { useEffect } from "react";
import { fetch_Teacher_data } from "../AllSlices/createTeacherSlice";
import useGetAllClasses from "@/hooks/useGetAllClassess";
import { useMutation } from "@tanstack/react-query";
import {
  delet_Class,
  teacher_assign_class,
} from "../ApiServices/AllApiServices";
import { useToast } from "@/hooks/use-toast";

interface Teacher {
  _id: string;
  name: string;
  email: string;
  phoneNumber: string;
  avatar?: string;
  assignedClasses: AssignedClass[];
}

interface Class {
  _id: string;
  className: string;
  sectionName: string[];
}

interface AssignedClass {
  _id: string;
  className: string;
  sectionName: string[];
  assignedAt: string;
}

export default function AssignClass() {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [selectedClasses, setSelectedClasses] = useState<Class[]>([]);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const [triger, setTriger] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const dispatch = useAppDispatch();

  const { authAdmin } = useAuthAdmin();

  const { toast } = useToast();

  const {
    data: fetchAllClassess,
    isLoading: isLoadingClasses,
    refetch,
  } = useGetAllClasses();

  const { allTeachers, loading } = useAppSelector(
    (state) => state.Teacher_user,
  );

  const [assignclassformdata, setAssignClassFormData] = useState({
    classIds: [],
    teacherId: "",
    organizationId: "",
  });

  const [deleteClass, setDeleteClass] = useState({
    classIds: [],
    teacherId: "",
    organizationId: "",
  });

  useEffect(() => {
    setDeleteClass((prev) => {
      return {
        ...prev,
        classIds: [],
        teacherId: selectedTeacher?._id || "",
        organizationId: selectedTeacher?.organizationId || "",
      };
    });
  }, [selectedTeacher]);

  console.log("deleteClass", deleteClass);

  const { mutate: deleteClassMutation } = useMutation({
    mutationFn: (formData: any) => delet_Class(formData),
    onSuccess: (data) => {
      setIsDeleting(false);
      toast({
        title: "Success",
        description: data?.message,
        variant: "default",
      });
      setShowSuccess(true);
      setTriger(false);
      refetch();
      setDeleteClass({
        classIds: [],
        teacherId: "",
        organizationId: "",
      });
    },
    onError: (error: any) => {
      setIsDeleting(false);
      toast({
        title: "Error",
        description: error?.message,
        variant: "destructive",
      });
    },
  });

  const handleDeleteClass = (classId: string) => {
    setIsDeleting(true);
    setDeleteClass((prev) => {
      return {
        ...prev,
        classIds: [...prev.classIds, classId],
        teacherId: prev?.teacherId || "",
        organizationId: prev?.organizationId || "",
      };
    });
    setTriger(true);
  };

  useEffect(() => {
    if (deleteClass.classIds.length > 0) {
      deleteClassMutation(deleteClass);
    }
  }, [deleteClass, triger]);

  useEffect(() => {
    setAssignClassFormData((prev) => {
      return {
        ...prev,
        classIds: selectedTeacher?.assignedClasses?.map((cls) => cls._id) || [],
        teacherId: selectedTeacher?._id || "",
        organizationId: selectedTeacher?.organizationId || "",
      };
    });
  }, [selectedTeacher]);

  useEffect(() => {
    const organizationId = authAdmin?._id;
    if (organizationId) {
      dispatch(fetch_Teacher_data(organizationId));
    }
  }, [authAdmin, dispatch, triger]);

  console.log("allTeachers", allTeachers);

  const filteredTeachers = allTeachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const handleTeacherSelect = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setSelectedClasses([]);
    setSelectedSections([]);
  };

  const handleClassToggle = (classId: string) => {
    setAssignClassFormData((prev) => {
      const isAlreadySelected = prev.classIds.includes(classId);
      return {
        ...prev,
        classIds: isAlreadySelected
          ? prev.classIds.filter((id) => id !== classId)
          : [...prev.classIds, classId],
        teacherId: prev?.teacherId || "",
        organizationId: prev?.organizationId || "",
      };
    });
  };

  const { mutate: teacherAssignClass } = useMutation({
    mutationFn: async (formData) => await teacher_assign_class(formData),
    onSuccess: (data) => {
      setIsAssigning(false);
      setTriger(false);
      refetch();
      toast({
        title: "Success",
        description: data.message || "Class Assigned Successfully",
        variant: "default",
      });
    },
    onError: (error) => {
      setIsAssigning(false);
      toast({
        title: "Error",
        description:
          error.response?.data?.message || "Error during class assignment",
        variant: "destructive",
      });
    },
  });

  const handleAssignClassess = () => {
    setIsAssigning(true);
    teacherAssignClass(assignclassformdata);
    setTriger(true);
  };

  const handleSectionToggle = (section: string) => {
    setSelectedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section],
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen p-4 ">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="text-center flex-1">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Class Assignment System
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Assign classes to teachers efficiently
            </p>
          </div>
        </div>

        {/* Success Alert */}
        {showSuccess && (
          <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20">
            <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
            <AlertDescription className="text-green-800 dark:text-green-300 font-medium">
              {selectedClasses.length > 1 ? "Classes" : "Class"} assigned
              successfully! 🎉
            </AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Teacher Selection */}
          <Card className="shadow-lg border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Select Teacher
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search teachers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {loading ? (
                  <div className="flex justify-center items-center py-8">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {filteredTeachers?.map((teacher) => (
                      <Card
                        key={teacher._id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedTeacher?._id === teacher._id
                            ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20"
                            : "hover:bg-gray-50 dark:hover:bg-gray-700/50"
                        }`}
                        onClick={() => handleTeacherSelect(teacher)}
                      >
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            {/* Teacher Info */}
                            <div className="flex items-center space-x-3">
                              <Avatar className="h-12 w-12">
                                <AvatarImage
                                  src={
                                    teacher.avatar ||
                                    "/placeholder.svg?height=48&width=48"
                                  }
                                />
                                <AvatarFallback className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                                  {getInitials(teacher.name)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-900 dark:text-white truncate">
                                  {teacher.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                  {teacher.email}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {teacher.phoneNumber}
                                </p>
                              </div>
                            </div>

                            {/* Assigned Classes */}
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <GraduationCap className="h-4 w-4 text-gray-400" />
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                  Assigned Classes (
                                  {teacher.assignedClasses.length})
                                </span>
                              </div>

                              {teacher.assignedClasses.length > 0 ? (
                                <div className="space-y-2 pl-6">
                                  {teacher.assignedClasses.map((assignment) => (
                                    <div
                                      key={assignment._id}
                                      className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                                    >
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                          <span className="font-medium text-sm text-gray-800 dark:text-gray-200">
                                            Class {assignment.className}
                                          </span>
                                          {assignment.sectionName.length >
                                            0 && (
                                            <div className="flex flex-wrap gap-1">
                                              {assignment.sectionName.map(
                                                (section) => (
                                                  <Badge
                                                    key={section}
                                                    variant="secondary"
                                                    className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
                                                  >
                                                    {section}
                                                  </Badge>
                                                ),
                                              )}
                                            </div>
                                          )}
                                        </div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                          Assigned:{" "}
                                          {formatDate(assignment.assignedAt)}
                                        </p>
                                      </div>
                                      <Button
                                        size="sm"
                                        variant="destructive"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleDeleteClass(assignment?._id);
                                        }}
                                        className="h-7 w-7 p-0 ml-2"
                                        disabled={isDeleting}
                                      >
                                        {isDeleting &&
                                        deleteClass.classIds.includes(
                                          assignment?._id,
                                        ) ? (
                                          <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                        ) : (
                                          <Trash2 className="h-3 w-3" />
                                        )}
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400 pl-6">
                                  No classes assigned
                                </p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Class Assignment */}
          <Card className="shadow-lg border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Assign New Class
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {selectedTeacher ? (
                <div className="space-y-6">
                  {/* Selected Teacher Info */}
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={
                            selectedTeacher.avatar ||
                            "/placeholder.svg?height=40&width=40"
                          }
                        />
                        <AvatarFallback className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                          {getInitials(selectedTeacher.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedTeacher.name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {selectedTeacher.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Class Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Select Classes (Multiple Selection)
                    </label>
                    {isLoadingClasses ? (
                      <div className="flex justify-center items-center py-8">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600"></div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 max-h-60 overflow-y-auto">
                        {fetchAllClassess?.data?.map((cls: any) => (
                          <div
                            key={cls._id}
                            className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          >
                            <Checkbox
                              id={cls._id}
                              checked={assignclassformdata?.classIds.includes(
                                cls._id,
                              )}
                              onCheckedChange={() => handleClassToggle(cls._id)}
                            />
                            <label
                              htmlFor={cls._id}
                              className="flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-gray-300"
                            >
                              <div className="flex items-center gap-2">
                                <span>Class {cls.className}</span>
                                {cls.sectionName.length > 0 && (
                                  <Badge
                                    variant="secondary"
                                    className="text-xs"
                                  >
                                    {cls.sectionName.length} sections
                                  </Badge>
                                )}
                              </div>
                            </label>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Section Selection */}
                  {selectedClasses.length > 0 &&
                    selectedClasses.some(
                      (cls) => cls.sectionName.length > 0,
                    ) && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                          Select Sections (applies to all selected classes with
                          sections)
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {Array.from(
                            new Set(
                              selectedClasses.flatMap((cls) => cls.sectionName),
                            ),
                          ).map((section) => (
                            <div
                              key={section}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={section}
                                checked={selectedSections.includes(section)}
                                onCheckedChange={() =>
                                  handleSectionToggle(section)
                                }
                              />
                              <label
                                htmlFor={section}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-gray-300"
                              >
                                Section {section}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* Assignment Preview */}
                  {selectedClasses.length > 0 && (
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                      <p className="text-sm font-medium text-purple-800 dark:text-purple-300 mb-1">
                        Assignment Preview:
                      </p>
                      <div className="space-y-1">
                        {selectedClasses.map((cls) => (
                          <p
                            key={cls._id}
                            className="text-sm text-purple-700 dark:text-purple-400"
                          >
                            {selectedTeacher.name} → Class {cls.className}
                            {cls.sectionName.length > 0 &&
                              selectedSections.length > 0 &&
                              ` (Sections: ${selectedSections.filter((section) => cls.sectionName.includes(section)).join(", ")})`}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Assign Button */}
                  <Button
                    onClick={handleAssignClassess}
                    disabled={
                      assignclassformdata?.classIds.length === 0 || isAssigning
                    }
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  >
                    {isAssigning ? (
                      <div className="flex items-center">
                        <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        Assigning...
                      </div>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Assign Classes ({assignclassformdata?.classIds.length})
                      </>
                    )}
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <UserCheck className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400 text-lg">
                    Select a teacher to assign classes
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                    Choose a teacher from the left panel to get started
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
