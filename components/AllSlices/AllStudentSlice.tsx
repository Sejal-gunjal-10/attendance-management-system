import { createSlice } from "@reduxjs/toolkit";
const InitialState = {
  AllStudent: [],
  AllStudentWithAttendence: [],
  SingleStudent: [],
  MonthlyWiseAttendence: [],
  GetAllEvents: [],
};

const AllStudentSlice = createSlice({
  name: "AllStudent",
  initialState: InitialState,
  reducers: {
    setAllStudent: (state, action) => {
      state.AllStudent = action.payload;
    },
    setSingleStudent: (state, action) => {
      state.SingleStudent = action.payload;
    },
    setAllStudentWithAttendence: (state, action) => {
      state.AllStudentWithAttendence = action.payload;
    },
    setMonthlyWiseAttendence: (state, action) => {
      state.MonthlyWiseAttendence = action.payload;
    },
    setGetAllEvents: (state, action) => {
      state.GetAllEvents = action.payload;
    },
  },
});

export const {
  setAllStudent,
  setSingleStudent,
  setAllStudentWithAttendence,
  setMonthlyWiseAttendence,
  setGetAllEvents,
} = AllStudentSlice.actions;
export default AllStudentSlice.reducer;
