import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { ApiServices } from "@/components/ApiServices/ApiServices";

const getAllStudents = async () => {
  const response = await axios.get(ApiServices?.get_All_Students);
  return response?.data?.data;
};

const useGetAllStudents = () => {
  return useQuery({
    queryKey: ["getAllStudents"],
    queryFn: getAllStudents,
  });
};

export default useGetAllStudents;
