import axiosInstance from "@/shared/api/axiosInstance";

export const jobAssesment = async (id: number) => {
  const res = await axiosInstance.get(`/hr/jobs/${id}/assessments`);
  return res.data;
};
export const jobAssesmentTalents = async (id: number) => {
  const res = await axiosInstance.get(`/hr/assessments/${id}/talents`);
  return res.data;
};

export const viewResult = async (assesmentId: number, userid: number) => {
  const res = await axiosInstance.get(
    `/hr/assessments/${assesmentId}/talents/${userid}`
  );
  return res.data;
};

export const assesmentCreate = async (data: any) => {
  const res = await axiosInstance.post("/hr/assessments", data);
  return res.data;
};

export const assesmentCreateGet = async (id: number) => {
  const res = await axiosInstance.get(`/hr/assessments/${id}`);
  return res.data;
};

export const assesmentGenerate = async (id: number) => {
  const res =
    await axiosInstance.post(`/hr/assessment-stages/${id}/generate-questions
`);
  return res.data;
};

export const assesmentQuestionGET = async (id: number) => {
  const res = await axiosInstance.get(`/hr/assessment-stages/${id}/questions`);
  return res.data;
};
