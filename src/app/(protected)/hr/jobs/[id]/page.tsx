"use client";
import { Card, CardContent } from "@/components/ui/card";
import { jobDetail } from "@/features/protected/hr/jobs/api/jobApi";
import { useParams } from "next/navigation";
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
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    jobDetailInfo();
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
    <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm">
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="px-5 py-4 bg-blue-50 border-l-4 border-blue-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Role</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaSuitcase className="text-blue-500" />
              <span>{jobData.roleName}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="px-5 py-4 bg-green-50 border-l-4 border-green-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Work Mode</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaClock className="text-green-500" />
              <span>{formatWorkMode(jobData.workMode)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="px-5 py-4 bg-purple-50 border-l-4 border-purple-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Salary</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaMoneyBillWave className="text-purple-500" />
              <span>{formatSalary(jobData.minSalary, jobData.maxSalary)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="px-5 py-4 bg-orange-50 border-l-4 border-orange-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Job ID</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <span>#{jobData.id}</span>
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

      {/* Teglar */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {jobData.skills.map((skill, index) => (
            <button
              key={skill.id}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
            >
              {skill.name}
            </button>
          ))}
        </div>
      </div>

      {/* Mas'uliyatlar va talablar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Key Responsibilities
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li className="text-gray-600">
              Develop and maintain user-facing features
            </li>
            <li className="text-gray-600">
              Collaborate with design and backend teams
            </li>
            <li className="text-gray-600">Write clean, maintainable code</li>
            <li className="text-gray-600">
              Optimize applications for maximum performance
            </li>
            <li className="text-gray-600">
              Participate in code reviews and team meetings
            </li>
          </ol>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Requirements
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li className="text-gray-600">
              Strong proficiency in JavaScript and React
            </li>
            <li className="text-gray-600">
              Experience with modern frontend build tools
            </li>
            <li className="text-gray-600">
              Knowledge of responsive web design
            </li>
            <li className="text-gray-600">Familiarity with RESTful APIs</li>
            <li className="text-gray-600">
              Experience with version control systems
            </li>
          </ol>
        </div>
      </div>

      {/* Yangilangan sanasi */}
      <div className="mb-8 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-500">
          Last updated: {formatDate(jobData.updatedAt)}
        </p>
      </div>
    </div>
  );
};

export default JobInfo;
