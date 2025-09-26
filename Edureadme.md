# Attendance Management System

`A robust attendance management system supporting role-based permissions, QR code-based attendance, and advanced features like bulk upload/delete via Excel sheet, teacher-class assignments, powerful CRUD operations, and comprehensive report generation (week-wise & month-wise).`
 

# Table of Contents

1.Features
2.Folder Structure
3.Technologies Used
4.Installation
5.Usage
6.Roles & Permissions
7.Bulk Attendance Operations
8.Report Generation
9.API Documentation
10.Contributing
11.License
12.Contact
13.Features
14.QR Code Attendance marking
15.Role-based Permissions (Admin, Teacher, Student)
16.Secure Authentication and Session Management
17.Bulk Create & Delete Attendance (via Excel Sheet)
18.Complete Filtering & Search options
19.Teacher-Class Assignment with CRUD functionality
20.Advanced Report Generation (weekly, monthly)

# Detailed Attendance Reports

# Folder Structure


Attendence-Management-System/
│
├── .github/
│
├── BackEnd/
│ ├── node_modules/
│ ├── public/
│ ├── src/
│ │ ├── config/
│ │ │ └── config.js
│ │ │
│ │ ├── Controller/
│ │ │ ├── AssignClass.controller.js
│ │ │ ├── Class.controller.js
│ │ │ ├── Event.controller.js
│ │ │ ├── Holiday.controller.js
│ │ │ ├── Notification.controller.js
│ │ │ ├── Permission.controller.js
│ │ │ ├── ScannerAttendence.controller.js
│ │ │ ├── Student.controller.js
│ │ │ ├── Subscription.controller.js
│ │ │ ├── UploadAttendence.controller.js
│ │ │ └── User.controller.js
│ │ │
│ │ ├── Db/
│ │ │ └── ConnectDb.js
│ │ │
│ │ ├── Middleware/
│ │ │ ├── Auth.middleware.js
│ │ │ ├── AuthStudent.middleware.js
│ │ │ ├── AuthTeacher.middleware.js
│ │ │ ├── AuthTeacherOrAdmin.middleware.js
│ │ │ ├── CheckPermission.middleware.js
│ │ │ ├── StudentPermission.middleware.js
│ │ │ └── TeacherPermission.middleware.js
│ │ │
│ │ ├── Models/
│ │ │ ├── AssignClasses/
│ │ │ │ └── AssignClass.model.js
│ │ │ ├── Class/
│ │ │ │ └── Class.model.js
│ │ │ ├── Holiday/
│ │ │ │ └── Holiday.model.js
│ │ │ ├── Notification/
│ │ │ │ └── Notification.model.js
│ │ │ ├── Permission/
│ │ │ │ └── Permission.model.js
│ │ │ ├── Role/
│ │ │ │ └── Role.model.js
│ │ │ ├── ScannerAttendence/
│ │ │ │ └── ScannerAttendence.model.js
│ │ │ ├── Students/
│ │ │ │ └── Student.model.js
│ │ │ ├── Subscription/
│ │ │ │ └── Subscription.model.js
│ │ │ ├── UploadAttendence/
│ │ │ │ └── UploadAttendence.model.js
│ │ │ └── User/
│ │ │ └── User.model.js
│ │ │
│ │ ├── router/
│ │ │ ├── AssignClasses.router.js
│ │ │ ├── Attendence.router.js
│ │ │ ├── Class.router.js
│ │ │ ├── Event.router.js
│ │ │ ├── Holiday.router.js
│ │ │ ├── Permission.router.js
│ │ │ ├── Scanner.router.js
│ │ │ ├── Student.router.js
│ │ │ ├── Subscription.router.js
│ │ │ └── User.router.js
│ │ │
│ │ ├── Seeders/
│ │ ├── service/
│ │ ├── utils/
│ │ └── index.js
│ │
│ ├── temp/
│ ├── .env
│ ├── .gitignore
│ ├── eslint-report.json
│ ├── eslint.config.js
│ ├── package-lock.json
│ └── package.json
│
├── FrontEnd/
│ ├── app/
│ │
│ ├── components/
│ │ ├── addCustomPermissions/
│ │ ├── AllSlices/
│ │ ├── ApiServices/
│ │ │ ├── ApiServices.js
│ │ │ └── AllApiServices.js
│ │ ├── AssignClasses/
│ │ ├── AttendanceOverview/
│ │ ├── AttendancePagination/
│ │ ├── AttendanceSkeleton/
│ │ ├── axiosInstance.js
│ │ ├── CommonSpinner/
│ │ │ └── CommonSpinner.tsx
│ │ ├── CreateClass/
│ │ │ ├── ClassForm.tsx
│ │ │ ├── ClassHome.tsx
│ │ │ └── ClassList.tsx
│ │ ├── ExcelFileModel/
│ │ ├── GenerateWeeklyReport/
│ │ │ └── GenerateWeeklyReport.tsx
│ │ ├── GenerateMonthlyReport.tsx
│ │ ├── ImageSkeleton/
│ │ │ └── ImageSkeleton.tsx
│ │ ├── Login/
│ │ │ └── Login.tsx
│ │ ├── Navigation/
│ │ │ └── navigation.js
│ │ ├── Provider/
│ │ │ ├── StoreProvider.tsx
│ │ │ └── TanStackProvider.tsx
│ │ ├── OrScanner/
│ │ │ ├── OrScanner.tsx
│ │ │ ├── ScannerHome.tsx
│ │ │ └── BarCodeScanner.tsx
│ │ ├── Signup/
│ │ │ └── Signup.tsx
│ │ ├── StatsCardSkeleton/
│ │ │ └── StatsCardSkeleton.tsx
│ │ ├── StudentDeleteModel/
│ │ │ └── StudentDeleteModel.tsx
│ │ ├── studentsComponents/
│ │ │ ├── StudentInfo.tsx
│ │ │ └── attendance-calendar.tsx
│ │ ├── StudentTableSkeleton/
│ │ │ └── StudentTableSkeleton.tsx
│ │ ├── teacherComponents/
│ │ └── ui/
│ │ ├── attendance-chart.tsx
│ │ ├── class-attendance-chart.tsx
│ │ ├── dashboard-layout.tsx
│ │ ├── qr-code.tsx
│ │ ├── recent-activity.tsx
│ │ ├── theme-provider.tsx
│ │ ├── theme-toggle.tsx
│ │ └── upload-attendance-dialog.tsx
│ │
│ ├── hooks/
│ │
│ ├── lib/
│ │ ├── AuthUsers/
│ │ ├── sectionContext.tsx
│ │ ├── store.tsx
│ │ └── utils.ts
│ │
│ ├── node_modules/
│ ├── public/
│ ├── styles/
│ │
│ ├── .gitignore
│ ├── components.json
│ ├── Educare.md
│ ├── jsconfig.json
│ ├── next-env.d.ts
│ ├── next.config.mjs
│ ├── package-lock.json
│ ├── package.json
│ ├── postcss.config.mjs
│ ├── tailwind.config.js
│ └── tsconfig.json
│
└── README.md

