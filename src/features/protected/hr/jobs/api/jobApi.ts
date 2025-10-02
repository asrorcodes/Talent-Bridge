import axiosInstance from "@/shared/api/axiosInstance";

export type SearchJobsPayload = {
  page: number;
  size: number;
};

export const searchJobs = async (data: SearchJobsPayload) => {
  const res = await axiosInstance.post("/hr/jobs/search", data);
  return res.data;
};
