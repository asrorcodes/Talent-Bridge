"use client";

import { useState } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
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

  // ✅ barcha step ma'lumotlarini shu yerda saqlaymiz
  const [formData, setFormData] = useState<FormData>({
    roleId: 0,
    skills: [],
    jobTitle: "",
    jobDescription: "",
    jobType: "PART_TIME",
    minSalary: 0,
    maxSalary: 0,
  });

  // ✅ Har bir stepda kelgan data-ni yangilovchi funksiya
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
      console.log("📤 API ga yuborilayotgan data:", payload);
      await createJob(payload);
      console.log("Job created successfully");
      // Optionally: close modal, reset form, show success message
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
    } catch (error) {
      console.error("Error creating job:", error);
      // Optionally: show error message
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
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
  );
}