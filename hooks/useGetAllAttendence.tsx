import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ApiServices } from "../components/ApiServices/ApiServices";

const fetchAllClasses = async () => {
  const response = await axios.get(
    ApiServices?.get_All_Students_With_Attendance,
  );
  return response?.data?.data;
};

const useGetAllAttendence = () => {
  return useQuery({
    queryKey: ["allAttendence"],
    queryFn: fetchAllClasses,
  });
};
export default useGetAllAttendence;
