"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FiSearch } from "react-icons/fi";
import { useState } from "react";
import JobCard from "./JobCard";
import JobCreateModal from "./create-job/JobCreateModal"; // Adjust the import path as needed
import { FaCalendarCheck } from "react-icons/fa";
import { FaNoteSticky } from "react-icons/fa6";

const filterOptions = [
  "Location",
  "Minimum Overlapping Hours",
  "Rate Range",
  "Years of Experience",
];

const JobsPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedButton, setSelectedButton] = useState("withAssesment");
  const [hasAssessment, setHasAssessment] = useState(true);
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const selectWith = () => {
    setSelectedButton("withAssesment");
    setHasAssessment(true);
  };
  const selectWithOut = () => {
    setSelectedButton("withOutAssesment");
    setHasAssessment(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="w-full p-5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14] flex flex-col gap-4">
        <h2 className="text-slate-800 text-2xl font-bold leading-loose">
          Jobs
        </h2>

        {/* Search bar and button */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <div className="flex-1 flex items-center bg-white rounded-xl outline outline-1 outline-slate-200 h-12 px-3">
            <FiSearch className="text-slate-400 w-4 h-4" />
            <Input
              placeholder="UI UX designer"
              className="bg-transparent border-none focus:ring-0 focus:outline-none"
            />
          </div>
          <Button
            onClick={handleOpenModal}
            className="px-6 h-12 bg-[#07B012] hover:bg-green-600 text-white text-lg font-medium rounded-xl"
          >
            Create Job
          </Button>
        </div>

        {/* Filter dropdowns */}
        <div className="grid grid-cols-4 gap-3">
          {filterOptions.map((label, idx) => (
            <Select key={idx}>
              <SelectTrigger className="flex items-center justify-between p-3 bg-white rounded-[10px] outline outline-1 outline-slate-200">
                <SelectValue placeholder={label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Option 1">Option 1</SelectItem>
                <SelectItem value="Option 2">Option 2</SelectItem>
              </SelectContent>
            </Select>
          ))}
        </div>
        <div className="flex items-center gap-5">
          <div
            onClick={selectWith}
            className={`flex gap-2 items-center border-b-2 border-green-500 p-3 ${
              selectedButton === "withAssesment" ? "font-bold" : "text-gray-500"
            }`}
          >
            <FaNoteSticky />
            <button>Jobs with assessments</button>
          </div>
          <div
            onClick={selectWithOut}
            className={`flex gap-2 items-center border-b-2 border-green-500 p-3 ${
              selectedButton === "withOutAssesment"
                ? "font-bold"
                : "text-gray-500"
            }`}
          >
            <FaCalendarCheck />
            <button>Jobs without assessments</button>
          </div>
        </div>
      </div>

      {/* Job Cards */}
      <div className="grid grid-cols-1 gap-4 mt-4">
        <JobCard hasAssessment={hasAssessment} />
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={handleCloseModal}
        >
          <div
            className="relative bg-white rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <JobCreateModal />
          </div>
        </div>
      )}
    </div>
  );
};

export default JobsPage;
