"use client";
import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

// Mock API response data
const mockApiResponse = {
  statuscode: 200,
  success: true,
  message: "Monthly attendance report",
  data: [
    {
      studentName: "Soaib Ali Khan",
      RollNo: "12340",
      Class: "10th",
      Section: "A",
      April: Array.from({ length: 30 }, (_, i) => ({
        date: `2025-04-${String(i + 1).padStart(2, "0")}`,
        dayname: new Date(2025, 3, i + 1).toLocaleDateString("en-US", {
          weekday: "long",
        }),
        status: "",
      })),
    },
    {
      studentName: "Soaib Ali Khan",
      RollNo: "12350",
      Class: "10th",
      Section: "A",
      April: Array.from({ length: 30 }, (_, i) => ({
        date: `2025-04-${String(i + 1).padStart(2, "0")}`,
        dayname: new Date(2025, 3, i + 1).toLocaleDateString("en-US", {
          weekday: "long",
        }),
        status: "",
      })),
    },
    {
      studentName: "Rohit Panchaal",
      RollNo: "A005",
      Class: "10th",
      Section: "A",
      April: Array.from({ length: 30 }, (_, i) => ({
        date: `2025-04-${String(i + 1).padStart(2, "0")}`,
        dayname: new Date(2025, 3, i + 1).toLocaleDateString("en-US", {
          weekday: "long",
        }),
        status: "",
      })),
    },
    {
      studentName: "Tazim Khan",
      RollNo: "A0015",
      Class: "10th",
      Section: "A",
      April: Array.from({ length: 30 }, (_, i) => ({
        date: `2025-04-${String(i + 1).padStart(2, "0")}`,
        dayname: new Date(2025, 3, i + 1).toLocaleDateString("en-US", {
          weekday: "long",
        }),
        status: "",
      })),
    },
  ],
};

// Fill in random attendance statuses for demonstration
mockApiResponse.data.forEach((student) => {
  student.April.forEach((day) => {
    const random = Math.random();
    if (random < 0.7) {
      day.status = "P"; // Present (70% chance)
    } else if (random < 0.9) {
      day.status = "A"; // Absent (20% chance)
    } else {
      day.status = "L"; // Late (10% chance)
    }
  });
});

type Student = {
  studentName: string;
  RollNo: string;
  Class: string;
  Section: string;
  April: {
    date: string;
    dayname: string;
    status: string;
  }[];
};

type ApiResponse = {
  statuscode: number;
  success: boolean;
  message: string;
  data: Student[];
};

export default function GetMonthlyReport({ monthlywiseData }) {
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const { theme, setTheme } = useTheme();
  const [currentMonth, setCurrentMonth] = useState("April");

  console.log("monthlywiseData", monthlywiseData);

  // Simulate API fetch
  useEffect(() => {
    setTimeout(() => {
      setApiResponse(mockApiResponse);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!apiResponse) {
    return <div>Error loading data</div>;
  }

  const { data } = apiResponse;
  const classInfo = data[0]
    ? `${data[0].Class} - Section ${data[0].Section}`
    : "";

  // Get days for the month
  const getDaysForMonth = () => {
    if (!data[0]?.April) return [];
    // Get first 7 days for display (like in the screenshot)
    return data[0].April.slice(0, 7);
  };

  const monthDays = getDaysForMonth();

  // Calculate attendance summary for a student
  const calculateAttendance = (student: Student) => {
    const present = student.April.filter((day) => day.status === "P").length;
    const total = student.April.length;
    return `${present} / ${total}`;
  };

  // Get status color class
  const getStatusColorClass = (status: string) => {
    switch (status) {
      case "P":
        return "text-black dark:text-white font-bold";
      case "A":
        return "text-red-600 dark:text-red-400 font-bold";
      case "L":
        return "text-orange-600 dark:text-orange-400 font-bold";
      default:
        return "";
    }
  };

  // Format date for display (e.g., "31/3" format)
  const formatDateShort = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getDate()}/${date.getMonth() + 1}`;
  };

  // Get short day name (e.g., "Mon", "Tue")
  const getShortDayName = (dayname: string) => {
    return dayname.slice(0, 3);
  };

  return (
    <div className="container mx-auto p-4 max-w-6xl print:p-0">
      <div className="flex justify-end mb-4 print:hidden">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 print:shadow-none print:border-none">
        <div className="p-6 text-center border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold uppercase tracking-wider">
            MONTHLY ATTENDANCE REPORT
          </h2>
          <p className="text-lg mt-2">Class {classInfo}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Period: April 1, 2025 to April 30, 2025
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Report Generated on:{" "}
            {new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-medium">
                  S.No.
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-medium">
                  Roll No.
                </th>
                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-medium">
                  Student Name
                </th>

                {monthDays.map((day, index) => (
                  <th
                    key={index}
                    className="border border-gray-300 dark:border-gray-600 px-2 py-3 text-center font-medium min-w-[60px]"
                  >
                    <div>{getShortDayName(day.dayname)}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDateShort(day.date)}
                    </div>
                  </th>
                ))}

                <th className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-medium">
                  Attendance
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((student, index) => (
                <tr key={index}>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3">
                    {index + 1}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3">
                    {student.RollNo}
                  </td>
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3">
                    {student.studentName}
                  </td>

                  {monthDays.map((day, dayIndex) => {
                    const studentDay = student.April.find(
                      (d) => d.date === day.date,
                    );
                    return (
                      <td
                        key={dayIndex}
                        className="border border-gray-300 dark:border-gray-600 px-2 py-3 text-center"
                      >
                        <span
                          className={getStatusColorClass(
                            studentDay?.status || "",
                          )}
                        >
                          {studentDay?.status || "-"}
                        </span>
                      </td>
                    );
                  })}

                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-3 text-center font-medium">
                    {calculateAttendance(student)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex flex-wrap justify-center gap-6">
          <div className="flex items-center space-x-4">
            <span>
              <strong className="text-black dark:text-white">P:</strong> Present
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>
              <strong className="text-orange-600 dark:text-orange-400">
                L:
              </strong>{" "}
              Late
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>
              <strong className="text-red-600 dark:text-red-400">A:</strong>{" "}
              Absent
            </span>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-6 md:mb-0">
              <div className="border-t border-gray-400 dark:border-gray-600 pt-2 w-48">
                <p className="text-center">Class Teacher</p>
              </div>
            </div>
            <div>
              <div className="border-t border-gray-400 dark:border-gray-600 pt-2 w-48">
                <p className="text-center">Principal</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 text-center text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
          This is an official document of ABC Higher Secondary School. If found,
          please return to the school office.
        </div>
      </div>

      <div className="mt-6 flex justify-end print:hidden">
        <Button
          onClick={() => window.print()}
          className="flex items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          Print Report
        </Button>
      </div>
    </div>
  );
}
