"use client";

import { useState } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import JobCreateSuccess from "./JobCreateSuccess"; // ✅ qo‘shildi
import { createJob, type CreateJobPayload } from "../../api/jobApi";

interface FormData {
  roleId: number;
  skills: number[];
  jobTitle: string;
  jobDescription: string;
  jobType: "PART_TIME" | "FULL_TIME";
  minSalary: number;
  maxSalary: number;
}

export default function JobCreateModal() {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // ✅ yangi holat

  const [formData, setFormData] = useState<FormData>({
    roleId: 0,
    skills: [],
    jobTitle: "",
    jobDescription: "",
    jobType: "PART_TIME",
    minSalary: 0,
    maxSalary: 0,
  });

  const updateFormData = (newData: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const handleSubmit = async (step2Data?: Partial<FormData>) => {
    setIsSubmitting(true);
    try {
      const fullData = { ...formData, ...step2Data };
      const payload: CreateJobPayload = {
        title: fullData.jobTitle,
        description: fullData.jobDescription,
        roleId: fullData.roleId,
        skillIds: fullData.skills,
        workMode: fullData.jobType,
        minSalary: fullData.minSalary,
        maxSalary: fullData.maxSalary,
      };

      await createJob(payload);

      // Formani tozalaymiz
      setStep(1);
      setFormData({
        roleId: 0,
        skills: [],
        jobTitle: "",
        jobDescription: "",
        jobType: "PART_TIME",
        minSalary: 0,
        maxSalary: 0,
      });

      // ✅ Success modalni ochamiz
      setIsSuccess(true);
    } catch (error) {
      console.error("❌ Error creating job:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <div className="w-[1000px] h-[600px] bg-white rounded-xl p-6 overflow-y-auto">
        {step === 1 && (
          <StepOne
            data={formData}
            onNext={() => setStep(2)}
            onBack={() => {}}
            updateData={updateFormData}
          />
        )}
        {step === 2 && (
          <StepTwo
            data={formData}
            onBack={() => setStep(1)}
            onSubmit={handleSubmit}
            updateData={updateFormData}
            isSubmitting={isSubmitting}
          />
        )}
      </div>

      {/* ✅ JobCreateSuccess modali */}
      {isSuccess && <JobCreateSuccess onClose={() => setIsSuccess(false)} />}
    </div>
  );
}
