import { useMutation } from "@tanstack/react-query";
import { registerStep2, Step2Payload } from "../api/step2";

export const useStep2 = () => {
  return useMutation({
    mutationFn: (data: Step2Payload) => registerStep2(data),
  });
};
