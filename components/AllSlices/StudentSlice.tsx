import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formData: {
    firstName: "",
    lastName: "",
    RollNo: "",
    Class: "",
    Section: "",
    email: "",
    password: "",
    avatar: null,
    coverImage: null,
    phoneNumber: "",
    fatherEmail: "",
  },
};

const createStudentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    createStudent: (state, action) => {
      state.formData = action.payload;
    },
    updateStudent: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    clearStudent: (state) => {
      state.formData = { ...initialState.formData };
    },
  },
});

export const { createStudent, updateStudent, clearStudent, setFormData } =
  createStudentSlice.actions;
export default createStudentSlice.reducer;
