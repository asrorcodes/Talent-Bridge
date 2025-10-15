// api/adminRoleApi.ts
import axiosInstance from "@/shared/api/axiosInstance";

export const adminRoles = async (page: number, size: number, search = "") => {
  const res = await axiosInstance.get(
    `/roles?search=${search}&page=${page}&size=${size}`
  );
  return res.data;
};

export const adminRolesCreate = async (data: { name: string; description: string }) => {
  const res = await axiosInstance.post("/roles", data);
  return res.data;
};

export const adminRolesUpdate = async (id: string, data: { name: string; description: string }) => {
  const res = await axiosInstance.put(`/roles/${id}`, data);
  return res.data;
};

// Agar delete kerak bo'lsa:
export const adminRolesDelete = async (id: string) => {
  const res = await axiosInstance.delete(`/roles/${id}`);
  return res.data;
};