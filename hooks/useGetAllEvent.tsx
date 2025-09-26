import React, { use } from "react";
import axios from "axios";
import { ApiServices } from "../components/ApiServices/ApiServices";
import { useQuery } from "@tanstack/react-query";
const useGetAllEvent = () => {
  const getAllEvents = async () => {
    const response = await axios.get(ApiServices?.get_All_Events);
    return response?.data?.data;
  };
  return useQuery({
    queryKey: ["getAllEvents"],
    queryFn: getAllEvents,
  });
};

export default useGetAllEvent;
