import axiosInstance from "@/shared/api/axiosInstance";

export const searchTalent = async () => {
  const res = await axiosInstance.post("/hr/talents/search", {});
  return res.data;
};

export const talentDetail = async (id: number) => {
  const res = await axiosInstance.get(`/hr/talents/${id}`);
  return res.data;
};
