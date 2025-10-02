"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import LoginBanner from "@/features/protected/hr/login/components/LoginBanner";
import { useVerifyEmail } from "@/features/protected/talent/signup/hooks/useVerifyEmail";

const Otp = () => {
  const [otp, setOtp] = useState<string>("");
  const router = useRouter();
  const verifyEmailMutation = useVerifyEmail();

  const handleSubmit = () => {
    if (otp.length !== 6) {
      toast.error("Iltimos, 6 xonali kod kiriting");
      return;
    }

    verifyEmailMutation.mutate(
      { verificationCode: otp },
      {
        onSuccess: () => {
          toast.success("Email tasdiqlandi ✅");
          router.push("/hr/sign-up/information");
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "Kod noto‘g‘ri ❌");
        },
      }
    );
  };

  return (
    <div className="flex bg-white">
      <LoginBanner />
      <div className="p-[64px] w-full flex justify-center min-h-screen">
        {/* Asosiy konteyner */}
        <div className="flex flex-col max-w-[552px] w-full h-full">
          {/* Header */}
          <div>
            <h2 className="text-[#282F3D] text-[28px] font-[700] mt-[28px]">
              Please check your email
            </h2>
            <p className="text-[#697696] text-[16px] font-[400] leading-[24px] pt-[8px]">
              Please check your email example@gmail.com for a validation code
              and enter it below to complete your account creation.
            </p>
          </div>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-3 my-10">
            {Array.from({ length: 6 }).map((_, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={otp?.[index] || ""}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/, "");
                  const otpArray = otp ? otp.split("") : Array(6).fill("");
                  otpArray[index] = val || "";
                  const newOtp = otpArray.join("");
                  setOtp(newOtp);

                  if (val) {
                    const nextInput = document.getElementById(
                      `otp-${index + 1}`
                    );
                    if (nextInput) (nextInput as HTMLInputElement).focus();
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !otp?.[index]) {
                    const prevInput = document.getElementById(
                      `otp-${index - 1}`
                    );
                    if (prevInput) (prevInput as HTMLInputElement).focus();
                  }
                }}
                id={`otp-${index}`}
                className="w-12 h-14 text-center text-2xl font-semibold border border-[#E2E6F5] rounded-lg focus:outline-none focus:border-[#07B012] transition"
              />
            ))}
          </div>

          {/* Tugmalar pastda turadi */}
          <div className="mt-auto">
            <button
              onClick={handleSubmit}
              type="button"
              disabled={otp.length !== 6 || verifyEmailMutation.isPending}
              className={`w-full py-3 rounded-[12px] font-medium text-[16px] transition-all duration-300 ${
                otp.length === 6 && !verifyEmailMutation.isPending
                  ? "bg-[#07B012] text-white hover:bg-[#06960F]"
                  : "bg-[#07B01280] text-white cursor-not-allowed"
              }`}
            >
              {verifyEmailMutation.isPending ? "Verifying..." : "Verify"}
            </button>

            <button
              onClick={() => router.push("/hr/sign-up")}
              className="w-full mt-3 py-3 border border-gray-300 rounded-[12px] font-medium text-[16px] transition-all duration-300"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Otp;
