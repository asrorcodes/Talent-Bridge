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
  FaClock,
} from "react-icons/fa";
import Image from "next/image";
import broAvatar from "@/assets/images/bro.png";
import assesmentImage from "@/assets/icons/assesment-item-icon.png";
import workExperince from "@/assets/icons/work-experience-icon.png";
import education from "@/assets/icons/education-icon.png";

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

interface Company {
  name: string;
  location?: string; // Added location as optional to match usage
}

interface WorkExperience {
  id: number;
  company: Company; // Updated to use Company interface
  position: string;
  startDate: string;
  endDate: string | null;
  description: string;
}

interface University {
  name: string;
  isVerified?: boolean; // Added isVerified as optional
}

interface Education {
  id: number;
  institution: string; // Kept as string, but usage suggests object - adjusted code accordingly
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string | null;
  gpa?: number; // Added gpa as optional
  gpaMax?: number; // Added gpaMax as optional
  description?: string; // Added description as optional
  university?: University; // Added university as optional object to match usage
  graduationLevel?: string; // Added graduationLevel as optional to match usage
}

interface Language {
  id: number;
  languageName: string;
  level: string;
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
  languages: Language[]; // Updated from any[] to Language[]
  achievements: string | null;
  createdAt: string;
  updatedAt: string;
}

