"use client";
import {
  assesmentCreateGet,
  assesmentGenerate,
} from "@/features/protected/hr/jobs/api/assesment";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Define TypeScript interfaces for type safety
interface Stage {
  id: number;
  type: string;
  difficulty: string;
  timeLimitMinutes?: number;
  questionCount: number;
  orderIndex: number; // Added orderIndex field
}

interface Assessment {
  name: string;
  roleName: string;
  deadline: string;
  assignedUsers: any[]; // Replace `any` with a proper type if available
  stages: Stage[];
}

const AssesmentStep3 = ({ assesmentId }: { assesmentId: number }) => {
  const router = useRouter();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loadingStates, setLoadingStates] = useState<{ [key: number]: boolean }>({});
  const [error, setError] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState<boolean>(true);

  // Fetch assessment data
  const assesmentCreateGET = async () => {
    try {
      setIsFetching(true);
      const response = await assesmentCreateGet(assesmentId);
      if (response?.data) {
        // Sort stages by orderIndex
        const sortedAssessment = {
          ...response.data,
          stages: response.data.stages.sort((a: Stage, b: Stage) => a.orderIndex - b.orderIndex),
        };
        setAssessment(sortedAssessment);
      } else {
        setError("Failed to fetch assessment data.");
      }
    } catch (err) {
      setError("An error occurred while fetching assessment data.");
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    if (assesmentId) {
      assesmentCreateGET();
    }
  }, [assesmentId]);

  // Handle question generation for a specific stage
  const handleStageId = async (stageId: number) => {
    setLoadingStates((prev) => ({ ...prev, [stageId]: true }));
    try {
      const response = await assesmentGenerate(stageId);
      if (response?.success) {
        // Refresh assessment data to reflect updated question count
        await assesmentCreateGET();
      } else {
        setError("Failed to generate questions for stage.");
      }
    } catch (err) {
      setError("An error occurred while generating questions.");
    } finally {
      setLoadingStates((prev) => ({ ...prev, [stageId]: false }));
    }
  };

  // Loading state for initial fetch
  if (isFetching) {
    return <div className="p-6">Loading assessment...</div>;
  }

  // Error state
  if (error) {
    return (
      <div className="p-6 text-red-500">
        {error}
        <button
          className="ml-4 p-2 bg-blue-500 text-white rounded-lg"
          onClick={assesmentCreateGET}
        >
          Retry
        </button>
      </div>
    );
  }

  // Empty state
  if (!assessment) {
    return <div className="p-6">No assessment data found.</div>;
  }

  return (
    <div className="bg-white p-6 rounded-xl">
      <h1 className="font-bold">Assessment</h1>
      <p className="my-2 text-gray-500">
        One assessment can contain multiple stages.
      </p>

      <div className="mt-10 bg-green-50 p-5 rounded-lg">
        <div className="flex">
          <div className="w-1/2">
            <span className="text-gray-500">Assessment Name</span>
            <h1 className="font-bold mt-1">{assessment.name}</h1>
          </div>
          <div className="w-1/2">
            <span className="text-gray-500">Assessment Direction/Track</span>
            <h1 className="font-bold mt-1">{assessment.roleName}</h1>
          </div>
        </div>

        <div className="flex mt-10">
          <div className="w-1/2">
            <span className="text-gray-500">Deadline</span>
            <h1 className="font-bold mt-1">{assessment.deadline}</h1>
          </div>
          <div className="w-1/2">
            <span className="text-gray-500">Select talents</span>
            <h1 className="font-bold mt-1">{assessment.assignedUsers.length}</h1>
          </div>
        </div>
      </div>

      {assessment.stages.length === 0 ? (
        <p className="mt-10 text-gray-500">No stages found.</p>
      ) : (
        assessment.stages.map((stg) => (
          <div key={stg.id} className="p-5 border border-gray-300 rounded-xl mt-10">
            <h1 className="text-gray-500 font-bold mb-4">{stg.orderIndex} - Stage</h1>

            <div className="flex justify-between items-center gap-3">
              <div className="bg-gray-100 py-2 w-1/3 rounded-lg p-2">
                <span className="text-gray-500">Stage Type</span>
                <h1 className="font-bold mt-1">{stg.type}</h1>
              </div>
              <div className="bg-gray-100 py-2 w-1/3 rounded-lg p-2">
                <span className="text-gray-500">Difficulty</span>
                <h1 className="font-bold mt-1">{stg.difficulty}</h1>
              </div>
              <div className="bg-gray-100 py-2 w-1/3 rounded-lg p-2">
                <span className="text-gray-500">Time Limit (optional) (Minutes)</span>
                <h1 className="font-bold mt-1">{stg.timeLimitMinutes ?? "N/A"}</h1>
              </div>
            </div>

            <div className="flex justify-end mt-5">
              {stg.questionCount === 0 ? (
                <button
                  onClick={() => handleStageId(stg.id)}
                  disabled={loadingStates[stg.id]}
                  className={`p-3 w-[250px] bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition ${
                    loadingStates[stg.id] ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {loadingStates[stg.id] ? "Generate..." : "Generate question"}
                </button>
              ) : (
                <button
                  onClick={() => router.push(`/hr/jobs/viewquestion/${stg.id}`)}
                  className="p-3 w-[250px] bg-green-500 text-white rounded-lg hover:bg-green-800 transition"
                >
                  View question
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AssesmentStep3;