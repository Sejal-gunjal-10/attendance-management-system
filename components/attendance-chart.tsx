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
    name: "Jan",
    present: 92,
    absent: 8,
    late: 4,
  },
  {
    name: "Feb",
    present: 88,
    absent: 12,
    late: 6,
  },
  {
    name: "Mar",
    present: 91,
    absent: 9,
    late: 3,
  },
  {
    name: "Apr",
    present: 94,
    absent: 6,
    late: 2,
  },
  {
    name: "May",
    present: 89,
    absent: 11,
    late: 5,
  },
  {
    name: "Jun",
    present: 86,
    absent: 14,
    late: 7,
  },
  {
    name: "Jul",
    present: 90,
    absent: 10,
    late: 4,
  },
  {
    name: "Aug",
    present: 93,
    absent: 7,
    late: 3,
  },
  {
    name: "Sep",
    present: 95,
    absent: 5,
    late: 2,
  },
  {
    name: "Oct",
    present: 92,
    absent: 8,
    late: 4,
  },
  {
    name: "Nov",
    present: 91,
    absent: 9,
    late: 5,
  },
  {
    name: "Dec",
    present: 87,
    absent: 13,
    late: 6,
  },
];

export function AttendanceChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar
          dataKey="present"
          name="Present %"
          fill="#3b82f6"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="absent"
          name="Absent %"
          fill="#ef4444"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="late"
          name="Late %"
          fill="#f59e0b"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
