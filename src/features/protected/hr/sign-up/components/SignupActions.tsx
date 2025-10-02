"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStep1 } from "../hooks/useStep1";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";

interface SignupActionsProps {
  isFormValid: boolean;
  firstName: string;
  lastName: string;
  email: string;
  countryId: number | null;
  password: string;
  confirmPassword: string;
}

const SignupActions = ({
  isFormValid,
  firstName,
  lastName,
  email,
  countryId,
  password,
  confirmPassword,
}: SignupActionsProps) => {
  const router = useRouter();
  const step1Mutation = useStep1();

  const handleContinue = () => {
    if (!isFormValid || countryId === null) return;

    step1Mutation.mutate(
      { firstName, lastName, email, password, confirmPassword, countryId },
      {
        onSuccess: () => {
          toast.success("Sizga emailga tasdiqlash kodi yuborildi");
          router.push("/hr/sign-up/otp")
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.message || "Xatolik yuz berdi");
        },
      }
    );
  };

  return (
    <div className="w-full mt-12">
      <p className="text-[#697696] text-sm text-center w-full px-6">
        By registering or continuing to use the service, you agree to the{" "}
        <a href="#" className="text-[#07B012] underline">
          privacy policy
        </a>{" "}
        and consent to the processing of your personal data.
      </p>

      <button
        onClick={handleContinue}
        className={`w-full py-[16px] mt-3 flex items-center justify-center rounded-[12px] text-white text-[16px] font-[500] transition-all duration-300 ${
          isFormValid && !step1Mutation.isPending
            ? "bg-[#07B012]"
            : "bg-[#07B01280] cursor-not-allowed"
        }`}
        disabled={!isFormValid || step1Mutation.isPending}
        aria-disabled={!isFormValid || step1Mutation.isPending}
        aria-label="Continue with signup"
      >
        {step1Mutation.isPending ? (
          <Loader2 className="animate-spin w-5 h-5" />
        ) : (
          "Continue"
        )}
      </button>

      <div className="flex items-center justify-center pt-[16px] gap-[2px]">
        <p className="text-[#697696] text-[16px] font-[500]">
          Already have an account?{" "}
        </p>
        <Link
          href="/hr/login"
          className="text-[#07B012] text-[16px] font-[600] hover:underline"
        >
          Log in
        </Link>
      </div>
    </div>
  );
};

export default SignupActions;
