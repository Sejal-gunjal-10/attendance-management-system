import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { ApiServices } from "../components/ApiServices/ApiServices";
export const useGetMonthlyWise = () => {
  const fetchAllClasses = async () => {
    const response = await axios.get(
      ApiServices?.get_All_Students_With_Monthly_Wise,
    );
    return response?.data?.data;
  };

  return useQuery({
    queryKey: ["getAllClasses"],
    queryFn: fetchAllClasses,
  });
};
