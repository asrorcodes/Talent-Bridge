"use client";
import React, { useState } from "react";
import { FaEnvelope } from "react-icons/fa";

const ForgotPasswordForm = ({ goToLogin }: { goToLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const trimmed = email.trim();
  const isEmailFilled = Boolean(trimmed);

  return (
    <div className="pt-[28px] flex flex-col justify-between gap-64  items-end w-full">
      <div className="relative w-full">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-[12px] border border-[#E2E6F5] bg-white py-3 px-4 pl-12 focus:outline-none focus:ring-2 focus:ring-[#07B012] placeholder:text-[#697696]"
        />
        <FaEnvelope
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#99A7C4]"
          size={18}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4 w-full">
        <button
          type="button"
          onClick={goToLogin}
          className="w-1/2 py-3 bg-gray-200 rounded-[12px] font-medium text-[#282F3D] hover:bg-gray-300 transition-all duration-300"
        >
          Back to Login
        </button>
        <button
          type="button"
          className={`w-1/2 py-3 rounded-[12px] font-medium text-white transition-all duration-300 ${"bg-[#07B012] hover:bg-[#059A10]"}`}
        >
          Send reset link
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
