import { useMutation } from "@tanstack/react-query";
import { verifyEmail, VerifyEmailPayload } from "../api/veryfyEmail";

export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: (data: VerifyEmailPayload) => verifyEmail(data),
  });
};
