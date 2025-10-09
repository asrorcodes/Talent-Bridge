"use client";

import { Card, CardContent } from "@/components/ui/card";
import { talentDetail } from "@/features/protected/hr/talents/api/talentApi";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FaSuitcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaGlobe,
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaFilePdf,
  FaUser,
  FaStar,
  FaLanguage,
  FaGraduationCap,
  FaTrophy,
  FaEnvelope,
  FaBriefcase,
} from "react-icons/fa";
import Image from "next/image";
import broAvatar from "@/assets/images/bro.png";

interface Role {
  id: number;
  name: string;
  description: string;
}

interface Skill {
  id: number;
  name: string;
  description: string;
}

interface WorkExperience {
  id: number;
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  description: string;
}

interface Education {
  id: number;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string | null;
}

interface TalentData {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  profileImageUrl: string | null;
  countryName: string;
  roles: Role[];
  yearsOfExperience: number;
  bio: string | null;
  websiteUrl: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  twitterUrl: string | null;
  englishLevel: string;
  resumeFilePath: string | null;
  howDidYouHearAboutUs: string;
  status: string;
  expectedSalary: number;
  skills: Skill[];
  workExperiences: WorkExperience[];
  educations: Education[];
  languages: any[];
  achievements: string | null;
  createdAt: string;
  updatedAt: string;
}

