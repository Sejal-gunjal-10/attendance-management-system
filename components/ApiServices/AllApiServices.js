import { Trykker } from "next/font/google";
import api from "../axiosInstance/axiosInstance"; // custom axios instance with interceptors

export const getData = async (url) => {
  try {
    const response = await api.get(url);
    return response?.data;
  } catch (error) {
    throw error;
  }
};

export const getDataExcelFile = async (url) => {
  try {
    const response = await api.get(url, {
      responseType: "blob",
      headers: {
        Accept:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const postData = async (url, formData) => {
  try {
    const response = await api.post(url, formData);
    return response?.data;
  } catch (error) {
    throw error;
  }
};

export const putData = async (url, formData) => {
  try {
    const response = await api.put(`${url}`, formData);
    return response?.data;
  } catch (error) {
    throw error;
  }
};

export const deleteData = async (url, formData) => {
  try {
    const response = await api.delete(`${url}`, { data: formData });
    return response?.data;
  } catch (error) {
    throw error;
  }
};

export const createAdminUser = async (formData) => {
  try {
    const response = await postData("/user/create_Admin", formData);
    return response;
  } catch (error) {
    throw error;
  }
};



export const login_Admin = async (formData) => {
  try {
    const response = await postData("/user/login", formData);

    return response;
  } catch (error) {
    throw error;
  }
};

export const teacher_Login = async (formData) => {
  try {
    const response = await postData("/user/teacher_login", formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const delete_Teacher = async (formData) => {
  try {
    const response = await deleteData("/user/delete_teacher", formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const student_Login = async (formData) => {
  try {
    const response = await postData("/student/login_student", formData);
    return response;
  } catch (error) {
    throw error;
  }
};

// ==============This fun is not use==================
export const get_Admin_Profile = async () => {
  try {
    const response = await getData("/user/admin_profile");
    return response;
  } catch (error) {
    throw error;
  }
};

export const admin_logout = async () => {
  try {
    const response = await getData("/user/admin_logout");
    return response;
  } catch (error) {
    throw error;
  }
};

// ==========================Teacher ============================
export const createTeacherUser = async (formData) => {
  try {
    const response = await postData("/user/create_Teacher", formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getTeacherData = async (organizationId) => {
  try {
    const response = await getData(
      `/user/get_all_teacher?organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (formData) => {
  try {
    const response = await postData("/user/login", formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const teacher_custom_permission = async (formData) => {
  try {
    const response = await postData(
      "/permission/give_custompermissions_touser",
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// ===================updated Admin Profile ========================

export const updateAdminProfile = async (formData) => {
  try {
    const response = await putData("/user/update_admin_profile", formData);
    if (response.statuscode === 200) {
      return response?.data;
    }
  } catch (error) {
    throw error;
  }
};

// =============================Permissions =======================

export const getStudentPermissions = async (organizationId) => {
  try {
    const response = await getData(
      `/permission/get_Student_Permission?organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const grand_students_permissions = async (formData) => {
  try {
    const response = await postData(
      "/permission/Update_Students_Permissions",
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const give_Custom_Permission_To_Students = async (formData) => {
  try {
    console.log("formData111", formData);
    const response = await postData(
      "/permission/give_Custom_Permission_To_Students",
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_student_wise_permission = async (
  studentId,
  organizationId,
) => {
  try {
    const response = await getData(
      `/permission/get_Student_By_Id_Permissions?studentId=${studentId}&organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

//  ========================= Students ==============================

export const create_Student = async (formData) => {
  try {
    const response = await postData("/student/create_student", formData);
    return response;
  } catch (error) {
    throw error;
  }
};
export const Student_Profile = async () => {
  try {
    const response = await getData("/student/student_profile");
    return response;
  } catch (error) {
    throw error;
  }
};

export const update_Student_Profile = async (formData) => {
  try {
    const response = await putData(`/student/update_Student_Profile`, formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getAllStudents = async (organizationId) => {
  try {
    const response = await getData(
      `/student/get_all_students?organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const delete_Student = async (organizationId, studentId) => {
  try {
    const response = await deleteData(
      `/student/delete_student?organizationId=${organizationId}&studentId=${studentId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const fetch_Single_Student_Attendence = async (
  studentId,
  organizationId,
) => {
  try {
    const response = await getData(
      `/attendence/get_Single_Student_Attendence?studentId=${studentId}&organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const fetch_Student_With_Id = async (studentId, organizationId) => {
  try {
    const response = await getData(
      `/student/fetch_student_with_id?studentId=${studentId}&organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const Sudent_Logout = async () => {
  try {
    const response = await getData(`/student/logout_student`);
    return response;
  } catch (error) {
    throw error;
  }
};

// =============================Teacher =====================

export const get_Single_Teacher_data = async (organizationId, teacherId) => {
  try {
    const response = await getData(
      `/user/get_teacher_by_id?organizationId=${organizationId}&teacherId=${teacherId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const update_Teacher_profile = async (formData) => {
  try {
    const response = await putData(`/user/update_teacher_profile`, formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_All_teacher = async (organizationId) => {
  try {
    const response = await getData(
      `/user/get_all_teacher?organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// ====================Attendence =====================================

export const getAllAttendence = async ({
  organizationId,
  className,
  sectionName,
}) => {
  try {
    const params = new URLSearchParams();

    if (organizationId) params.append("organizationId", organizationId);
    if (className) params.append("className", className);
    if (className && sectionName) {
      params.append("sectionName", sectionName);
    }

    const response = await getData(
      `/attendence/get_All_Students_With_Attendance?${params.toString()}`,
    );
    return response;
  } catch (error) {
    console.error("❌ Error fetching attendance data:", error);
    throw error;
  }
};

export const get_All_Students_With_Monthly_Wise = async ({
  organizationId,
  className,
  sectionName,
}) => {
  try {
    const params = new URLSearchParams();

    if (organizationId) params.append("organizationId", organizationId);
    if (className) params.append("className", className);
    if (className && sectionName) {
      params.append("sectionName", sectionName);
    }
    const response = await getData(
      `/attendence/get_All_Students_With_Monthly_Wise?${params.toString()}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_Class_Wise_Students = async (query) => {
  try {
    // Construct the URL conditionally based on the section
    const url = query.sectionName
      ? `/attendence/get_Class_And_Section_Wise_Attendance?ClassName=${query.className}&organizationId=${query.organizationId}&section=${query.sectionName}`
      : `/attendence/get_Class_And_Section_Wise_Attendance?ClassName=${query.className}&organizationId=${query.organizationId}`;
    const response = await getData(url);
    return response;
  } catch (error) {
    throw error;
  }
};

export const upload_Bulk_Attendences = async (formData) => {
  try {
    const response = await postData(
      `/attendence/upload_Bulk_Attendence`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const update_Attendence_Single_Student = async (formData) => {
  try {
    const response = await putData(
      `/attendence/update_student_attendence`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_Single_Student_Attendence_WIth_Monthly_Wise = async (
  query,
) => {
  try {
    const response = await getData(
      `/attendence/get_Single_Student_Attendence?studentRoll=${query.studentRoll}&organizationId=${query.organizationId}&month=${query.month}&year=${query.year}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// ============================ Bulk create Student =====================

export const download_sample_file = async () => {
  try {
    const response = await getDataExcelFile(`/exel/download_student_template`);
    return response;
  } catch (error) {}
};

export const create_bulk_students = async (formData) => {
  try {
    const response = await postData(`/exel/bulk_create_students`, formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const delete_Bulk_Students = async (formData) => {
  try {
    const response = await deleteData(
      `/student/delete_bulk_students`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// ========================== Scanner Attendence =================================

export const upload_Scanner_Attendenece = async (formData) => {
  try {
    const response = await postData(
      `/scanner/upload_Scanner_Attendence`,
      formData,
    );
    console.log("responseScanner", response);
    return response;
  } catch (error) {
    console.log("error123", error);
    throw error;
  }
};

//  ===========================Classess ==========================

export const create_Class = async (formData) => {
  try {
    const response = await postData(
      "/classsection/create_class_and_section",
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const update_class_and_section = async (formData) => {
  try {
    const response = await putData(
      `/classsection/update_Classess_And_Section`,
      formData,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_All_Classes = async (organisationId) => {
  try {
    const response = await getData(
      `/classsection/get_all_classes?organizaionId=${organisationId}`,
    );

    return response;
  } catch (error) {
    throw error;
  }
};

export const get_Class_Wise_Section = async (className, organisationId) => {
  try {
    const response = await getData(
      `/classsection/get_Class_Wise_Section?className=${className}&organisationId=${organisationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const delete_particular_class = async (className, organizationId) => {
  try {
    const response = await deleteData(
      `/classsection/delete_Particular_class?className=${className}&organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// ===========================Dashboard Api ================================

export const get_Dashboard_Data = async (monthName, year, organizationId) => {
  try {
    const response = await getData(
      `/student/get_student_dashboad_data?monthName=${monthName}&year=${year}&organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const daily_attendence_recodrs_day_wise = async (
  monthName,
  year,
  organizationId,
  className,
  section,
) => {
  console.log("section", section);
  try {
    const response = await getData(
      `/student/daily_attendence_recodrs_day_wise?monthName=${monthName}&year=${year}&organizationId=${organizationId}&className=${className}&section=${section}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_students_persentage = async (year, organizationId) => {
  try {
    const response = await getData(
      `/student/get_students_persentage?year=${year}&organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// =======================Absent Present Today ======================

export const get_Absent_Present_Students_today = async (organizationId) => {
  try {
    const response = await getData(
      `/attendence/get_Absent_Present_Students_today?organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const genrate_Monthly_Reports = async (queryData) => {
  try {
    const { className, section, year, month, organizationId } = queryData;

    const queryParams = new URLSearchParams({
      className,
      year,
      month,
      organizationId,
    });

    if (section) {
      queryParams.append("section", section);
    }

    const query = `/attendence/genrate_report_monthly?${queryParams.toString()}`;
    const response = await getData(query);

    return response;
  } catch (error) {
    throw error;
  }
};

export const genrate_Weekly_Reports = async (queryData) => {
  try {
    const params = new URLSearchParams();

    if (queryData.className) params.append("className", queryData.className);
    if (queryData.section) params.append("section", queryData.section);
    if (queryData.week) params.append("week", queryData.week);
    if (queryData.currentdate)
      params.append("currentdate", queryData.currentdate);
    if (queryData.organizationId)
      params.append("organizationId", queryData.organizationId);

    const queryString = `/attendence/genrate_report_week_wise?${params.toString()}`;

    const response = await getData(queryString);
    return response.data || response; // return just data if wrapped
  } catch (error) {
    throw error;
  }
};

export const get_Role = async (organizationId) => {
  try {
    const response = await getData(
      `/user/get_role?organizationId=${organizationId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// =======================Assign Class Teacher ======================

export const teacher_assign_class = async (formData) => {
  try {
    const response = await postData(`/assignclassess/assign_class`, formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const delet_Class = async (formData) => {
  try {
    const response = await postData(`/assignclassess/remove_class`, formData);
    return response;
  } catch (error) {
    throw error;
  }
};

// ======================Upload Holidays ======================

export const upload_Holidays = async (formData) => {
  try {
    const response = await postData(`/attendence/upload_holidays`, formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const upload_Holiday_new = async (formData) => {
  try {
    const response = await postData(`/event/upload_holidays`, formData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_All_Holidays = async () => {
  try {
    const response = await getData(`/event/get_all_holidays`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const delete_Particular_Holidays = async (organizationId, holidayId) => {
  try {
    const response = await deleteData(
      `/event/delete_particular_holiday?organizationId=${organizationId}&holidayId=${holidayId}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const UpdateHolidays = async (formdata) => {
  try {
    const response = await putData(`/event/updateHoliday`, formdata);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_all_students_all_schools = async () => {
  try {
    const response = await getData("/student/get_all_students_all_schools");
    return response;
  } catch (error) {}
};
