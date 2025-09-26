"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  {
    name: "Class 9-A",
    attendance: 91,
  },
  {
    name: "Class 9-B",
    attendance: 87,
  },
  {
    name: "Class 10-A",
    attendance: 94,
  },
  {
    name: "Class 10-B",
    attendance: 89,
  },
  {
    name: "Class 11-A",
    attendance: 92,
  },
  {
    name: "Class 11-B",
    attendance: 85,
  },
  {
    name: "Class 12-A",
    attendance: 96,
  },
  {
    name: "Class 12-B",
    attendance: 90,
  },
  {
    name: "Class 12-C",
    attendance: 93,
  },
];

export function ClassAttendanceChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis domain={[80, 100]} />
        <Tooltip />
        <Legend />
        <Bar
          dataKey="attendance"
          name="Attendance %"
          fill="#3b82f6"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
