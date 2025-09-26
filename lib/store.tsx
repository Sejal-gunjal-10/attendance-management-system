import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import studentReducer from "../components/AllSlices/StudentSlice";
import AllStudentReducer from "../components/AllSlices/AllStudentSlice";
import eventReducer from "../components/AllSlices/EventSlice";
import AdminReducer from "@/components/AllSlices/AdminSlice";
import TeacherReducer from "@/components/AllSlices/createTeacherSlice";
export const makeStore = () => {
  return configureStore({
    reducer: {
      student: studentReducer,
      AllStudent: AllStudentReducer,
      event: eventReducer,
      Admin_user: AdminReducer,
      Teacher_user: TeacherReducer,
    },
    devTools: process.env.NODE_ENV !== "production",
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