const TalentInfo = () => {
  const { id } = useParams();
  const talentDetailId = Number(id);
  const [talentData, setTalentData] = useState<TalentData | null>(null);
  const [loading, setLoading] = useState(true);

  const [activeSection, setActiveSection] = useState<string>("Assessments");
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

  const renderSection = () => {
    switch (activeSection) {
      case "Assessments":
        return (
          <div className="w-full">
            <h1 className="font-bold text-xl">Assessments</h1>
            <p className="text-gray-400 mt-1">
              View the assessments {talentData.firstName} has successfully passed.
            </p>

            <div className="mt-5">
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" />
                  <span className="font-medium">Data Science</span>
                </span>
                <span className="text-[#32C949]">See Assessment</span>
              </div>
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" />
                  <span className="font-medium">Data Engineering</span>
                </span>
                <span className="text-[#32C949]">See Assessment</span>
              </div>
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" />
                  <span className="font-medium">Python</span>
                </span>
                <span className="text-[#32C949]">See Assessment</span>
              </div>
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" />
                  <span className="font-medium">Machine Learning</span>
                </span>
                <span className="text-[#32C949]">See Assessment</span>
              </div>
            </div>
          </div>
        );

      case "Work Experience":
        return (
          <div className="w-full">
            <h1 className="font-bold text-xl">Work Experience</h1>
            <p className="text-gray-400 mt-1">
              View the work experiences of {talentData.firstName}.
            </p>

            {talentData.workExperiences?.map((exp) => (
              <div className="mt-5" key={exp.id}>
                <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                  <span className="flex items-start gap-5">
                    {/* Kompaniya logosi */}
                    <Image
                      src={workExperince}
                      alt="Company Logo"
                      className="rounded-md object-cover"
                    />

                    <div>
                      {/* Lavozim nomi */}
                      <h1 className="font-bold text-lg text-gray-800">
                        {exp.position}
                      </h1>

                      {/* Boshlanish va tugash sanalari */}
                      <p className="my-1 text-sm text-gray-600">
                        {new Date(exp.startDate).toLocaleDateString("en-US", {
                          month: "long",
                          year: "numeric",
                        })}{" "}
                        -{" "}
                        {exp.endDate
                          ? new Date(exp.endDate).toLocaleDateString(
                              "en-US",
                              {
                                month: "long",
                                year: "numeric",
                              }
                            )
                          : "Present"}{" "}
                        • {exp.company.location || "Unknown Location"} •{" "}
                        Full-time {/* Removed positionAs, assumed full-time or adjust if needed */}
                      </p>

                      {/* Kompaniya nomi */}
                      <h1 className="font-semibold text-gray-700">
                        {exp.company.name}
                      </h1>

                      {/* Ish tajribasi haqida tavsif */}
                      <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </span>
                </div>
              </div>
            ))}
          </div>
        );

      case "Achievements":
        return (
          <div className="w-full">
            <h1 className="font-bold text-xl">Achievements</h1>
            <p className="text-gray-400 mt-1">
              View the achievements of {talentData.firstName}.
            </p>

            <div className="mt-5">
              {/* Hardcoded examples; replace with actual data if available */}
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" />
                  <span className="font-medium">Data Science</span>
                </span>
                <span className="text-[#32C949]">See Details</span>
              </div>
              {/* Add more if talentData.achievements is parsed */}
            </div>
          </div>
        );

      case "Education":
        return (
          <div className="w-full">
            <h1 className="font-bold text-xl">Education</h1>
            <p className="text-gray-400 mt-1">
              View the educations {talentData.firstName} has successfully
              completed.
            </p>

            {talentData?.educations?.length > 0 ? (
              talentData.educations.map((edu) => (
                <div className="mt-5" key={edu.id}>
                  <div className="flex items-start border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
                    <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                      <Image src={education} alt="Education" />
                    </div>

                    {/* --- Education Details --- */}
                    <div className="ml-4 flex-1">
                      <h2 className="text-lg font-semibold text-gray-800">
                        {edu.university?.name || edu.institution}
                      </h2>
                      <p className="text-gray-600">
                        {edu.graduationLevel || edu.degree} in {edu.fieldOfStudy}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(edu.startDate).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })}{" "}
                        –{" "}
                        {edu.endDate
                          ? new Date(edu.endDate).toLocaleDateString("en-US", {
                              month: "short",
                              year: "numeric",
                            })
                          : "Present"}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        {edu.gpa !== undefined && edu.gpaMax !== undefined && (
                          <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">
                            GPA: {edu.gpa}/{edu.gpaMax}
                          </span>
                        )}
                        {edu.university?.isVerified && (
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                            Verified
                          </span>
                        )}
                      </div>

                      {edu.description && (
                        <p className="mt-3 text-gray-700 text-sm leading-relaxed">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 mt-3">
                No education information available.
              </p>
            )}
          </div>
        );

      case "Skills":
        return (
          <div className="w-full">
            <h1 className="font-bold text-xl">Skills</h1>
            <p className="text-gray-400 mt-1">
              Key technologies and tools {talentData.firstName} is proficient
              in.
            </p>

            {talentData?.skills?.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {talentData.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="border border-gray-200 rounded-xl px-4 py-2 shadow-sm hover:shadow-md transition bg-white cursor-default"
                  >
                    <h2 className="font-semibold text-gray-800 text-sm">
                      {skill.name}
                    </h2>
                    {skill.description && (
                      <p className="text-gray-500 text-xs mt-1">
                        {skill.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 mt-3">No skills added yet.</p>
            )}
          </div>
        );

      case "More Details":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
              Languages
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {talentData.languages.map((lang) => (
                <div
                  key={lang.id}
                  className="flex items-center justify-between rounded-2xl border bg-gray-50 p-3 shadow-sm hover:shadow-md transition"
                >
                  <span className="text-gray-800 font-medium">
                    {lang.languageName}
                  </span>
                  <span className="text-sm px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold">
                    {lang.level
                      .toLowerCase()
                      .split("_")
                      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)) // Added type to word
                      .join(" ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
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
        </div>

        {/* Asosiy ma'lumotlar kartalari */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">
                Expected Salary
              </p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaMoneyBillWave className="text-[#32C949]" />
                <span>{formatSalary(talentData.expectedSalary)}</span>
              </div>
            </CardContent>
          </Card>
          <Card className="px-5 py-4 bg-green-50 border-l-4 border-green-500 rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">
                Professional experience
              </p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaStar className="text-green-500" />
                <span>{talentData.yearsOfExperience} years</span>
              </div>
            </CardContent>
          </Card>
          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">
                Working hours overlap
              </p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaClock className="text-[#32C949]" />
                <span>8 hours with your time zone</span>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Primary Role</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaSuitcase className="text-[#32C949]" />
                <span>{talentData.roles[0]?.name || "Not specified"}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Location</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaMapMarkerAlt className="text-[#32C949]" />
                <span>{talentData.countryName}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Working Hours</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaClock className="text-[#32C949]" />
                <span>Full-Time </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          {[
            "Assessments",
            "Work Experience",
            "Achievements",
            "Education",
            "Skills",
            "More Details",
          ].map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                activeSection === section
                  ? "bg-green-500 text-white border-green-500"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {section}
            </button>
          ))}
        </div>

        {/* --- Dynamic Section --- */}
      </div>
      <div className="mt-4 bg-white p-6 w-full rounded-xl shadow-sm">
        {renderSection()}
      </div>
    </>
  );
};

export default TalentInfo;