# Technologies Used

    1.Node.js, Express (Backend)
    2.React (Frontend)
    3.MongoDB/MySQL (Database)
    4.XLSX (Excel handling)
    5.JWT (Authentication)
    6.Installation

# ✨ Features

1. 🎯 **QR Code Attendance Marking** – Students can mark their attendance by scanning a unique QR code.

2. 🛡️ **Role-Based Permissions** – Separate access levels for **Admin, Teacher, and Student**.

3. 🔐 **Secure Authentication & Session Management** – JWT-based login and session handling.

4. 📊 **Bulk Attendance Operations**
   - 📥 **Bulk Create**: Upload Excel sheets with attendance data.
   - ❌ **Bulk Delete**: Remove multiple attendance records at once.
   - ✏️ **Bulk Update**: Modify existing records using Excel uploads.
   - 📂 Predefined Excel template available.

5. 🔎 **Complete Filtering & Search Options** – Search and filter attendance by **date, class, teacher, student, or status** with pagination.

6. 👨‍🏫 **Teacher-Class Assignment with CRUD** – Assign multiple teachers to classes, update or reassign, and perform full CRUD on assignments.

7. 📅 **Advanced Report Generation**
   - 📆 Weekly and monthly reports for students, teachers, and classes.
   - 📑 Export reports to **Excel and PDF** formats.

