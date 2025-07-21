import React from "react";
import { CompanyCard, ProfileCard } from "../index";

const GeneralInfo = () => {
  return (
    <div className="flex justify-between">
      <CompanyCard />
      <ProfileCard />
    </div>
  );
};

export default GeneralInfo;
