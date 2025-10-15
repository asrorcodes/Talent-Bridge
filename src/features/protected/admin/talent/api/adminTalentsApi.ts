import axiosInstance from "@/shared/api/axiosInstance";

export const adminTalents = async (page: number, size: number, search = "") => {
  const res = await axiosInstance.get(
    `/talent/profile/search?searchText=${search}&page=${page}&size=${size}`
  );
  return res.data;
};

export const adminTalentsInfo = async (talentId: number) => {
  const res = await axiosInstance.get(`/talent/profile/${talentId}`);
  return res.data;
};
