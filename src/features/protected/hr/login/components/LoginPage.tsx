"use client";
import { useState, useEffect } from "react";
import LoginBanner from "./LoginBanner";
import LoginForm from "./LoginForm";
import LoginActions from "./LoginActions";
import { Toaster } from "react-hot-toast";
import SocialLoginButtons from "@/features/protected/talent/login/components/SocialLoginButtons";
import ForgotPasswordForm from "./ForgotPasswordForm";
import Link from "next/link";

const LoginPage = () => {
  const [step, setStep] = useState<"LOGIN" | "FORGOT">("LOGIN");

  const stepContent = {
    LOGIN: {
      title: "Welcome back!",
      description:
        "Sign in to explore remote jobs at top companies, connect with a thriving community, and unlock exclusive learning perks.",
    },
    FORGOT: {
      title: "Forgot your password?",
      description:
        "Enter your email address below and we’ll send you password reset instructions.",
    },
  };

  return (
    <div className="flex h-screen bg-white">
      <Toaster position="top-right" reverseOrder={false} />
      <LoginBanner />
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[600px] mx-auto lg:py-[64px] py-4 px-5 flex flex-col min-h-screen">
          <div className="flex-grow">
            <h2 className="text-[#282F3D] text-[28px] font-[700] mt-[28px]">
              {stepContent[step].title}
            </h2>
            <p className="text-[#697696] mt-2 text-[16px]">
              {stepContent[step].description}
            </p>

            {step === "LOGIN" && (
              <LoginForm goToForgot={() => setStep("FORGOT")} />
            )}

            {step === "FORGOT" && (
              <ForgotPasswordForm goToLogin={() => setStep("LOGIN")} />
            )}

            <SocialLoginButtons />

            <div className="text-center mt-4 text-[14px]">
              <span className="text-[#697696]">Don’t have an account?</span>{" "}
              <Link
                href="/hr/sign-up"
                className="text-[#07B012] font-semibold hover:underline"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
