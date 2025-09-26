// src/features/user/userSlice.ts

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { createAdminUser } from "../ApiServices/AllApiServices";

export const Create_Admin = createAsyncThunk(
  "Admin_user/Create_Admin",
  async (formdata, { rejectWithValue }) => {
    try {
      const response = await createAdminUser(formdata);
      return response.data;
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("ERROR RESPONSE:", error.response);
      console.log("ERROR RESPONSE DATA:", error.response?.data);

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
  loading: false,

  error: null,
  adminFormdata: {
    name: "",
    email: "",
    password: "",
    organizationName: "",
    avatar: null,
    coverImage: null,
  },
};

const AdminSlice = createSlice({
  name: "Admin_user",
  initialState,
  reducers: {
    setAdminFormData: (state, action) => {
      state.adminFormdata = action.payload;
    },
    updateAdminFormData: (state, action) => {
      state.adminFormdata = { ...state.adminFormdata, ...action.payload };
    },
    clearAdminFormData: (state) => {
      state.adminFormdata = { ...initialState.adminFormdata };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(Create_Admin.pending, (state) => {
        state.loading = true;
      })
      .addCase(Create_Admin.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(Create_Admin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      });
  },
});

export const { setAdminFormData, updateAdminFormData, clearAdminFormData } =
  AdminSlice.actions;
export default AdminSlice.reducer;