8. 🖥️ **Admin Dashboard** – Manage users, classes, teachers, bulk attendance, and reports.

9. 👩‍🏫 **Teacher Dashboard** – Mark/delete attendance, view reports, filter student/class records.

10. 👨‍🎓 **Student Dashboard** – Mark own attendance via QR, view personal attendance history.

11. ✅ **Flexible Attendance Marking** – Supports both **individual student marking** and **bulk class-wise marking** seamlessly.


# 🚀 Project Setup Guide  


## 📦 Installation  

1. ⬇️ Download the project **ZIP file** (Google Drive link after payment).  
2. 📂 Extract the ZIP file.  
3. 💻 Open terminal in the **project root folder**.  

---

### ⚙️ Backend + Frontend Setup  
Run these commands step by step:  

```bash
# 👉 Backend Setup
cd BackEnd
npm install
npm run dev   # Runs backend at http://localhost:5000

# 👉 Frontend Setup (open a new terminal OR run after backend)
cd ../FrontEnd
npm install
npm run dev   # Runs frontend at http://localhost:3000


# Usage

1.Admin: Manages users, teacher-class assignment, marks/deletes attendance in bulk, report generation.
2.Teacher: Marks attendance, views reports.
3.Student: Marks own attendance via QR code, views attendance history.

# Mark Attendance:

1.  Users can mark attendance individually (single user attendance).
2.  Additionally, users can filter by class to mark attendance for multiple 3. 3/3.students at once (bulk marking via UI/dashboard).
    4.Attendance marking is flexible to accommodate both single and bulk attendance seamlessly.

# Roles & Permissions
    1.All CRUD, bulk operations, user/class management, report generation
    2.Teacher	 filter records, mark/delete attendance, view reports
    3.Student	Mark attendance with QR code, view own history
    4.Bulk Attendance Operations
    5.Bulk Create Attendance: Upload Excel sheet with student data and attendance status.
    6.Bulk Delete Attendance: Delete multiple records using selection or via Excel.
    7.Bulk Mark/Update Attendance: Update existing records from Excel uploads.
    8.Upload Format: Supported template (.xlsx) available in /uploads/templates.
    9.Cmplete Filtering
    10.Filter attendance records by: date, class, teacher, attendance status, student name/id.
    11.Advanced search across all columns; supports pagination
    12.Teacher-Class Assignment & CRUD
    13.Assign multiple teachers to classes, reassign, delete or update assignments.
    14.Complete CRUD for students, teachers, classes, and attendance records.
    15.Report Generation
    16.Week-Wise & Monthly Reports: Automatically generated for each class, teacher, and student.
    17.Export reports in Excel/PDF formats.

# 📘 API Documentation

**Base URL:** `http://localhost:7000/api/v1`

---

## 👤 User

---

## 🛠️ Admin

### ✨ Create Admin

**POST** `/user/create_Admin`

- Upload `avatar` & `coverImage` as `multipart/form-data`
- ✅ Requires **no auth**

### 🔑 Admin Login

**POST** `/user/login`

- Login for admin with credentials

### 👤 Get Admin Profile

**GET** `/user/admin_profile`

- 🔒 Requires **Auth (Admin)**

### 📝 Update Admin Profile

**PUT** `/user/update_admin_profile`

- Upload `avatar` & `coverImage`
- 🔒 Requires **Auth (Admin)**

### 🚪 Admin Logout

**GET** `/user/admin_logout`

- 🔒 Requires **Auth (Admin)**

---

## 👨‍🏫 Teacher

### ✨ Create Teacher

**POST** `/user/create_Teacher`

- Upload `avatar` & `coverImage` as `multipart/form-data`
- 🔒 Requires **Auth** and `create_teacher` permission

### 🔑 Teacher Login

**POST** `/user/teacher_login`

### 👤 Get Teacher Profile

**GET** `/user/teacher_profile`

- 🔒 Requires **Auth (Teacher)**

### 📝 Update Teacher Profile

**PUT** `/user/update_teacher_profile`

- Upload `avatar` & `coverImage`
- 🔒 Requires **Auth (Admin or Teacher with edit_teacher permission)**

