"use client";
import { Card, CardContent } from "@/components/ui/card";
import { jobAssesment } from "@/features/protected/hr/jobs/api/assesment";
import { jobDetail } from "@/features/protected/hr/jobs/api/jobApi";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  FaSuitcase,
  FaCalendarAlt,
  FaUser,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClock,
} from "react-icons/fa";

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
  relatedTalents: any[];
}

const JobInfo = () => {
  const { id } = useParams();
  const jobDetailId = Number(id);
  const [jobData, setJobData] = useState<JobData | null>(null);
  const [assesment, setAssesment] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatSalary = (min: number, max: number) => {
    return `$${min}K - $${max}K`;
  };

  const formatWorkMode = (workMode: string) => {
    const modeMap: { [key: string]: string } = {
      FULL_TIME: "Full Time",
      PART_TIME: "Part Time",
      CONTRACT: "Contract",
      REMOTE: "Remote",
      HYBRID: "Hybrid",
    };
    return modeMap[workMode] || workMode;
  };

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
  const jobAssesmentGet = async () => {
    try {
      setLoading(true);
      const response = await jobAssesment(jobDetailId);
      setAssesment(response?.data?.assessments);
    } catch (error) {
      console.error("Error fetching job details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    jobDetailInfo();
    jobAssesmentGet();
  }, [jobDetailId]);

  if (loading) {
    return (
      <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
          <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  if (!jobData) {
    return (
      <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm text-center">
        <p className="text-gray-500">Job not found</p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl shadow-sm flex items-start justify-between">
      <div className="max-w-4xl bg-white p-6">
        {/* Sarlavha qismi */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {jobData.title}
          </h1>
          <div className="flex items-center text-gray-500 text-sm mb-4 flex-wrap gap-2">
            <div className="flex items-center">
              <FaUser className="mr-2" />
              <span>
                Created by{" "}
                <span className="font-medium">
                  {jobData.createdBy.firstName} {jobData.createdBy.lastName}
                </span>
              </span>
            </div>
            <span className="mx-2">•</span>
            <div className="flex items-center">
              <FaCalendarAlt className="mr-2" />
              <span>{formatDate(jobData.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Asosiy ma'lumotlar kartalari */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Role</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaSuitcase className="text-[#32C949]" />
                <span>{jobData.roleName}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Work Mode</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaClock className="text-[#32C949]" />
                <span>{formatWorkMode(jobData.workMode)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Salary</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaMoneyBillWave className="text-[#32C949]" />
                <span>
                  {formatSalary(jobData.minSalary, jobData.maxSalary)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tavsif qismi */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Job Description
          </h2>
          <p className="text-gray-600 leading-relaxed">{jobData.description}</p>
        </div>

        {/* Skills */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {jobData.skills.map((skill) => (
              <span
                key={skill.id}
                className="px-4 py-2 bg-[#07B0120D] text-[#32C949] rounded-full text-sm font-medium"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Mas'uliyatlar va talablar */}
        <div className="  mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Key Responsibilities
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-600">
              <li>Develop and maintain user-facing features</li>
              <li>Collaborate with design and backend teams</li>
              <li>Write clean, maintainable code</li>
              <li>Optimize applications for maximum performance</li>
              <li>Participate in code reviews and team meetings</li>
            </ol>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Requirements
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-600">
              <li>Strong proficiency in JavaScript and React</li>
              <li>Experience with modern frontend build tools</li>
              <li>Knowledge of responsive web design</li>
              <li>Familiarity with RESTful APIs</li>
              <li>Experience with version control systems</li>
            </ol>
          </div>
        </div>

        {/* Yangilangan sanasi */}
        <div className="mb-8 p-4 bg-[#07B0120D] rounded-lg border border-[#32C9491A]">
          <p className="text-sm text-gray-600">
            Last updated: {formatDate(jobData.updatedAt)}
          </p>
        </div>
      </div>
      <div className="flex flex-col">
        {assesment &&
          assesment?.map((ass) => (
            <div key={ass?.id} className="bg-white p-6 max-w-2xl mb-10">
              <h1 className="text-xl font-bold">{ass?.name}</h1>
              <p className="text-gray-500">
                LLC "Apple" • Cupertino, California{" "}
              </p>
              <p className="mt-3 mb-10 font-medium">
                This assessment is designed to measure participants’
                professional readiness and provides a clear overview of their
                progress, including creation date, duration, total participants
                and completion status.
              </p>
              <div>
                <div className="flex justify-between">
                  <div className="w-[48%] bg-gray-100 p-3 rounded-lg">
                    <p className="text-gray-600 mb-1">Created</p>
                    <span className="font-medium text-xl">
                      {ass?.createdAt.split("T")[0]}
                    </span>
                  </div>
                  <div className="w-[48%] bg-gray-100 p-3 rounded-lg">
                    <p className="text-gray-600 mb-1">Time Range Spent</p>
                    <span className="font-medium text-xl">{ass?.deadline}</span>
                  </div>
                </div>
                <div className="flex justify-between mt-4">
                  <div className="w-[48%] bg-gray-100 p-3 rounded-lg">
                    <p className="text-gray-600 mb-1">Status</p>
                    <span className="font-medium text-xl">{ass?.status}</span>
                  </div>
                  <div className="w-[48%] bg-gray-100 p-3 rounded-lg">
                    <p className="text-gray-600 mb-1">Total Participants</p>
                    <span className="font-medium text-xl">
                      {" "}
                      {ass?.assignedTalents?.length ?? 0}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() =>
                  router.push(
                    `/hr/viewassessment/${jobDetailId}?assesmentId=${ass.id}`
                  )
                }
                className="w-full p-3 mt-10 bg-green-500 rounded-lg text-white"
              >
                View assessment results {ass?.id}
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default JobInfo;
