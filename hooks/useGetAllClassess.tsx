import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ApiServices } from "../components/ApiServices/ApiServices";
import { useAuthAdmin } from "@/lib/AuthUsers/AuthAdmin";
import { get_All_Classes } from "@/components/ApiServices/AllApiServices";
import { useAuthTeacher } from "@/lib/AuthUsers/AuthTeacher";
import { is } from "date-fns/locale";
// const fetchAllClasses = async () => {

//   const response = await axios.get(ApiServices?.get_all_classes);
//   return response?.data;
// };

const useGetAllClasses = () => {
  const { authAdmin } = useAuthAdmin();

  const isAdminLoginOrNot = Object.keys(authAdmin).length > 0;

  const { authTeacher } = useAuthTeacher();

  const adminId = isAdminLoginOrNot
    ? authAdmin?._id
    : authTeacher?.organizationId?._id;

  return useQuery({
    queryKey: ["allClasses", authAdmin?._id, authTeacher?.organizationId?._id],
    queryFn: async () => await get_All_Classes(adminId),
  });
};
export default useGetAllClasses;
