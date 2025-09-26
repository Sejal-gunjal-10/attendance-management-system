"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import axios from "axios";
import { ApiServices } from "@/components/ApiServices/ApiServices";
import { usePathname } from "next/navigation";

const AuthTeacherContext = createContext<any>(null);
export const AuthTeacherProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [authTeacher, setAuthTeacher] = useState({});
  const [loginTeacherData, setLoginTeacherData] = useState({});

  const pathname = usePathname();

  const authTeacherUser = useCallback(async () => {
    try {
      const response = await axios.get(ApiServices?.get_Teacher_Profile, {
        withCredentials: true,
      });
      if (response?.status === 200) {
        setAuthTeacher(response?.data?.data);
      }
    } catch (error) {}
  }, []);

  useEffect(() => {
    authTeacherUser();
  }, [loginTeacherData]);

  return (
    <AuthTeacherContext.Provider value={{ authTeacher, setLoginTeacherData,authTeacherUser }}>
      {children}
    </AuthTeacherContext.Provider>
  );
};

export const useAuthTeacher = () => {
  return useContext(AuthTeacherContext);
};
