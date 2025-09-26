const ApiUrl = "http://localhost:7000/api/v1";
const create_class_and_section = `${ApiUrl}/classsection/create_class_and_section`;
const get_class_wise_section = `${ApiUrl}/classsection/get_class_wise_section`;

const get_all_classes = `${ApiUrl}/classsection/get_all_classes`;

const create_student = `${ApiUrl}/student/create_student`;
const get_All_Students = `${ApiUrl}/student/get_all_students`;
const get_student_class_and_section_wise = `${ApiUrl}/student/get_student_class_and_section_wise`;
const get_All_Students_With_Attendance = `${ApiUrl}/attendence/get_All_Students_With_Attendance`;
const get_Class_And_Section_Wise_Attendance = `${ApiUrl}/attendence/get_Class_And_Section_Wise_Attendance`;
const mark_Attendance = `${ApiUrl}/attendence/mark_attendence`;
const update_student_attendence = `${ApiUrl}/attendence/update_student_attendence`;
const get_All_Students_With_Monthly_Wise = `${ApiUrl}/attendence/get_All_Students_With_Monthly_Wise`;
const create_event = `${ApiUrl}/event/create_event`;
const get_All_Events = `${ApiUrl}/event/get_All_Events`;
const upload_Scanner_Attendence = `${ApiUrl}/scanner/upload_Scanner_Attendence`;
const genratereportWeekWise = `${ApiUrl}/attendence/genrate_report_week_wise`;
const genrate_report_monthly = `${ApiUrl}/attendence/genrate_report_monthly`;
const upload_Bulk_Attendence = `${ApiUrl}/attendence/upload_Bulk_Attendence`;
const get_Absent_Present_Students_today = `${ApiUrl}/attendence/get_Absent_Present_Students_today`;
const get_All_Users = `${ApiUrl}/user/get_all_users`;
const login_Admin = `${ApiUrl}/user/login`;
const admin_logout = `${ApiUrl}/user/admin_logout`;
const get_Admin_Profile = `${ApiUrl}/user/admin_profile`;
const update_teacher_permission = `${ApiUrl}/permission/update_teacher_permissions`;
const get_Teacher_permissions = `${ApiUrl}/permission/get_Teacher_Permission`;
const get_teacher_By_Id = `${ApiUrl}/user/get_teacher_by_id`;
const get_All_Teachers = `${ApiUrl}/user/get_all_teacher`;
const give_custom_permission_Teacher = `${ApiUrl}/permission/give_custompermissions_touser`;
const get_Teacher_Profile = `${ApiUrl}/user/teacher_profile`;
const teacher_login = `${ApiUrl}/user/teacher_login`;
const teacher_logout = `${ApiUrl}/user/teacher_logout`;
const fetch_Student_With_Id = `${ApiUrl}/student/fetch_student_with_id`;
const get_Single_Student_Attendence = `${ApiUrl}/attendence/get_Single_Student_Attendence`;
const student_profile = `${ApiUrl}/student/student_profile`;
const getAllSchoolStudent = `${ApiUrl}/student/get_all_students_all_schools`;

export const ApiServices = {
  create_class_and_section,
  get_class_wise_section,
  get_all_classes,
  create_student,
  get_All_Students,
  get_student_class_and_section_wise,
  get_All_Students_With_Attendance,
  get_Class_And_Section_Wise_Attendance,
  mark_Attendance,
  update_student_attendence,
  get_All_Students_With_Monthly_Wise,
  create_event,
  get_All_Events,
  upload_Scanner_Attendence,
  getAllSchoolStudent,
  upload_Bulk_Attendence,

  get_All_Users,
  student_profile,
  get_Admin_Profile,
  update_teacher_permission,
  get_Teacher_permissions,
  get_teacher_By_Id,

  get_Teacher_Profile,
  teacher_login,
  teacher_logout,
  fetch_Student_With_Id,
  get_Single_Student_Attendence,
};
