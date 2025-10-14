import axiosInstance from "@/shared/api/axiosInstance";

export type Step2Payload = {
  companyName: string;
  companyWebsite: string;
};

export const registerStep2 = async (data: Step2Payload) => {
  const res = await axiosInstance.post("/auth/hr/register/step2", data);
  localStorage.setItem("accessToken", res.data.data.accessToken);
  localStorage.setItem("registrationStep", res.data.data.registrationStep);
  return res.data;
};
