"use client";
import { Card, CardContent } from "@/components/ui/card";
import { jobDetail } from "@/features/protected/hr/jobs/api/jobApi";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  FaSuitcase,
  FaCalendarAlt,
  FaUser,
  FaMoneyBillWave,
  FaClock,
} from "react-icons/fa";
import { Badge } from "@/components/ui/badge";

// JobData interface
interface JobData {
  id: number;
  title: string;
  description: string;
  roleName: string;
  skills: Array<{
    id: number;
    name: string;
  }>;
  workMode: string;
  minSalary: number;
  maxSalary: number;
  createdBy: {
    id: number;
    firstName: string;
    lastName: string;
    profileImageUrl: string | null;
  };
  createdAt: string;
  updatedAt: string;
  relatedTalents: Array<{
    userId: number;
    firstName: string;
    lastName: string;
    profileImageUrl: string | null;
    roleDtos: Array<{
      id: number;
      name: string;
      description: string;
    }>;
    workModes: string[];
    countryName: string;
    countryTimezone: string;
    yearsOfExperience: number;
    status: string;
    skills: Array<{
      id: number;
      name: string;
    }>;
  }>;
}

// Talent interface aligned with relatedTalents
interface Talent {
  id: number;
  name: string;
  role: string;
  salary?: number; // Optional since not provided in API
  jobType: string; // Fallback to jobData.workMode if workModes is empty
  timeZone: string;
  experience: string;
  skills: Array<{ id: number; name: string }>;
  image: string | null;
}

