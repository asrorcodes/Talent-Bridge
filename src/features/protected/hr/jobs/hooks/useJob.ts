import { useQuery } from "@tanstack/react-query";
import { searchJobs } from "../api/jobApi";

export const useSearchJobs = (payload: {
  page: number;
  size: number;
}) => {
  return useQuery({
    queryKey: ["jobs", payload],
    queryFn: () => searchJobs(payload),
  });
};
