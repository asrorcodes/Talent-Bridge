"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import JobCreateSteps from "@/features/protected/hr/jobs/components/JobCreateSteps";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { searchRoles, searchSkills } from "../../api/jobApi";

interface Role {
  id: number;
  name: string;
  description: string;
}

interface Skill {
  id: number;
  name: string;
  description: string;
  adminApproved: boolean;
}

interface StepOneProps {
  data: {
    roleId?: number;
    skills?: number[];
  };
  onNext: () => void;
  onBack: () => void;
  updateData: (data: Partial<{ roleId: number; skills: number[] }>) => void;
}

const StepOne = ({ data, onNext, onBack, updateData }: StepOneProps) => {
  const [currentStep] = useState<string>("Basic Info");
  const [roleId, setRoleId] = useState<number>(data.roleId || 0);
  const [skills, setSkills] = useState<number[]>(data.skills || []);
  const [inputValue, setInputValue] = useState("");
  const [roles, setRoles] = useState<Role[]>([]);
  const [skillsList, setSkillsList] = useState<Skill[]>([]);

  const allRoles = async () => {
    const response = await searchRoles("");
    setRoles(response?.data || []);
  };

  const allSkills = async () => {
    const response = await searchSkills();
    setSkillsList(response?.data || []);
  };

  useEffect(() => {
    allRoles();
    allSkills();
  }, []);

  // ✅ Skill qo‘shish
  const addSkill = (skillName: string) => {
    const trimmed = skillName.trim();
    if (!trimmed) return;

    const existingSkill = skillsList.find(
      (s) => s.name.toLowerCase() === trimmed.toLowerCase() && s.adminApproved
    );
    if (!existingSkill) {
      // Only add approved existing skills
      return;
    }

    if (!skills.includes(existingSkill.id)) {
      setSkills([...skills, existingSkill.id]);
    }
    setInputValue("");
  };

  // ✅ Skill o‘chirish
  const removeSkill = (skillId: number) => {
    setSkills(skills.filter((s) => s !== skillId));
  };

  const getSkillName = (skillId: number) => {
    return skillsList.find((s) => s.id === skillId)?.name || "Unknown";
  };

  // ✅ Enter bilan skill qo‘shish
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(inputValue);
    }
  };

  // ✅ Continue bosilganda formani parentga yuborish
  const handleContinue = () => {
    updateData({ roleId, skills });
    onNext();
  };

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold">Create job post</h1>
      <p className="mt-2 mb-10 text-gray-400">
        Let’s prepare the job information to find right talent.
      </p>

      <JobCreateSteps currentStep={currentStep} />

      {/* Role field */}
      <h1 className="font-bold my-2">Role*</h1>
      <div className="w-full mb-6">
        <Select
          onValueChange={(value: string) => setRoleId(Number(value))}
          value={roleId ? roleId.toString() : ""}
        >
          <SelectTrigger className="flex items-center justify-between p-3 bg-white rounded-[10px] outline outline-1 outline-slate-200">
            <SelectValue placeholder="Enter your role" />
          </SelectTrigger>
          <SelectContent className="overflow-y-auto max-h-60">
            {roles.map((roleItem) => (
              <SelectItem key={roleItem.id} value={roleItem.id.toString()}>
                {roleItem.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Skills field */}
      <h1 className="font-bold my-2">Skills*</h1>
      <div className="w-full">
        {/* Tag input field */}
        <div className="flex flex-wrap items-center min-h-[50px] p-2 bg-white rounded-[10px] outline outline-1 outline-slate-200 focus-within:ring-2 focus-within:ring-blue-500">
          {skills.map((skillId) => {
            const skillName = getSkillName(skillId);
            return (
              <span
                key={skillId}
                className="flex items-center bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm mr-2 mb-2"
              >
                {skillName}
                <button
                  type="button"
                  onClick={() => removeSkill(skillId)}
                  className="ml-1 hover:text-blue-900"
                >
                  <X size={14} />
                </button>
              </span>
            );
          })}

          <input
            type="text"
            placeholder="Type a skill and press Enter"
            className="flex-1 outline-none min-w-[100px] text-sm p-1"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        {/* Suggested skills */}
        <div className="mt-3">
          <p className="text-sm font-medium text-gray-600 mb-2">Suggested:</p>
          <div className="flex flex-wrap gap-2">
            {skillsList
              .filter((skill) => skill.adminApproved)
              .map((skill) => (
                <button
                  type="button"
                  key={skill.id}
                  onClick={() => addSkill(skill.name)}
                  className="px-3 py-1 border border-gray-300 rounded-full text-sm hover:bg-blue-50 transition"
                >
                  {skill.name}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between items-center mt-8">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 py-2 px-5 border border-green-300 text-green-600 rounded-md hover:bg-green-50 transition"
        >
          <FaArrowLeftLong className="text-green-600" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleContinue}
          className="py-2 px-8 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
          disabled={!roleId || skills.length === 0}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default StepOne;