const WithoutAssesment = () => {
  const { id } = useParams();
  const jobDetailId = Number(id);
  const [loading, setLoading] = useState(true);
  const [jobData, setJobData] = useState<JobData | null>(null);
  const [selectedTalents, setSelectedTalents] = useState<number[]>([]);
  const router = useRouter();

  // Fetch job details
  const jobDetailInfo = async () => {
    try {
      setLoading(true);
      const response = await jobDetail(jobDetailId);
      setJobData(response?.data);
    } catch (error) {
      console.error("Error fetching job details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    jobDetailInfo();
  }, [jobDetailId]);

  // Talentni tanlash/o'chirish
  const handleTalentSelect = (talentId: number) => {
    setSelectedTalents((prev) =>
      prev.includes(talentId)
        ? prev.filter((id) => id !== talentId)
        : [...prev, talentId]
    );
  };

  // Barcha talentlarni tanlash
  const selectAllTalents = () => {
    if (jobData?.relatedTalents) {
      setSelectedTalents(jobData.relatedTalents.map((talent) => talent.userId));
    }
  };

  // Barcha talentlarni tanlashni bekor qilish
  const deselectAllTalents = () => {
    setSelectedTalents([]);
  };

  // Generate with AI assessment bosilganda
  const handleGenerateAssessment = () => {
    if (selectedTalents.length === 0) {
      alert("Iltimos, kamida bitta talentni tanlang!");
      return;
    }

    // Tanlangan talent ID larini URL parametri sifatida yuborish
    const talentIdsParam = selectedTalents.join(",");
    router.push(
      `/hr/jobs/createAssesment/${jobDetailId}?talentIds=${talentIdsParam}`
    );
  };

  // Map relatedTalents to Talent interface
  const talents: Talent[] = jobData?.relatedTalents?.map((talent) => ({
    id: talent.userId,
    name: `${talent.firstName} ${talent.lastName}`,
    role: talent.roleDtos.map((role) => role.name).join(", ") || "Unknown Role",
    salary: undefined, // Not provided in API, can be set to a default or fetched separately
    jobType: talent.workModes.length > 0 ? talent.workModes[0] : jobData?.workMode || "Unknown",
    timeZone: talent.countryTimezone,
    experience: `${talent.yearsOfExperience} years`,
    skills: talent.skills,
    image: talent.profileImageUrl,
  })) || [];

  // Talent card komponenti
  const TalentCard = ({ talent }: { talent: Talent }) => (
    <div className="w-full flex items-start bg-white p-3 border-b border-gray-200">
      <div className="p-3">
        <input
          type="checkbox"
          className="w-4 h-4"
          checked={selectedTalents.includes(talent.id)}
          onChange={() => handleTalentSelect(talent.id)}
        />
      </div>
      <div className="w-full">
        <div className="w-full">
          <div className="flex items-center gap-4 my-3">
            <Image
              src={talent.image || "/default-avatar.png"} // Fallback image
              alt={talent.name}
              width={50}
              height={50}
              className="rounded-full object-cover"
            />
            <div>
              <p className="font-medium text-gray-800">{talent.name}</p>
              <p className="text-sm text-gray-500">{talent.role}</p>
            </div>
          </div>
          {talent.salary && (
            <span>
              <span className="font-bold">
                ${talent.salary.toLocaleString()}.00
              </span>{" "}
              <span className="text-gray-500"> / month</span>
            </span>
          )}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
            <Card className="px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
              <CardContent className="p-0">
                <p className="text-sm text-gray-600 font-medium">Job type</p>
                <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                  <FaMoneyBillWave className="text-[#32C949]" />
                  <span>{talent.jobType}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
              <CardContent className="p-0">
                <p className="text-sm text-gray-600 font-medium">Time zone</p>
                <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                  <FaMoneyBillWave className="text-[#32C949]" />
                  <span>{talent.timeZone}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
              <CardContent className="p-0">
                <p className="text-sm text-gray-600 font-medium">
                  Professional experience
                </p>
                <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                  <FaMoneyBillWave className="text-[#32C949]" />
                  <span>{talent.experience}</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-wrap gap-2">
            {talent.skills.map((skill) => (
              <Badge
                key={skill.id}
                variant="secondary"
                className="text-sm px-3 py-1 bg-[#F2F4F7] text-[#344054] rounded-full font-medium text-[12px] leading-5 tracking-normal text-center"
              >
                {skill.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full rounded-xl shadow-sm">
      <div className="w-full bg-white p-6 rounded-xl">
        {/* Sarlavha qismi */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {jobData?.title}
          </h1>
          <div className="flex items-center text-gray-500 text-sm mb-4 flex-wrap gap-2">
            <div className="flex items-center">
              <FaUser className="mr-2" />
              <span>Created by you</span>
            </div>
            <span className="mx-2">•</span>
            <div className="flex items-center">
              <FaCalendarAlt className="mr-2" />
              <span> {jobData?.createdAt.split("T")[0]}</span>
            </div>
          </div>
          <p>{jobData?.description}</p>
        </div>

        {/* Asosiy ma'lumotlar kartalari */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Role</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaSuitcase className="text-[#32C949]" />
                <span>{jobData?.roleName}</span>
              </div>
            </CardContent>
          </Card>
          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Budget</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaClock className="text-[#32C949]" />
                <span>
                  From {jobData?.minSalary} to {jobData?.maxSalary}
                </span>
              </div>
            </CardContent>
          </Card>
          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Work Mode</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaMoneyBillWave className="text-[#32C949]" />
                <span>{jobData?.workMode}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recommended Talent section */}
      <div className="bg-white p-6 rounded-xl mt-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="font-bold text-xl">Recommended Talent</h1>
          <div className="flex gap-2">
            <button
              onClick={selectAllTalents}
              className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
            >
              Select All
            </button>
            <button
              onClick={deselectAllTalents}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Deselect All
            </button>
          </div>
        </div>

        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-blue-800 text-sm">
            <strong>{selectedTalents.length}</strong> talent(s) selected for
            assessment
          </p>
        </div>

        {/* Talent cards */}
        <div className="space-y-4">
          {talents.length > 0 ? (
            talents.map((talent) => (
              <TalentCard key={talent.id} talent={talent} />
            ))
          ) : (
            <p className="text-gray-500">No recommended talents available.</p>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="w-full flex items-center justify-between bg-white px-6 py-4 mt-4 rounded-xl">
        <div className="text-sm text-gray-600">
          {selectedTalents.length > 0 ? (
            <span className="text-green-600 font-medium">
              {selectedTalents.length} talent(s) ready for assessment
            </span>
          ) : (
            <span>Please select talents to create assessment</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Generate with AI assessment */}
          <button
            onClick={handleGenerateAssessment}
            disabled={selectedTalents.length === 0}
            className="flex gap-3 px-4 py-[14px] text-white text-[16px] font-medium leading-[20px] rounded-[12px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            style={{
              background: "linear-gradient(180deg, #5D7CF6 0%, #4E3CF4 100%)",
              border: "1px solid",
              borderImageSource: `conic-gradient(from 14.48deg at 50% 50%, rgba(255, 255, 255, 0) 0deg, #FFB300 360deg),
                radial-gradient(50% 50% at 50% 50%, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%),
                linear-gradient(266.27deg, #FFFFFF 1.32%, rgba(255, 255, 255, 0) 97.42%)`,
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_1232_10325)">
                <path
                  d="M3.75008 18.3335V14.1668M3.75008 5.83346V1.66679M1.66675 3.75013H5.83341M1.66675 16.2501H5.83341M10.8334 2.50013L9.38827 6.25751C9.15326 6.86854 9.03575 7.17405 8.85302 7.43103C8.69107 7.65879 8.49208 7.85779 8.26432 8.01974C8.00734 8.20247 7.70182 8.31997 7.0908 8.55498L3.33341 10.0001L7.0908 11.4453C7.70183 11.6803 8.00734 11.7978 8.26432 11.9805C8.49208 12.1425 8.69107 12.3415 8.85302 12.5692C9.03575 12.8262 9.15326 13.1317 9.38827 13.7427L10.8334 17.5001L12.2786 13.7427C12.5136 13.1317 12.6311 12.8262 12.8138 12.5692C12.9758 12.3415 13.1748 12.1425 13.4025 11.9805C13.6595 11.7978 13.965 11.6803 14.576 11.4453L18.3334 10.0001L14.576 8.55498C13.965 8.31997 13.6595 8.20246 13.4025 8.01974C13.1748 7.85779 12.9758 7.65879 12.8138 7.43103C12.6311 7.17405 12.5136 6.86854 12.2786 6.25751L10.8334 2.50013Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1232_10325">
                  <rect width="20" height="20" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Generate with AI assessment
          </button>

          {/* Use a ready-made assessment */}
          <button className="px-4 py-[14px] text-white bg-[#07B012] text-[16px] font-medium leading-[20px] rounded-[12px] cursor-pointer hover:bg-[#069911] transition-colors">
            Use a ready-made assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default WithoutAssesment;