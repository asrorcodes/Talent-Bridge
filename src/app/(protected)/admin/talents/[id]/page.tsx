"use client";

import { Card, CardContent } from "@/components/ui/card";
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
import { adminTalentsInfo } from "@/features/protected/admin/talent/api/adminTalentsApi";

// Interfeyslar API response ga moslashtirildi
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
  id: number;
  name: string;
  website: string;
  logoUrl: string;
  description: string;
  industry: string;
  location: string;
  isVerified: boolean;
  viewCount: number;
  employeeCount: string;
  foundedYear: number;
  createdAt: string;
  updatedAt: string;
}

interface WorkExperience {
  id: number;
  company: Company;
  jobTitle: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  displayOrder: number | null;
  positionAs: string;
}

interface University {
  id: number;
  name: string;
  website: string;
  logoUrl: string;
  location: string;
  countryName: string;
  isVerified: boolean;
}

interface Education {
  id: number;
  university: University;
  graduationLevel: string;
  fieldOfStudy: string;
  gpa: number;
  gpaMax: number | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
  displayOrder: number | null;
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
  languages: Language[];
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
      const response = await adminTalentsInfo(talentDetailId);
      setTalentData(response?.data);
    } catch (error) {
      console.error("Error fetching talent details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (talentDetailId) {
      searchTalents();
    }
  }, [talentDetailId]);

  if (loading) {
    return (
      <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
        <p className="text-gray-500 mt-4">Loading talent information...</p>
      </div>
    );
  }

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
                  <Image src={assesmentImage} alt="Image" width={40} height={40} />
                  <span className="font-medium">Data Science</span>
                </span>
                <span className="text-[#32C949]">See Assessment</span>
              </div>
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" width={40} height={40} />
                  <span className="font-medium">Data Engineering</span>
                </span>
                <span className="text-[#32C949]">See Assessment</span>
              </div>
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" width={40} height={40} />
                  <span className="font-medium">Python</span>
                </span>
                <span className="text-[#32C949]">See Assessment</span>
              </div>
              <div className="flex justify-between items-center border border-gray-300 p-3 rounded-xl mt-2">
                <span className="flex items-center gap-5">
                  <Image src={assesmentImage} alt="Image" width={40} height={40} />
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

            {talentData.workExperiences?.length > 0 ? (
              talentData.workExperiences.map((exp) => (
                <div className="mt-5" key={exp.id}>
                  <div className="flex justify-between items-center border border-gray-300 p-6 rounded-xl mt-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-5 w-full">
                      {/* Kompaniya logosi */}
                      <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                        <Image 
                          src={exp.company.logoUrl || workExperince} 
                          alt={`${exp.company.name} logo`}
                          width={64}
                          height={64}
                          className="rounded-lg object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        {/* Lavozim nomi */}
                        <h1 className="font-bold text-xl text-gray-800 mb-2">
                          {exp.jobTitle}
                        </h1>

                        {/* Kompaniya nomi */}
                        <h2 className="font-semibold text-lg text-gray-700 mb-2">
                          {exp.company.name}
                        </h2>

                        {/* Boshlanish va tugash sanalari */}
                        <p className="text-gray-600 mb-3">
                          <FaCalendarAlt className="inline mr-2" />
                          {new Date(exp.startDate).toLocaleDateString("en-US", {
                            month: "long",
                            year: "numeric",
                          })}{" "}
                          -{" "}
                          {exp.endDate
                            ? new Date(exp.endDate).toLocaleDateString("en-US", {
                                month: "long",
                                year: "numeric",
                              })
                            : "Present"}{" "}
                          • {exp.company.location} •{" "}
                          {exp.positionAs === "part-time" ? "Part-time" : "Full-time"}
                        </p>

                        {/* Ish tavsifi */}
                        {exp.description && (
                          <p className="text-gray-600 leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {/* Kompaniya haqida qo'shimcha ma'lumot */}
                        <div className="mt-3 flex flex-wrap gap-2">
                          {exp.company.industry && (
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                              {exp.company.industry}
                            </span>
                          )}
                          {exp.company.employeeCount && (
                            <span className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">
                              {exp.company.employeeCount} employees
                            </span>
                          )}
                          {exp.company.isVerified && (
                            <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full">
                              Verified Company
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 mt-4">No work experience added yet.</p>
            )}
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
              {talentData.achievements ? (
                <div className="border border-gray-300 p-6 rounded-xl">
                  <p className="text-gray-700">{talentData.achievements}</p>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FaTrophy className="mx-auto text-4xl text-gray-300 mb-3" />
                  <p>No achievements added yet.</p>
                </div>
              )}
            </div>
          </div>
        );

      case "Education":
        return (
          <div className="w-full">
            <h1 className="font-bold text-xl">Education</h1>
            <p className="text-gray-400 mt-1">
              View the educations {talentData.firstName} has successfully completed.
            </p>

            {talentData.educations?.length > 0 ? (
              talentData.educations.map((edu) => (
                <div className="mt-5" key={edu.id}>
                  <div className="flex items-start border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
                    <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                      <Image 
                        src={edu.university.logoUrl || education} 
                        alt="Education" 
                        width={64}
                        height={64}
                        className="rounded-lg object-cover"
                      />
                    </div>

                    <div className="ml-4 flex-1">
                      <h2 className="text-xl font-semibold text-gray-800 mb-2">
                        {edu.university.name}
                      </h2>
                      <p className="text-gray-600 text-lg mb-2">
                        {edu.graduationLevel.replace(/_/g, " ")} in {edu.fieldOfStudy}
                      </p>
                      <p className="text-gray-500 mb-3">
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
                        {edu.university.location && ` • ${edu.university.location}`}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {edu.gpa !== undefined && (
                          <span className="px-3 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-full">
                            GPA: {edu.gpa}{edu.gpaMax ? `/${edu.gpaMax}` : ''}
                          </span>
                        )}
                        {edu.university.isVerified && (
                          <span className="px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-full">
                            Verified University
                          </span>
                        )}
                        {edu.isCurrent && (
                          <span className="px-3 py-1 bg-yellow-50 text-yellow-700 text-sm font-medium rounded-full">
                            Currently Studying
                          </span>
                        )}
                      </div>

                      {edu.description && (
                        <p className="text-gray-700 leading-relaxed">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 mt-4">No education information available.</p>
            )}
          </div>
        );

      case "Skills":
        return (
          <div className="w-full">
            <h1 className="font-bold text-xl">Skills</h1>
            <p className="text-gray-400 mt-1">
              Key technologies and tools {talentData.firstName} is proficient in.
            </p>

            {talentData.skills?.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {talentData.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white cursor-default"
                  >
                    <h2 className="font-semibold text-gray-800 text-lg mb-2">
                      {skill.name}
                    </h2>
                    {skill.description && (
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {skill.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 mt-4">No skills added yet.</p>
            )}
          </div>
        );

      case "More Details":
        return (
          <div className="space-y-8">
            {/* Bio Section */}
            {talentData.bio && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">About</h2>
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{talentData.bio}</p>
                </div>
              </div>
            )}

            {/* Languages Section */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Languages</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {talentData.languages.map((lang) => (
                  <div
                    key={lang.id}
                    className="flex items-center justify-between rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex items-center gap-3">
                      <FaLanguage className="text-blue-500 text-lg" />
                      <span className="text-gray-800 font-medium">
                        {lang.languageName}
                      </span>
                    </div>
                    <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold">
                      {lang.level.replace(/_/g, " ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* English Level */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">English Proficiency</h2>
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">English Level</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 font-semibold rounded-full">
                    {getEnglishLevel(talentData.englishLevel)} ({talentData.englishLevel})
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact & Links</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                  <FaEnvelope className="text-gray-500" />
                  <span className="text-gray-700">{talentData.email}</span>
                </div>
                {talentData.websiteUrl && (
                  <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                    <FaGlobe className="text-blue-500" />
                    <a href={talentData.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      Personal Website
                    </a>
                  </div>
                )}
                {talentData.linkedinUrl && (
                  <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                    <FaLinkedin className="text-blue-600" />
                    <a href={talentData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      LinkedIn
                    </a>
                  </div>
                )}
                {talentData.githubUrl && (
                  <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                    <FaGithub className="text-gray-700" />
                    <a href={talentData.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:underline">
                      GitHub
                    </a>
                  </div>
                )}
                {talentData.twitterUrl && (
                  <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                    <FaTwitter className="text-blue-400" />
                    <a href={talentData.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                      Twitter
                    </a>
                  </div>
                )}
                {talentData.resumeFilePath && (
                  <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                    <FaFilePdf className="text-red-500" />
                    <span className="text-gray-700">Resume Available</span>
                  </div>
                )}
              </div>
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
        <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-8 gap-6">
          <div className="flex items-start gap-6">
            <Image
              src={talentData.profileImageUrl || broAvatar}
              alt={`${talentData.firstName} ${talentData.lastName}`}
              width={100}
              height={100}
              className="rounded-full object-cover border-4 border-gray-100"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {talentData.firstName} {talentData.lastName}
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-center text-gray-500 text-sm mb-3 gap-2">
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
              <div className="flex items-center gap-2 mb-4">
                {getStatusBadge(talentData.status)}
              </div>
              {talentData.bio && (
                <p className="text-gray-600 max-w-2xl">{talentData.bio}</p>
              )}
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
              <p className="text-sm text-gray-600 font-medium">English Level</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaLanguage className="text-[#32C949]" />
                <span>{getEnglishLevel(talentData.englishLevel)}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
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
      </div>

      {/* Dynamic Section Content */}
      <div className=" bg-white px-6 w-full rounded-xl shadow-sm">
        {renderSection()}
      </div>
    </>
  );
};

export default TalentInfo;