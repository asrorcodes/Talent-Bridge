"use client";
import React, { useState } from "react";
import registerEmail from "@/assets/icons/registerEmail.svg";
import registerPassword from "@/assets/icons/registerPassword.svg";
import { FaEye, FaEyeSlash, FaMapMarkerAlt } from "react-icons/fa";
import { usePublicCountries } from "@/hooks/publicHooks/usePublicCountries";
import { Loader2 } from "lucide-react";

interface SignupFormProps {
  firstName: string;
  lastName: string;
  companyEmail: string;
  country: string;
  countryId: number | null;
  password: string;
  confirmPassword: string;
  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  setCompanyEmail: (value: string) => void;
  setCountry: (value: string) => void;
  setCountryId: (value: number | null) => void;
  setPassword: (value: string) => void;
  setConfirmPassword: (value: string) => void;
}

const SignupForm = ({
  firstName,
  lastName,
  companyEmail,
  country,
  countryId,
  password,
  confirmPassword,
  setFirstName,
  setLastName,
  setCompanyEmail,
  setCountry,
  setCountryId,
  setPassword,
  setConfirmPassword,
}: SignupFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { data: countries, isFetching: countriesLoading } = usePublicCountries(country);

  const renderInput = (
    type: string,
    placeholder: string,
    value: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    className = "",
    icon?: string,
    ariaLabel?: string
  ) => (
    <div className="relative w-full">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={
          icon
            ? {
                backgroundImage: `url(${icon})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "16px center",
                paddingLeft: "45px",
              }
            : undefined
        }
        className={`py-[14px] px-[16px] w-full bg-white rounded-[12px] border border-[#E2E6F5] focus:outline-[#99A7C4] placeholder:text-[#697696] ${className}`}
        aria-label={ariaLabel}
        required
      />
    </div>
  );

  return (
    <div className="pt-[28px] flex flex-col items-end w-full">
      {renderInput(
        "text",
        "Enter your first name",
        firstName,
        (e) => setFirstName(e.target.value),
        "",
        undefined,
        "First name"
      )}

      {renderInput(
        "text",
        "Enter your last name",
        lastName,
        (e) => setLastName(e.target.value),
        "mt-4",
        undefined,
        "Last name"
      )}

      {renderInput(
        "email",
        "Enter your company email",
        companyEmail,
        (e) => setCompanyEmail(e.target.value),
        "mt-4",
        registerEmail.src,
        "Company email"
      )}

      {/* Country input */}
      <div className="relative w-full mt-4">
        <div className="relative">
          <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#697696]" />
          <input
            type="text"
            placeholder="Search for your country"
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setCountryId(null); // Reset countryId when typing
              setIsDropdownOpen(true);
            }}
            className="py-[14px] pl-[45px] pr-[16px] w-full bg-white rounded-[12px] border border-[#E2E6F5] focus:outline-[#99A7C4] placeholder:text-[#697696]"
            aria-label="Country"
            required
          />
        </div>

        {isDropdownOpen && (
          <ul className="absolute z-20 w-full bg-white border rounded max-h-44 overflow-y-auto mt-1 shadow-md">
            {countriesLoading ? (
              <li className="flex justify-center py-3">
                <Loader2 className="animate-spin w-5 h-5 text-green-500" />
              </li>
            ) : countries && countries.length > 0 ? (
              countries.map((c) => (
                <li
                  key={c.id}
                  className="px-3 py-2 hover:bg-green-100 cursor-pointer"
                  onClick={() => {
                    setCountry(c.name);
                    setCountryId(c.id);
                    setIsDropdownOpen(false);
                  }}
                >
                  {c.name}
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-gray-400">No results</li>
            )}
          </ul>
        )}
      </div>

      {/* Password input with eye icon */}
      <div className="relative w-full mt-4">
        {renderInput(
          showPassword ? "text" : "password",
          "Create your password",
          password,
          (e) => setPassword(e.target.value),
          "pr-10",
          registerPassword.src,
          "Password"
        )}
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#697696]"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
        </button>
      </div>

      {/* Confirm password input with eye icon */}
      <div className="relative w-full mt-4">
        {renderInput(
          showConfirmPassword ? "text" : "password",
          "Confirm your password",
          confirmPassword,
          (e) => setConfirmPassword(e.target.value),
          "pr-10",
          registerPassword.src,
          "Confirm password"
        )}
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#697696]"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
        >
          {showConfirmPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
        </button>
      </div>
    </div>
  );
};

export default SignupForm;