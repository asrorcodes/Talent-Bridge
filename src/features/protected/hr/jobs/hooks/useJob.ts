import { useQuery } from "@tanstack/react-query";
import { searchJobs } from "../api/jobApi";

export const useSearchJobs = (payload: {
  page: number;
  size: number;
  hasAssessment: boolean;
}) => {
  return useQuery({
    queryKey: ["jobs", payload],
    queryFn: () => searchJobs(payload),
  });
};
export const useSearchJobs2 = (payload: {
  page: number;
  size: number;
  hasAssessment: boolean;
}) => {
  return useQuery({
    queryKey: ["jobs", payload],
    queryFn: () => searchJobs(payload),
  });
};
