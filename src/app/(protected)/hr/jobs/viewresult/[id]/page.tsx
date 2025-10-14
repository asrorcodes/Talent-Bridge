"use client";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  FaCalendarAlt,
  FaCheck,
  FaClock,
  FaStar,
  FaUser,
} from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { viewResult } from "@/features/protected/hr/jobs/api/assesment";

const ViewResult = () => {
  const { id } = useParams();
  const userid = Number(id);
  const [assessment, setAssessment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const assessmentId = searchParams.get("assesmentId");

  const jobAssessmentGet = async () => {
    try {
      setLoading(true);
      console.log(assessmentId, userid);
      const response = await viewResult(Number(assessmentId), userid);
      setAssessment(response?.data);
    } catch (error) {
      console.error("Error fetching job details:", error);
      setError("Failed to load assessment details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    jobAssessmentGet();
  }, []);

  if (loading) {
    return <div className="text-center p-6">Loading...</div>;
  }

  if (error || !assessment) {
    return (
      <div className="text-center p-6 text-red-500">
        {error || "No data available."}
      </div>
    );
  }

  const {
    talent,
    assessment: assessmentData,
    stageDetails,
    overallScore,
  } = assessment;

  // Assuming overallScore is out of 100 for the progress bar
  const percentage = Math.round(overallScore * 100) / 100; // Round to 2 decimals

  return (
    <div className="w-full mx-auto p-6 bg-gray-50 min-h-screen">
      <Card className="w-full shadow-lg border-0 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-white p-8 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex items-start gap-6">
              <div className="relative">
                <Image
                  src={talent.profileImageUrl || "/default-avatar.png"} // Fallback image
                  alt={`${talent.firstName} ${talent.lastName}`}
                  width={80}
                  height={80}
                  className="rounded-2xl shadow-md"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                  <FaCheck className="text-white text-xs" />
                </div>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                  {talent.firstName} {talent.lastName}
                </h1>
                <div className="flex flex-col sm:flex-row sm:items-center text-gray-600 text-base">
                  <span className="font-medium">{talent.email}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white border-b border-gray-100">
                <div className="flex flex-col items-center justify-center">
                  {/* Circular progress */}
                  <div className="relative w-28 h-28">
                    <svg className="w-full h-full -rotate-90">
                      <circle
                        cx="56"
                        cy="56"
                        r="50"
                        className="stroke-gray-200"
                        strokeWidth="10"
                        fill="transparent"
                      />
                      <circle
                        cx="56"
                        cy="56"
                        r="50"
                        className="stroke-green-500 transition-all duration-700 ease-out"
                        strokeWidth="10"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 50}`}
                        strokeDashoffset={`${
                          2 * Math.PI * 50 * (1 - percentage / 100)
                        }`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl font-bold text-gray-900">
                        {percentage}%
                      </span>
                      <span className="text-xs text-gray-500">Overall</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stages */}
        <div>
          <h1 className="font-medium ml-6 text-xl">
            Assessment: {assessmentData.name}
          </h1>

          <div className="bg-white p-8 border-b border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              <Card className="px-6 py-2 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <p className="text-sm text-gray-600 font-medium mb-3">
                    Status
                  </p>
                  <p className="font-medium">{assessmentData.status}</p>
                </CardContent>
              </Card>
              <Card className="px-6 py-2 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <p className="text-sm text-gray-600 font-medium mb-3">
                    Deadline
                  </p>
                  <p className="font-medium">{assessmentData.deadline}</p>
                </CardContent>
              </Card>
            </div>

            <h2 className="mt-10 text-lg font-semibold">Stage Details</h2>
            {stageDetails.map((stage: any, index: number) => (
              <Card key={stage.stageId} className="mt-4 p-4">
                <CardContent>
                  <h3 className="font-medium text-gray-800">
                    Stage {index + 1}: {stage.typeDisplayName} (
                    {stage.difficultyDisplayName})
                  </h3>
                  <p className="text-sm text-gray-600">Score: {stage.score}</p>
                  <p className="text-sm text-gray-600">
                    Time Limit: {stage.timeLimitMinutes} minutes
                  </p>
                  <p className="text-sm text-gray-600">
                    Completed: {stage.completed ? "Yes" : "No"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Duration:{" "}
                    {Math.round(
                      (new Date(stage.endTime).getTime() -
                        new Date(stage.startTime).getTime()) /
                        1000 /
                        60
                    )}{" "}
                    minutes
                  </p>
                </CardContent>
              </Card>
            ))}

            <h2 className="mt-10 text-lg font-semibold">Score Distribution</h2>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-semibold text-gray-700">
                  Overall Progress
                </span>
                <span className="text-2xl font-bold text-green-600">
                  {percentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-600 h-4 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ViewResult;
