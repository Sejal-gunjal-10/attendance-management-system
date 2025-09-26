 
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

const AuthStudentContext = createContext<any>(null);

export const AuthStudentSProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [authStudent, setAuthStudent] = useState({});
  const [studentloginData, setStudentLoginData] = useState(false);
  const [studentId, setStudentId] = useState("");

  // ✅ Fetch current student profile
  const fetchStudentProfile = useCallback(async () => {
    try {
      const response = await axios.get(ApiServices?.student_profile, {
        withCredentials: true,
      });

      if (response?.status === 200) {
        setAuthStudent(response?.data?.data);
        setStudentLoginData(true);
      } else {
        setAuthStudent({});
        setStudentLoginData(false);
      }
    } catch (error) {
      setAuthStudent({});
      setStudentLoginData(false);
    }
  }, []);

 
  useEffect(() => {
    fetchStudentProfile();
  }, [studentloginData, fetchStudentProfile]);

  return (
    <AuthStudentContext.Provider
      value={{
        authStudent,
        setAuthStudent,
        studentloginData,
        setStudentLoginData,
        studentId,
        setStudentId,
        // expose logout function
        fetchStudentProfile, // expose fetch in case needed after login
      }}
    >
      {children}
    </AuthStudentContext.Provider>
  );
};

// ✅ Custom hook
export const useAuthStudent = () => useContext(AuthStudentContext);
