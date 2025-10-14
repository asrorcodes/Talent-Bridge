"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import JobCreateSteps from "@/features/protected/hr/jobs/components/JobCreateSteps";

interface StepTwoProps {
  data: any;
  onBack: () => void;
  onSubmit: (step2Data?: any) => void;
  updateData: (data: any) => void;
  isSubmitting: boolean;
}

export default function StepTwo({
  data,
  onBack,
  onSubmit,
  updateData,
  isSubmitting,
}: StepTwoProps) {
  const [currentStep] = useState<string>("Job Details");
  const [jobTitle, setJobTitle] = useState(data.jobTitle || "");
  const [jobDescription, setJobDescription] = useState(
    data.jobDescription || ""
  );
  const [jobType, setJobType] = useState<"PART_TIME" | "FULL_TIME">(
    data.jobType || "PART_TIME"
  );
  const [minSalary, setMinSalary] = useState<string>(
    data.minSalary ? String(data.minSalary) : ""
  );
  const [maxSalary, setMaxSalary] = useState<string>(
    data.maxSalary ? String(data.maxSalary) : ""
  );
  const [salaryError, setSalaryError] = useState<string>("");

  const validateSalary = (): string => {
    const min = Number(minSalary);
    const max = Number(maxSalary);
    if (!minSalary || !maxSalary) {
      return "Minimum and maximum salary are required.";
    }
    if (isNaN(min) || isNaN(max) || min <= 0 || max <= 0) {
      return "Salaries must be positive numbers.";
    }
    if (min > max) {
      return "Minimum salary cannot be greater than maximum salary.";
    }
    return "";
  };

  const updateSalaryError = () => {
    const error = validateSalary();
    setSalaryError(error);
  };

  useEffect(() => {
    updateSalaryError();
  }, [minSalary, maxSalary]);

  const handleFinish = () => {
    const error = validateSalary();
    if (error) {
      setSalaryError(error);
      return;
    }

    if (!jobTitle.trim() || !jobDescription.trim()) {
      return;
    }

    const step2Data = {
      jobTitle,
      jobDescription,
      jobType,
      minSalary: Number(minSalary),
      maxSalary: Number(maxSalary),
    };

    updateData(step2Data);
    onSubmit(step2Data);
  };

  const isSalaryValid = () => validateSalary() === "";

  const isSubmitDisabled =
    isSubmitting ||
    !jobTitle.trim() ||
    !jobDescription.trim() ||
    !isSalaryValid();

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold">Create job post</h1>
      <p className="mt-2 mb-10 text-gray-400">
        Let’s prepare the job information to find right talent.
      </p>

      <JobCreateSteps currentStep={currentStep} />

      <div className="mb-4">
        <label className="font-medium">Job title*</label>
        <input
          className="w-full border rounded-md p-2"
          placeholder="Web Designer"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <label className="font-medium">Job description*</label>
        <textarea
          className="w-full border rounded-md p-2 h-32"
          placeholder="Write description..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>

      {/* Job type field */}
      <h1 className="font-bold my-2">Job type*</h1>
      <div className="w-full mb-6">
        <Select
          value={jobType}
          onValueChange={(value) =>
            setJobType(value as "PART_TIME" | "FULL_TIME")
          }
        >
          <SelectTrigger className="flex items-center justify-between p-3 bg-white rounded-[10px] outline outline-1 outline-slate-200">
            <SelectValue placeholder="Select job type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PART_TIME">Part time</SelectItem>
            <SelectItem value="FULL_TIME">Full time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Salary fields */}
      <div className="flex justify-between gap-4 mb-6">
        <div className="flex-1">
          <h1 className="font-bold my-2">Minimum Salary*</h1>
          <input
            type="number"
            placeholder="100"
            value={minSalary}
            onChange={(e) => setMinSalary(e.target.value)}
            min="0"
            step="1"
            className="w-full border rounded-[10px] p-3 outline outline-1 outline-slate-200"
          />
        </div>
        <div className="flex-1">
          <h1 className="font-bold my-2">Maximum Salary*</h1>
          <input
            type="number"
            placeholder="1000"
            value={maxSalary}
            onChange={(e) => setMaxSalary(e.target.value)}
            min="0"
            step="1"
            className="w-full border rounded-[10px] p-3 outline outline-1 outline-slate-200"
          />
        </div>
      </div>
      {salaryError && (
        <p className="text-red-500 text-sm mb-4">{salaryError}</p>
      )}

      {/* Navigation buttons */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-2 border border-green-400 text-green-600 rounded-md hover:bg-green-50"
          disabled={isSubmitting}
        >
          ← Back
        </button>
        <button
          onClick={handleFinish}
          disabled={isSubmitDisabled}
          className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "Submit "}
        </button>
      </div>
    </div>
  );
}
