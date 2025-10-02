import { useMutation } from "@tanstack/react-query";
import { login, LoginPayload } from "../api/loginApi";

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginPayload) => login(data),
  });
};
