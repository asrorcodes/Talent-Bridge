"use client";
import { useEffect, useState } from "react";
import LoginBanner from "../../login/components/LoginBanner";
import SignupForm from "./SignupForm";
import SignupActions from "./SignupActions";

const SignUpHr = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [country, setCountry] = useState("");
  const [countryId, setCountryId] = useState<number | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    setIsFormValid(
      firstName.trim() !== "" &&
        lastName.trim() !== "" &&
        companyEmail.trim() !== "" &&
        country.trim() !== "" &&
        countryId !== null &&
        password.trim() !== "" &&
        confirmPassword.trim() !== "" &&
        password === confirmPassword
    );
  }, [
    firstName,
    lastName,
    companyEmail,
    country,
    countryId,
    password,
    confirmPassword,
  ]);

  return (
    <div className="flex bg-white">
      <LoginBanner />
      <div className="p-[64px] w-full flex justify-center min-h-screen">
        <div className="flex flex-col justify-between max-w-[552px] w-full h-full">
          <div>
            <h2 className="text-[#282F3D] text-[28px] font-[700] mt-[28px]">
              Create your company account
            </h2>
            <p className="text-[#697696] text-[16px] font-[400] leading-[24px] pt-[8px]">
              Discover global talent and hire within 48 hours.
            </p>
            <SignupForm
              firstName={firstName}
              lastName={lastName}
              companyEmail={companyEmail}
              country={country}
              countryId={countryId}
              password={password}
              confirmPassword={confirmPassword}
              setFirstName={setFirstName}
              setLastName={setLastName}
              setCompanyEmail={setCompanyEmail}
              setCountry={setCountry}
              setCountryId={setCountryId}
              setPassword={setPassword}
              setConfirmPassword={setConfirmPassword}
            />
          </div>
          <SignupActions
            isFormValid={isFormValid}
            firstName={firstName}
            lastName={lastName}
            email={companyEmail}
            countryId={countryId}
            password={password}
            confirmPassword={confirmPassword}
          />
        </div>
      </div>
    </div>
  );
};

export default SignUpHr;
