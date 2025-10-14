"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { IoMdClose } from "react-icons/io";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import AssesmentStep1 from "./AssesmentStep1";
import AssesmentStep2 from "./AssesmentStep2";
import { assesmentCreate } from "@/features/protected/hr/jobs/api/assesment";
import AssesmentStep3 from "./AssesmentStep3";

export interface Stage {
  id: number;
  stageType: string;
  difficulty: string;
  timeLimit?: string;
  orderIndex: number; // Added orderIndex
}

const CreateAssesment = () => {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const jobId = Number(id);

  const talentIdsFromUrl = searchParams?.get("talentIds");
  const initialUserIds = talentIdsFromUrl
    ? talentIdsFromUrl
        .split(",")
        .map((id) => Number(id))
        .filter((id) => !isNaN(id))
    : [];

  const getInitialState = () => {
    const savedData = localStorage.getItem(`assessment_${jobId}`);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        return {
          currentStep: parsed.currentStep || 1,
          assesmentId: parsed.assesmentId,
          stages: parsed.stages || [
            {
              id: 1,
              stageType: "",
              difficulty: "",
              timeLimit: "",
              orderIndex: 1,
            },
          ],
          step1Data: {
            assessmentName: parsed.step1Data?.assessmentName || "",
            deadline: parsed.step1Data?.deadline || "",
            selectedTalents:
              parsed.step1Data?.selectedTalents || initialUserIds,
          },
        };
      } catch (error) {
        console.error("Error parsing localStorage data:", error);
      }
    }
    return {
      currentStep: 1,
      assesmentId: undefined,
      stages: [
        { id: 1, stageType: "", difficulty: "", timeLimit: "", orderIndex: 1 },
      ],
      step1Data: {
        assessmentName: "",
        deadline: "",
        selectedTalents: initialUserIds,
      },
    };
  };

  const [currentStep, setCurrentStep] = useState(getInitialState().currentStep);
  const [assesmentId, setAssesmentId] = useState(getInitialState().assesmentId);
  const [stages, setStages] = useState<Stage[]>(getInitialState().stages);
  const [step1Data, setStep1Data] = useState(getInitialState().step1Data);

  useEffect(() => {
    const dataToSave = {
      currentStep,
      assesmentId,
      stages,
      step1Data,
    };
    localStorage.setItem(`assessment_${jobId}`, JSON.stringify(dataToSave));
  }, [currentStep, assesmentId, stages, step1Data, jobId]);

  const nextStep = () => {
    if (currentStep === 1) {
      if (
        !step1Data.assessmentName ||
        !step1Data.deadline ||
        step1Data.selectedTalents.length === 0
      ) {
        alert(
          "Iltimos, barcha maydonlarni to'ldiring va kamida bitta talentni tanlang!"
        );
        return;
      }
    }
    setCurrentStep((prev: any) => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep((prev: any) => prev - 1);
  };

  const addAnotherStage = () => {
    const newStage: Stage = {
      id: stages.length + 1,
      stageType: "",
      difficulty: "",
      timeLimit: "",
      orderIndex: stages.length + 1, // Incremental orderIndex
    };
    setStages((prev) => [...prev, newStage]);
  };

  const updateStage = (id: number, field: keyof Stage, value: string) => {
    setStages((prev) =>
      prev.map((stage) =>
        stage.id === id ? { ...stage, [field]: value } : stage
      )
    );
  };

  const removeStage = (id: number) => {
    if (stages.length > 1) {
      const newStages = stages
        .filter((stage) => stage.id !== id)
        .map((stage, index) => ({
          ...stage,
          orderIndex: index + 1, // Reassign orderIndex after removal
        }));
      setStages(newStages);
    }
  };

  const createAssessment = async () => {
    try {
      const invalidStages = stages.filter(
        (stage) => !stage.stageType || !stage.difficulty
      );

      if (invalidStages.length > 0) {
        alert(
          "Iltimos, barcha stage lar uchun type va difficulty ni to'ldiring!"
        );
        return;
      }

      const assessmentData = {
        name: step1Data.assessmentName,
        type: "AI",
        jobId: jobId,
        userIds: step1Data.selectedTalents,
        deadline: step1Data.deadline,
        stages: stages.map((stage, index) => ({
          type: stage.stageType.toUpperCase(),
          difficulty: stage.difficulty.toUpperCase(),
          timeLimitMinutes: stage.timeLimit ? parseInt(stage.timeLimit) : null,
          orderIndex: stage.orderIndex, // Use stage.orderIndex
        })),
      };

      const response = await assesmentCreate(assessmentData);
      setAssesmentId(response?.data?.id);
      setCurrentStep(3);

      localStorage.removeItem(`assessment_${jobId}`);
      alert("Assessment muvaffaqiyatli yaratildi!");
    } catch (error) {
      console.error("Assessment yaratishda xato:", error);
      alert(
        "Assessment yaratishda xato yuz berdi. Iltimos, qaytadan urinib ko'ring."
      );
    }
  };

  const resetForm = () => {
    localStorage.removeItem(`assessment_${jobId}`);
    setCurrentStep(1);
    setAssesmentId(undefined);
    setStages([
      { id: 1, stageType: "", difficulty: "", timeLimit: "", orderIndex: 1 },
    ]);
    setStep1Data({
      assessmentName: "",
      deadline: "",
      selectedTalents: initialUserIds,
    });
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen py-8">
      <Card className="w-full max-w-4xl mx-auto shadow-lg border border-gray-200">
        <div className="flex justify-between items-center bg-white p-6 border-b border-gray-200 rounded-t-2xl">
          <div>
            <h1 className="font-semibold text-2xl text-gray-800">
              Define Assessment Details
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Step {currentStep} of 2
            </p>
            {step1Data.selectedTalents.length > 0 && (
              <p className="text-green-600 text-sm mt-1">
                {step1Data.selectedTalents.length} talent(s) selected
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-gray-100 transition-colors"
            onClick={resetForm}
          >
            <IoMdClose className="text-xl text-gray-500" />
          </Button>
        </div>

        <div className="bg-white px-6 py-4 border-b border-gray-200">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="p-6">
          {currentStep === 1 && (
            <AssesmentStep1
              data={step1Data}
              onDataChange={setStep1Data}
              selectedTalentsCount={step1Data.selectedTalents.length}
            />
          )}

          {currentStep === 2 && (
            <AssesmentStep2
              stages={stages}
              onAddStage={addAnotherStage}
              onUpdateStage={updateStage}
              onRemoveStage={removeStage}
            />
          )}

          {currentStep === 3 && <AssesmentStep3 assesmentId={assesmentId} />}
        </div>

        <div className="flex justify-between items-center bg-white p-6 border-t border-gray-200 rounded-b-2xl">
          <div>
            {currentStep > 1 && (
              <Button
                variant="outline"
                onClick={prevStep}
                className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Back
              </Button>
            )}
          </div>

          <div className="flex gap-3">
            {currentStep < 2 ? (
              <Button
                onClick={nextStep}
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white transition-colors"
              >
                Continue
              </Button>
            ) : (
              <Button
                onClick={createAssessment}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                Create Assessment
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CreateAssesment;
