"use client";

import React, { useState } from "react";
import ProfileMainHeading from "./ProfileMainHeading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import WorkExperienceForm from "./WorkExperienceForm";
import {
  useAddWorkExperience,
  useDeleteWorkExperience,
  useUpdateWorkExperience,
} from "../hooks/useWorkExperience";

interface Company {
  id: number;
  name: string;
  logoUrl?: string;
  location?: string;
}

interface WorkExperienceItem {
  id: number;
  company: Company;
  jobTitle: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
  positionAs?: string;
}

interface WorkExperienceProps {
  profile: {
    workExperiences?: WorkExperienceItem[];
  };
}

const WorkExperience = ({ profile }: WorkExperienceProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingExp, setEditingExp] = useState<WorkExperienceItem | null>(null);

  const { mutate: addExperience, isPending: isAddingLoading } =
    useAddWorkExperience();

  const handleSave = () => {
    // Bu yerda API chaqiruvi yoki state yangilash bo'ladi
    setIsAdding(false);
    setNewExperience({
      jobTitle: "",
      companyName: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
      description: "",
      employmentType: "",
    });
  };

  const { mutate: deleteExperience, isPending: isDeleting } =
    useDeleteWorkExperience();

  const experiences = profile?.workExperiences || [];

  return (
    <div className="flex flex-col xl:flex-row items-start xl:justify-between gap-8 md:gap-20">
      <ProfileMainHeading
        title="Your work experience"
        description="What other positions have you held?"
      />

      <div className="w-full flex flex-col gap-4 md:gap-6">
        {experiences.length > 0 ? (
          experiences.map((exp) => (
            <Card
              key={exp.id}
              className="rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-4 sm:p-5"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start gap-4">
                {/* Logo */}
                {exp.company?.logoUrl ? (
                  <Image
                    src={exp.company.logoUrl}
                    alt={exp.company.name}
                    width={48}
                    height={48}
                    className="rounded-md object-cover border border-gray-200"
                  />
                ) : (
                  <div className="w-12 h-12 flex items-center justify-center rounded-md bg-gray-100 text-gray-600 font-bold text-lg">
                    {exp.company?.name?.charAt(0) || "?"}
                  </div>
                )}

                {/* Job info */}
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-gray-900">
                    {exp.jobTitle}
                  </h3>
                  <p className="text-sm text-gray-600">{exp.company?.name}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {exp.startDate} –{" "}
                    {exp.isCurrent ? "Present" : exp.endDate || "N/A"}
                    {exp.positionAs &&
                      ` · ${
                        exp.positionAs.charAt(0).toUpperCase() +
                        exp.positionAs.slice(1)
                      }`}
                    {exp.company?.location && ` · ${exp.company.location}`}
                  </p>
                </div>
              </div>

              {/* Description */}
              {exp.description && (
                <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                  {exp.description}
                </p>
              )}

              {/* Action buttons – pastda */}
              <div className="flex gap-2 mt-4 justify-end">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-500 hover:text-gray-700"
                  onClick={() => setEditingExp(exp)}
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-red-500 hover:text-red-600"
                  onClick={() => deleteExperience(exp.id)}
                  disabled={isDeleting}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <p className="text-[#697696] italic">No work experience found.</p>
        )}

        {/* Edit form */}
        {editingExp ? (
          <WorkExperienceForm
            initialData={{
              id: editingExp.id,
              jobTitle: editingExp.jobTitle,
              companyName: editingExp.company?.name || "",
              startDate: editingExp.startDate,
              endDate: editingExp.endDate,
              isCurrent: editingExp.isCurrent || false,
              description: editingExp.description || "",
              positionAs: editingExp.positionAs,
            }}
            onSave={(data) => {
              updateExperience(
                {
                  id: editingExp.id,
                  payload: {
                    companyId: editingExp.company.id,
                    jobTitle: data.jobTitle,
                    startDate: data.startDate,
                    endDate: data.endDate,
                    isCurrent: data.isCurrent,
                    description: data.description,
                    positionAs: data.positionAs,
                  },
                },
                {
                  onSuccess: () => {
                    setEditingExp(null);
                  },
                }
              );
            }}
            onCancel={() => setEditingExp(null)}
            isSaving={false}
          />
        ) : isAdding ? (
          <WorkExperienceForm
            onSave={(data) => {
              addExperience(
                {
                  companyId: data.companyId,
                  jobTitle: data.jobTitle,
                  startDate: data.startDate,
                  endDate: data.endDate,
                  isCurrent: data.isCurrent,
                  description: data.description,
                  positionAs: data.positionAs,
                },
                {
                  onSuccess: () => {
                    setIsAdding(false);
                  },
                }
              );
            }}
            onCancel={() => setIsAdding(false)}
            isSaving={isAddingLoading}
          />
        ) : (
          <p
            className="text-[#07B012] text-sm font-medium cursor-pointer"
            onClick={() => setIsAdding(true)}
          >
            + Add work experience
          </p>
        )}
      </div>
    </div>
  );
};

export default WorkExperience;
