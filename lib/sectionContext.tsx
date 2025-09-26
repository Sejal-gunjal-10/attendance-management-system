"use client";
import { createContext, useContext, useState } from "react";
import axios from "axios";
import { ApiServices } from "@/components/ApiServices/ApiServices";
import { useCallback, useEffect } from "react";
import {
  setAllStudent,
  setMonthlyWiseAttendence,
} from "@/components/AllSlices/AllStudentSlice";
import { useAppDispatch } from "./store";
import { get_Class_Wise_Section } from "@/components/ApiServices/AllApiServices";

const SectionsContext = createContext<any>(null);
export const SectionsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const dispatch = useAppDispatch();
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [sections, setSections] = useState<string[]>([]);

  const fetchSections = useCallback(
    async (className: string, OrganizationId: string) => {
      setSelectedClass(className);
      try {
        const response = await get_Class_Wise_Section(
          className,
          OrganizationId,
        );
        setSections(response?.data || []);
      } catch (error) {
        console.error("Error fetching sections:", error);
      }
    },
    [selectedClass],
  );

  const fetch_Data_Class_And_Section_Wise = useCallback(
    async (className: string, OrganizationId: string, sectionName?: string) => {
      try {
        const url = sectionName
          ? `${ApiServices?.get_student_class_and_section_wise}?Class=${className}&organizationId=${OrganizationId}&Section=${sectionName}`
          : `${ApiServices?.get_student_class_and_section_wise}?Class=${className}&organizationId=${OrganizationId}`;

        const response = await axios.get(url);
        dispatch(setAllStudent(response.data?.data || []));
      } catch (error) {
        console.error("Error fetching students:", error);
      }
    },
    [],
  );

  const get_Class_And_Section_Wise_Monthly_Attendance = useCallback(
    async (className: string, sectionName: string) => {
      try {
        const response = await axios.get(
          `${ApiServices?.get_Class_And_Section_Wise_Attendance}?ClassName=${className}&section=${sectionName}`,
        );
        dispatch(setMonthlyWiseAttendence(response.data?.data || []));
      } catch (error) {
        console.error("Error fetching sections:", error);
      }
    },
    [],
  );

  return (
    <SectionsContext.Provider
      value={{
        selectedClass,
        sections,
        fetchSections,
        fetch_Data_Class_And_Section_Wise,
        //  get_Class_And_Section_Wise_Attendance ,
        get_Class_And_Section_Wise_Monthly_Attendance,
      }}
    >
      {children}
    </SectionsContext.Provider>
  );
};

export const useSections = () => {
  return useContext(SectionsContext);
};
