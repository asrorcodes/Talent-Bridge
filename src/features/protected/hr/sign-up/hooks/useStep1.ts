import { useMutation } from "@tanstack/react-query";
import { registerStep1, Step1Payload } from "../api/step1Aoi";

export const useStep1 = () => {
  return useMutation({
    mutationFn: (data: Step1Payload) => registerStep1(data),
  });
};