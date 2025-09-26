// src/features/user/userSlice.ts

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  createTeacherUser,
  getTeacherData,
} from "../ApiServices/AllApiServices";

export const Create_Teacher = createAsyncThunk(
  "Teacher_user/Create_Teacher",
  async (formdata, { rejectWithValue }) => {
    try {
      const response = await createTeacherUser(formdata);
      return response.data;
    } catch (error) {
      if (error.response && error.response.data) {
        const serverMessage =
          (error.response.data as any).message || "Something went wrong";
        return rejectWithValue(serverMessage);
      }

      return rejectWithValue(error.message || "Something went wrong");
    }
  },
);

export const fetch_Teacher_data = createAsyncThunk(
  "Teacher_user/fetch_Teacher_data",
  async (organizationId, { rejectWithValue }) => {
    try {
      const response = await getTeacherData(organizationId);
      if (response.statuscode === 200) {
        return response.data;
      }
    } catch (error) {
      if (error.response && error.response.data) {
        const serverMessage =
          (error.response.data as any).message || "Something went wrong";
        return rejectWithValue(serverMessage);
      }
      return rejectWithValue(error.message || "Something went wrong");
    }
  },
);

// ✅ Corrected initial state
const initialState = {
  users: [],
  allTeachers: [],
  loading: false,
  error: null,
  teacherFormdata: {
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
    avatar: null,
    coverImage: null,
  },
};

const TeacherSlice = createSlice({
  name: "Teacher_user",
  initialState,
  reducers: {
    setTeacherFormData: (state, action) => {
      state.teacherFormdata = action.payload;
    },
    updateTeacherFormData: (state, action) => {
      state.teacherFormdata = { ...state.teacherFormdata, ...action.payload };
    },
    clearTeacherFormData: (state) => {
      state.teacherFormdata = { ...initialState.teacherFormdata };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(Create_Teacher.pending, (state) => {
        state.loading = true;
      })
      .addCase(Create_Teacher.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(Create_Teacher.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      })

      .addCase(fetch_Teacher_data.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetch_Teacher_data.fulfilled, (state, action) => {
        state.loading = false;
        state.allTeachers = action.payload;
      })
      .addCase(fetch_Teacher_data.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      });
  },
});

export const {
  setTeacherFormData,
  updateTeacherFormData,
  clearTeacherFormData,
} = TeacherSlice.actions;
export default TeacherSlice.reducer;
