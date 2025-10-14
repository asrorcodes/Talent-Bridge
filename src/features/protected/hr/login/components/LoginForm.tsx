"use client";
import React, { useState } from "react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useLogin } from "../hooks/useLogin";

const LoginForm = ({ goToForgot }: { goToForgot: () => void }) => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: loginMutate, isPending, error } = useLogin();

  const isFormValid = email.trim() !== "" && password.trim() !== "";

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error("Invalid email format!");
      return;
    }

    if (password.trim().length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }

    loginMutate(
      { email, password },
      {
        onSuccess: () => {
          toast.success("Login successful!");
          router.push("/hr/dashboard");
        },
        onError: (err: any) => {
          toast.error(err?.response?.data?.message || "Login failed!");
        },
      }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="pt-[28px] w-full flex flex-col justify-between gap-10"
    >
      <div className="flex flex-col gap-5">
        {/* Email */}
        <div className="relative w-full group">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#E2E6F5] bg-white py-4 px-4 pl-12 text-[16px]
              shadow-sm transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-[#07B012] focus:border-[#07B012]
              placeholder:text-[#99A7C4] group-hover:shadow-md"
          />
          <FaEnvelope
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#99A7C4] group-focus-within:text-[#07B012]"
            size={20}
          />
        </div>

        {/* Password */}
        <div className="relative w-full group">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-[#E2E6F5] bg-white py-4 px-4 pl-12 pr-12 text-[16px]
              shadow-sm transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-[#07B012] focus:border-[#07B012]
              placeholder:text-[#99A7C4] group-hover:shadow-md"
          />
          <FaLock
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#99A7C4] group-focus-within:text-[#07B012]"
            size={20}
          />
          <div
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#99A7C4] hover:text-[#07B012]"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
          </div>
        </div>

        {/* Forgot Password */}
        <button
          type="button"
          onClick={goToForgot}
          className="text-[#07B012] font-semibold hover:underline self-end text-[15px]"
        >
          Forgot password?
        </button>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!isFormValid || isPending}
        className={`w-full py-4 text-white rounded-xl font-semibold text-[16px] shadow-md transition-all duration-200 
          ${
            !isFormValid || isPending
              ? "bg-[#07B01266] cursor-not-allowed"
              : "bg-[#07B012] hover:bg-[#05930F] hover:shadow-lg"
          }`}
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
};

export default LoginForm;