### 📋 Get All Teachers

**GET** `/user/get_all_teacher`

- 🔒 Requires **Auth (Admin)**

### 🔍 Get Teacher by ID

**GET** `/user/get_teacher_by_id`

- 🔒 Requires **Auth (Admin or Teacher with view_teacher permission)**
- Pass **teacher ID** in query params

### 🗑️ Delete Teacher

**DELETE** `/user/delete_Teacher`

- 🔒 Requires **Auth (Admin or Teacher with delete_teacher permission)**

### 🚪 Teacher Logout

**GET** `/user/teacher_logout`

- 🔒 Requires **Auth (Teacher)**

---

## 👥 General User Management

### 📋 Get All Users

**GET** `/user/get_all_users`

### 🎭 Get Roles

**GET** `/user/get_role`

---

## 🔐 Middleware & Permissions Summary

- 🔑 **AuthUser** → Authenticates general users (admins)
- 🔑 **AuthTeacher** → Authenticates teachers
- 🔑 **AuthAdminOrTeacher(permission)** → Authenticates admins or teachers with specific permission
- 🛡️ **checkPermission(permission)** → Middleware to check for specific permissions like `create_teacher`

# 🎓 Student API

**Base URL:** `http://localhost:7000/api/v1/student`

---

## 👨‍🎓 Student Management

### ✨ Create Student

**POST** `/create_student`

- 📂 Upload: `avatar`, `coverImage` (`multipart/form-data`)
- 🔒 Requires **Auth (Admin or Teacher)** with `create_student` permission

---

### 📋 Get All Students

**GET** `/get_all_students`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_students` permission

---

### 🏫 Get Student Class & Section Wise

**GET** `/get_student_class_and_section_wise`

- ✅ Public (no auth required)

---

### 🔑 Student Login

**POST** `/login_student`

- ✅ Public (student login)

---

### 🚪 Student Logout

**GET** `/logout_student`

- 🔒 Requires **Auth (Student)**

---

### 📝 Update Student (by ID)

**PUT** `/update_student/:id`

- ✅ Public (⚠️ no auth middleware in your code)

---

### 🗑️ Delete Student

**DELETE** `/delete_student`

- 🔒 Requires **Auth (Admin or Teacher)** with `delete_student` permission

---

### 🗑️ Delete Bulk Students

**DELETE** `/delete_bulk_students`

- 🔒 Requires **Auth (Admin or Teacher)** with `delete_student` permission

---

### 🔍 Fetch Student by ID

**GET** `/fetch_student_with_id`

- ✅ Public (no auth required)

---

### 🖊️ Update Student Profile

**PUT** `/update_Student_Profile`

- 📂 Upload: `avatar`, `coverImage` (`multipart/form-data`)
- 🔒 Requires **Auth (Admin or Teacher)** with `edit_student` permission

---

### ⚠️ Delete All Students

**DELETE** `/delete_all_students`

- ❌ **Wipes all student records** (⚠️ use with caution)
- ✅ Public (no auth in your code → risky)

---

### 👤 Get Student Profile

**GET** `/student_profile`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_students` permission

---

### 📊 Get Student Dashboard Data

**GET** `/get_student_dashboad_data`

- 🔒 Requires **Auth (User)**

---

### 📅 Daily Attendance Records (Day Wise)

**GET** `/daily_attendence_recodrs_day_wise`

- 🔒 Requires **Auth (User)**

---

### 📈 Get Students Percentage

**GET** `/get_students_persentage`

- 🔒 Requires **Auth (User)**

---

### 🌍 Get All Students (All Schools)

**GET** `/get_all_students_all_schools`

- ✅ Public (no auth required)

---

# 📝 Attendance API

**Base URL:** `http://localhost:7000/api/v1/attendance`

---

## ✅ Attendance Management

### ✨ Mark Attendance

**POST** `/mark_attendence`

- 🔒 Requires **Auth (Admin or Teacher)** with `mark_attendance` permission (⚠️ not added in your code yet)
- 📌 Calls → `mark_Attendance`

---

### 📋 Get All Students with Attendance

