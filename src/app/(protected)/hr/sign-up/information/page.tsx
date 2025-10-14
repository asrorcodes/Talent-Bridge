"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import LoginBanner from "@/features/protected/hr/login/components/LoginBanner";
import { useStep2 } from "@/features/protected/hr/sign-up/hooks/useStep2";

const Information = () => {
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const router = useRouter();
  const step2Mutation = useStep2();

  const handleSubmit = () => {
    if (!companyName) {
      toast.error("Please enter your company name");
      return;
    }

    step2Mutation.mutate(
      { companyName, companyWebsite },
      {
        onSuccess: () => {
          toast.success("Company info saved ✅");
          router.push("/hr/dashboard");
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Something went wrong ❌"
          );
        },
      }
    );
  };

  return (
    <div className="flex bg-white min-h-screen">
      <LoginBanner />
      <div className="p-[64px] w-full flex justify-center">
        <div className="flex flex-col max-w-[552px] w-full h-full">
          {/* Header */}
          <div>
            <h2 className="text-[#282F3D] text-[32px] font-[700] mt-[28px]">
              Company Information
            </h2>
            <p className="text-[#697696] text-[16px] font-[400] leading-[24px] pt-[8px]">
              We’re almost there! Please provide a few details about your
              company to complete the setup.
            </p>
          </div>

          {/* Form */}
          <form
            className="mt-12 space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col">
              <label className="text-[#282F3D] text-[15px] font-medium mb-2">
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. SoftIT Solutions"
                className="px-4 py-3 rounded-[12px] border border-[#E2E6F5] text-[#282F3D] focus:outline-none focus:border-[#07B012] focus:ring-2 focus:ring-[#07B01240] transition shadow-sm placeholder:text-[#9CA3AF]"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[#282F3D] text-[15px] font-medium mb-2">
                Company Website
              </label>
              <input
                type="url"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
                placeholder="https://www.yourcompany.com"
                className="px-4 py-3 rounded-[12px] border border-[#E2E6F5] text-[#282F3D] focus:outline-none focus:border-[#07B012] focus:ring-2 focus:ring-[#07B01240] transition shadow-sm placeholder:text-[#9CA3AF]"
              />
            </div>
          </form>

          {/* Button pastda turadi */}
          <div className="mt-auto pt-12">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={step2Mutation.isPending}
              className={`w-full py-3 rounded-[12px] font-medium text-[16px] transition-all duration-300 shadow-md ${
                step2Mutation.isPending
                  ? "bg-[#07B01280] cursor-not-allowed text-white"
                  : "bg-[#07B012] text-white hover:bg-[#06960F] hover:shadow-lg"
              }`}
            >
              {step2Mutation.isPending ? "Saving..." : "Continue"}
            </button>

            <p className="text-center text-[#697696] text-sm mt-4">
              You can update this information later in your dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Information;