const TalentInfo = () => {
  const { id } = useParams();
  const talentDetailId = Number(id);
  const [talentData, setTalentData] = useState<TalentData | null>();
  const [loading, setLoading] = useState(true);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatSalary = (salary: number) => {
    return salary > 0 ? `$${salary}/month` : "Not specified";
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: { [key: string]: { text: string; className: string } } =
      {
        READY_TO_OFFERS: {
          text: "Open to offers",
          className: "text-green-600 bg-green-50 border-green-200",
        },
        NOT_AVAILABLE: {
          text: "Not available",
          className: "text-gray-600 bg-gray-50 border-gray-200",
        },
        IN_CONVERSATION: {
          text: "In conversation",
          className: "text-yellow-600 bg-yellow-50 border-yellow-200",
        },
      };

    const config = statusConfig[status] || {
      text: status,
      className: "text-gray-600 bg-gray-50 border-gray-200",
    };

    return (
      <span
        className={`text-sm font-medium px-3 py-1 rounded-full border ${config.className}`}
      >
        {config.text}
      </span>
    );
  };

  const getEnglishLevel = (level: string) => {
    const levelMap: { [key: string]: string } = {
      A1: "Beginner",
      A2: "Elementary",
      B1: "Intermediate",
      B2: "Upper Intermediate",
      C1: "Advanced",
      C2: "Proficient",
    };
    return levelMap[level] || level;
  };

  const formatWorkPeriod = (startDate: string, endDate: string | null) => {
    const start = formatDate(startDate);
    const end = endDate ? formatDate(endDate) : "Present";
    return `${start} - ${end}`;
  };

  const searchTalents = async () => {
    try {
      setLoading(true);
      const response = await talentDetail(talentDetailId);
      setTalentData(response?.data);
    } catch (error) {
      console.error("Error fetching talent details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchTalents();
  }, [talentDetailId]);

  if (!talentData) {
    return (
      <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm text-center">
        <p className="text-gray-500">Talent not found</p>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm">
      {/* Sarlavha qismi */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <Image
            src={talentData.profileImageUrl || broAvatar}
            alt={`${talentData.firstName} ${talentData.lastName}`}
            width={80}
            height={80}
            className="rounded-full object-cover border-4 border-gray-100"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {talentData.firstName} {talentData.lastName}
            </h1>
            <div className="flex flex-col sm:flex-row sm:items-center text-gray-500 text-sm mb-2 gap-2">
              <div className="flex items-center">
                <FaUser className="mr-2" />
                <span>Member since {formatDate(talentData.createdAt)}</span>
              </div>
              <span className="hidden sm:block mx-2">•</span>
              <div className="flex items-center">
                <FaCalendarAlt className="mr-2" />
                <span>Updated {formatDate(talentData.updatedAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getStatusBadge(talentData.status)}
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="text-left lg:text-right">
          <div className="flex lg:justify-end items-center gap-2 text-gray-600 mb-2">
            <FaEnvelope className="text-blue-500" />
            <span className="text-sm">{talentData.email}</span>
          </div>
          {talentData.resumeFilePath && (
            <button className="flex lg:justify-end items-center gap-2 text-sm text-blue-600 hover:text-blue-700">
              <FaFilePdf />
              <span>Download Resume</span>
            </button>
          )}
        </div>
      </div>

      {/* Asosiy ma'lumotlar kartalari */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="px-5 py-4 bg-blue-50 border-l-4 border-blue-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Primary Role</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaSuitcase className="text-blue-500" />
              <span>{talentData.roles[0]?.name || "Not specified"}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="px-5 py-4 bg-green-50 border-l-4 border-green-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Experience</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaStar className="text-green-500" />
              <span>{talentData.yearsOfExperience} years</span>
            </div>
          </CardContent>
        </Card>

        <Card className="px-5 py-4 bg-purple-50 border-l-4 border-purple-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Expected Salary</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaMoneyBillWave className="text-purple-500" />
              <span>{formatSalary(talentData.expectedSalary)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="px-5 py-4 bg-orange-50 border-l-4 border-orange-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Location</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaMapMarkerAlt className="text-orange-500" />
              <span>{talentData.countryName}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {talentData.bio && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">About</h2>
          <p className="text-gray-600 leading-relaxed">{talentData.bio}</p>
        </div>
      )}

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Skills & Technologies
        </h2>
        <div className="flex flex-wrap gap-2">
          {talentData.skills.map((skill) => (
            <span
              key={skill.id}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Roles</h2>
          <div className="space-y-3">
            {talentData.roles.map((role) => (
              <Card
                key={role.id}
                className="p-4 border border-gray-200 rounded-lg"
              >
                <CardContent className="p-0">
                  <h3 className="font-semibold text-gray-800">{role.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {role.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Language Proficiency
            </h2>
            <Card className="p-4 border border-gray-200 rounded-lg">
              <CardContent className="p-0">
                <div className="flex items-center gap-3">
                  <FaLanguage className="text-blue-500 text-xl" />
                  <div>
                    <h3 className="font-semibold text-gray-800">English</h3>
                    <p className="text-sm text-gray-600">
                      {getEnglishLevel(talentData.englishLevel)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Social Profiles
            </h2>
            <div className="flex gap-3">
              {talentData.linkedinUrl && (
                <a
                  href={talentData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <FaLinkedin className="text-xl" />
                </a>
              )}
              {talentData.githubUrl && (
                <a
                  href={talentData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <FaGithub className="text-xl" />
                </a>
              )}
              {talentData.twitterUrl && (
                <a
                  href={talentData.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-blue-50 text-blue-400 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <FaTwitter className="text-xl" />
                </a>
              )}
              {talentData.websiteUrl && (
                <a
                  href={talentData.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <FaGlobe className="text-xl" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Work Experience
          </h2>
          {talentData.workExperiences &&
          talentData.workExperiences.length > 0 ? (
            <div className="space-y-4">
              {talentData.workExperiences.map((exp, index) => (
                <Card
                  key={index}
                  className="p-4 border border-gray-200 rounded-lg"
                >
                  <CardContent className="p-0">
                    <div className="flex items-start gap-3">
                      <FaBriefcase className="text-blue-500 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">
                          {exp.position}
                        </h3>
                        <p className="text-gray-600">{exp.company.name}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          {formatWorkPeriod(exp.startDate, exp.endDate)}
                        </p>
                        {exp.description && (
                          <p className="text-gray-600 text-sm mt-2">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No work experience added</p>
          )}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Education
          </h2>
          {talentData.educations && talentData.educations.length > 0 ? (
            <div className="space-y-4">
              {talentData.educations.map((edu, index) => (
                <Card
                  key={index}
                  className="p-4 border border-gray-200 rounded-lg"
                >
                  <CardContent className="p-0">
                    <div className="flex items-start gap-3">
                      <FaGraduationCap className="text-green-500 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">
                          {edu.institution}
                        </h3>
                        <p className="text-gray-600">
                          {edu.degree} in {edu.fieldOfStudy}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          {formatWorkPeriod(edu.startDate, edu.endDate)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">
              No education information added
            </p>
          )}
        </div>
      </div>

      {/* Yutuqlar */}
      {talentData.achievements && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Achievements
          </h2>
          <Card className="p-4 border border-gray-200 rounded-lg">
            <CardContent className="p-0">
              <div className="flex items-start gap-3">
                <FaTrophy className="text-yellow-500 text-xl mt-1" />
                <p className="text-gray-600">{talentData.achievements}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TalentInfo;