**GET** `/get_All_Students_With_Attendance`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_attendance` permission
- 📌 Calls → `get_All_Students_With_Attendance`

---

### 🏫 Get Class & Section Wise Attendance

**GET** `/get_Class_And_Section_Wise_Attendance`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_attendance` permission
- 📌 Calls → `get_Class_And_Section_Wise_Attendance`

---

### 📝 Update Student Attendance

**PUT** `/update_student_attendence`

- 🔒 Requires **Auth (Admin or Teacher)** with `mark_attendance` permission
- 📌 Calls → `update_Student_Attendence`

---

### 📅 Get All Students with Monthly Wise Attendance

**GET** `/get_All_Students_With_Monthly_Wise`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_attendance` permission
- 📌 Calls → `get_All_Students_With_Monthly_Wise`

---

### 📊 Generate Report (Week Wise)

**GET** `/genrate_report_week_wise`

- 🔒 Requires **Auth (Admin or Teacher)** with `genrate_report` permission
- 📌 Calls → `genratereportWeekWiseNEW`

---

### 📊 Generate Report (Monthly Wise)

**GET** `/genrate_report_monthly`

- 🔒 Requires **Auth (Admin or Teacher)** with `genrate_report` permission
- 📌 Calls → `genrate_report_monthly`

---

### 📂 Upload Bulk Attendance

**POST** `/upload_Bulk_Attendence`

- 🔒 Requires **Auth (Admin or Teacher)** with `mark_attendance` permission
- 📌 Calls → `upload_Bulk_Attendence`

---

### 👥 Get Absent & Present Students (Today)

**GET** `/get_Absent_Present_Students_today`

- 🔒 Requires **Auth (User)**
- 📌 Calls → `get_Absent_Present_Students_today`

---

### 🗑️ Delete All Attendance

**DELETE** `/delete_All_Attendence`

- ⚠️ Deletes **all attendance records** (use with caution)
- 📌 Calls → `deleteAllAttendence`

---

### 📅 Upload Holidays

**POST** `/upload_holidays`

- 🔒 Requires **Auth (Admin or Teacher)** with `mark_attendance` permission
- 📌 Calls → `uploadHoliday`

---

### 🔍 Get Single Student Attendance (Monthly Wise)

**GET** `/get_Single_Student_Attendence`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_students` permission
- 📌 Calls → `get_particularStudnt_WIth_Monthly_Wise`

---

# 🏫 Assign Class API

**Base URL:** `http://localhost:7000/api/v1/assign`

---

## 📚 Class Assignment Management

### ➕ Assign Class

**POST** `/assign_class`

- 🔒 Requires **Auth (Admin or Teacher)** with `assign_class` permission
- 📌 Calls → `assiggn_Classes`

---

### ➖ Remove Class

**POST** `/remove_class`

- 🔒 Requires **Auth (Admin or Teacher)** with `assign_class` permission
- 📌 Calls → `remove_Classes`

---

# 🏫 Class & Section API

**Base URL:** `http://localhost:7000/api/v1/class`

---

## 📚 Class & Section Management

### ➕ Create Class & Section

**POST** `/create_class_and_section`

- 🔒 Requires **Auth (Admin or Teacher)** with `create_class` permission
- 📌 Calls → `create_Class_And_Section`

---

### 📋 Get All Classes

**GET** `/get_all_classes`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_class` permission
- 📌 Calls → `get_All_Classes`

---

### 🏷️ Get Class Wise Sections

**GET** `/get_class_wise_section`

- 🔒 Requires **Auth (Admin or Teacher)** with `view_class` permission
- 📌 Calls → `get_Class_Wise_Section`

---

### ✏️ Update Class & Section

**PUT** `/update_Classess_And_Section`

- 🔒 Requires **Auth (Admin or Teacher)** with `create_class` permission
- 📌 Calls → `update_Classess_And_Section`

---

### 🗑️ Delete Particular Class

**DELETE** `/delete_Particular_class`

- 🔒 Requires **Auth (Admin or Teacher)** with `create_class` permission
- 📌 Calls → `deleteParticularclass`

---

### ⚠️ Delete All Classes & Sections

**DELETE** `/cl`

- ⚠️ **Deletes all classes & sections** (use with caution)
- 📌 Calls → `deleteAllClassAndSection`

---

# 📑 Excel Student API

**Base URL:** `http://localhost:7000/api/v1/excel`

