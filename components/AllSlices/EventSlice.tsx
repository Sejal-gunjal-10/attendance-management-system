import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formData: {
    title: "",
    date: "",
    startTime: "",
    endTime: "",
    eventType: "",
    description: "",
  },
};

const createEventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {
    createevent: (state, action) => {
      state.formData = action.payload;
    },
    updateevent: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    clearevent: (state) => {
      state.formData = { ...initialState.formData };
    },
  },
});

export const { createevent, updateevent, clearevent, setFormData } =
  createEventSlice.actions;
export default createEventSlice.reducer;
