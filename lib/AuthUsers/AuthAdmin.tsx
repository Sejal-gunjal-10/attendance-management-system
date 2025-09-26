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

const AuthAdminContext = createContext<any>(null);
export const AuthAdminProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [authAdmin, setAuthAdmin] = useState({});

  const [authloading, setAuthLoading] = useState(false);

  const pathname = usePathname();

  const [loginadmindata, setloginadmindata] = useState({});

  const authAdminUser = useCallback(async () => {
    try {
      setAuthLoading(true);
      const response = await axios.get(ApiServices?.get_Admin_Profile, {
        withCredentials: true,
      });
      if (response?.status === 200) {
        setAuthAdmin(response?.data?.data);
        setAuthLoading(false);
      }
    } catch (error) {
      setAuthAdmin({});
      setAuthLoading(false);
      console.error("Failed to fetch admin users", error);
    }
  }, []);

  useEffect(() => {
    authAdminUser();
  }, [loginadmindata]);

  return (
    <AuthAdminContext.Provider
      value={{
        authAdmin,
        setloginadmindata,
        loginadmindata,
        authloading,
        authAdminUser,
      
      }}
    >
      {children}
    </AuthAdminContext.Provider>
  );
};

export const useAuthAdmin = () => {
  return useContext(AuthAdminContext);
};