---

## 📂 Excel Template & Bulk Upload

### ⬇️ Download Student Template

**GET** `/download_student_template`

- 🔒 Requires **Auth (Admin or Teacher)** with `create_student` permission
- 📌 Calls → `downloadStudentTemplate`
- 📄 Returns a pre-formatted **Excel template** for bulk student upload.

---

### 📤 Bulk Create Students (via Excel)

**POST** `/bulk_create_students`

- 🔒 Requires **Auth (Admin or Teacher)** with `create_student` permission
- 📤 Upload Excel file → field name must be **`studentexcel`**
- Middleware → `uploadExcel.single("studentexcel")`
- 📌 Calls → `bulk_create_students`
- 📄 Creates multiple students in one request using uploaded Excel data.

---

# 🔑 Permission API

**Base URL:** `http://localhost:7000/api/v1/permissions`

---

## 👨‍🏫 Teacher Permissions

### ✏️ Update Teacher Permissions

**POST** `/update_teacher_permissions`

- 🔒 Requires **Auth (User)**
- 📌 Calls → `Update_Teacher_Paermissions`
- 📄 Updates permissions for a teacher.

---

### 👁️ Get Teacher Permissions

**GET** `/get_Teacher_Permission`

- 🔒 Requires **Auth (User)**
- 📌 Calls → `get_Teacher_Permission`
- 📄 Fetches all permissions for the logged-in teacher.

---

## 👨‍🎓 Student Permissions

### ✏️ Update Student Permissions

**POST** `/Update_Students_Permissions`

- 🔒 Requires **Auth (User)**
- 📌 Calls → `Update_Students_Permissions`
- 📄 Updates permissions for a student.

---

### ✨ Give Custom Permission to Students

**POST** `/give_Custom_Permission_To_Students`

- 🔒 Requires **Auth (User)**
- 📌 Calls → `give_Custom_Permission_To_Students`
- 📄 Assigns custom permissions to a student.

---

### 👁️ Get Student Permissions

**GET** `/get_Student_Permission`

- 🔒 Requires **Auth (User)**
- 📌 Calls → `get_Student_Permission`
- 📄 Fetches all permissions for the logged-in student.

---

### 🔍 Get Student Permissions by ID

**GET** `/get_Student_By_Id_Permissions`

- 🔒 Requires **Auth (Admin or Teacher)** with `create_teacher` permission
- 📌 Calls → `get_Student_By_Id_Permissions`
- 📄 Fetches a student’s permissions by ID.

---

## ⚙️ Custom Permissions for Users

### ✨ Give Custom Permissions to User

**POST** `/give_custompermissions_touser`

- 🔒 Requires **Auth (User)**
- 📌 Calls → `give_CustomPermissions_ToUser`
- 📄 Assigns custom permissions to a user (admin/teacher).

---

# 🔍 Scanner Attendance API

**Base URL:** `http://localhost:7000/api/v1/scanner`

---

## 📲 Upload Scanner Attendance

### 🔄 Upload Attendance via Scanner

**POST** `/upload_Scanner_Attendence`

- 🔒 Requires **Auth (Admin or Teacher)** with `mark_attendance` permission
- 📌 Calls → `upload_Scanner_Attendence`
- 📄 Uploads attendance using a **scanner device** (e.g., QR code).

---



## 💰 Pricing
- **Basic Project** – ₹449 (One-time)  
- **Upgrade Package** – Functionality base charges
  > *Hosting cost is purchased separately by the user. We provide deployment support once hosting is available.*

---

## 🔑 License
This project comes with a **single-user educational license**.  
Reselling or distributing the project is **not allowed** without permission.  

If you need a **commercial license**, contact support.

---

## 🔄 Upgrades & Support
We provide upgrades on user demand.  
Support includes:
- Email Support
- WhatsApp Support
- Bug Fixes & Minor Improvements

---

## 📞 Contact
- 📧 Email: support@webxlearner.com,webxlearner07@gmail.com  
- 📱 WhatsApp: +91 9027130674, +91 9643187413  
- 🌐 Website: [webxlearner.com](https://webxlearner.com)

---

✨ Built with ❤️ by **WebX Learner**
