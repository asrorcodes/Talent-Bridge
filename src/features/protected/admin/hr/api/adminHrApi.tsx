import axiosInstance from "@/shared/api/axiosInstance";

export const adminHr = async (page: number, size: number, search = "") => {
  const res = await axiosInstance.get(
    `/admin/hrs?search=${search}&page=${page}&size=${size}&sortBy=createdAt&sortDirection=DESC`
  );
  return res.data;
};

export const adminHrInfo = async (hrid: number) => {
  const res = await axiosInstance.get(`/admin/hrs/${hrid}`);
  return res.data;
};

export const adminHrJobs = async (hrid: number) => {
  const res = await axiosInstance.get(`/admin/hrs/${hrid}/jobs?page=0&size=10`);
  return res.data;
};

export const adminHrUpdate = async (hrid: number, data:any) => {
  const res = await axiosInstance.put(`/admin/hrs/${hrid}/credentials` , data);
  return res.data;
};