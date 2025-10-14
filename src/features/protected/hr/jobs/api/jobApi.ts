import axiosInstance from "@/shared/api/axiosInstance";

export type SearchJobsPayload = {
  hasAssessment: boolean;
  page: number;
  size: number;
};

export type CreateJobPayload = {
  title: string;
  description: string;
  roleId: number;
  skillIds: number[];
  workMode: "PART_TIME" | "FULL_TIME";
  minSalary: number;
  maxSalary: number;
};

export const searchJobs = async (data: SearchJobsPayload) => {
  const res = await axiosInstance.post("/hr/jobs/search", data);
  return res.data;
};

export const createJob = async (payload: CreateJobPayload) => {
  const res = await axiosInstance.post("/hr/jobs", payload);
  return res.data;
};

export const searchRoles = async (query: string) => {
  const res = await axiosInstance.get("/public/roles/search");
  return res.data;
};

export const searchSkills = async () => {
  const res = await axiosInstance.get("/public/skills");
  return res.data;
};
export const deleteJob = async (id: number) => {
  const res = await axiosInstance.delete(`/hr/jobs/${id}`);
  return res.data;
};
export const jobDetail = async (id: number) => {
  const res = await axiosInstance.post(`/hr/jobs/${id}/details`, {});
  return res.data;
};



