"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaMoneyBillWave,
  FaUser,
  FaStar,
  FaClock,
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Image from "next/image";
import broAvatar from "@/assets/images/bro.png";
import {
  adminHrInfo,
  adminHrJobs,
  adminHrUpdate,
} from "@/features/protected/admin/hr/api/adminHrApi";

// Interface definitions based on API response
interface HrData {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  profileImageUrl: string | null;
  countryName: string;
  companyName: string;
  companyWebsite: string | null;
  phoneNumber: string | null;
  createdAt: string;
  updatedAt: string;
}

interface JobData {
  id: number;
  title: string;
  description: string;
  roleName: string;
  workMode: string;
  minSalary: number;
  maxSalary: number;
  createdAt: string;
}

interface UpdateCredentials {
  email: string;
  password: string;
}

const HrInfo = () => {
  const { id } = useParams();
  const talentDetailId = Number(id);
  const [talentData, setTalentData] = useState<HrData | null>(null);
  const [hrJobContent, setHrJobContent] = useState<JobData[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("Overview");

  // Security settings form state
  const [securityForm, setSecurityForm] = useState<UpdateCredentials>({
    email: "",
    password: "",
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatSalaryRange = (minSalary: number, maxSalary: number) => {
    return `$${minSalary} - $${maxSalary}`;
  };

  const searchTalents = async () => {
    try {
      setLoading(true);
      const response = await adminHrInfo(talentDetailId);
      setTalentData(response?.data);
      // Pre-fill email in security form
      if (response?.data?.email) {
        setSecurityForm(prev => ({ ...prev, email: response.data.email }));
      }
    } catch (error) {
      console.error("Error fetching HR details:", error);
    } finally {
      setLoading(false);
    }
  };

  const hrJobs = async () => {
    try {
      const response = await adminHrJobs(talentDetailId);
      setHrJobContent(response?.data?.content || []);
    } catch (error) {
      console.error("Error fetching HR jobs:", error);
    }
  };

  const handleSecurityUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!talentDetailId) return;

    try {
      setUpdating(true);
      await adminHrUpdate(talentDetailId, securityForm);
      // Refresh data to get updated email
      await searchTalents();
      // Reset password field
      setSecurityForm(prev => ({ ...prev, password: "" }));
      alert("Credentials updated successfully!");
    } catch (error) {
      console.error("Error updating credentials:", error);
      alert("Error updating credentials. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  const handleSecurityFormChange = (field: keyof UpdateCredentials, value: string) => {
    setSecurityForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  useEffect(() => {
    if (talentDetailId) {
      searchTalents();
      hrJobs();
    }
  }, [talentDetailId]);

  const renderSection = () => {
    switch (activeSection) {
      case "Overview":
        return (
          <div className="w-full space-y-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Overview</h1>
              <p className="text-gray-500">
                Check out {talentData?.firstName}'s complete information.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 border border-gray-200 rounded-xl shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <FaMapMarkerAlt className="text-blue-500 text-lg" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Country</h3>
                    <p className="text-lg font-semibold text-gray-800">
                      {talentData?.countryName || "Not specified"}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border border-gray-200 rounded-xl shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <FaGlobe className="text-green-500 text-lg" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Website</h3>
                    <p className="text-lg font-semibold text-gray-800 truncate">
                      {talentData?.companyWebsite ? (
                        <a 
                          href={talentData.companyWebsite} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {talentData.companyWebsite}
                        </a>
                      ) : (
                        "Not specified"
                      )}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border border-gray-200 rounded-xl shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <FaCalendarAlt className="text-purple-500 text-lg" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Registered Date</h3>
                    <p className="text-lg font-semibold text-gray-800">
                      {talentData?.createdAt ? formatDate(talentData.createdAt) : "N/A"}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border border-gray-200 rounded-xl shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <FaCalendarAlt className="text-orange-500 text-lg" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Last Updated</h3>
                    <p className="text-lg font-semibold text-gray-800">
                      {talentData?.updatedAt ? formatDate(talentData.updatedAt) : "N/A"}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case "Jobs":
        return (
          <div className="w-full">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Jobs</h1>
              <p className="text-gray-500">
                View the job postings created by {talentData?.firstName}.
              </p>
            </div>

            {hrJobContent.length > 0 ? (
              <div className="space-y-4">
                {hrJobContent.map((job, idx) => (
                  <Card
                    key={job.id || idx}
                    className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="mb-4">
                      <h2 className="text-xl font-bold text-gray-800 mb-2">
                        {job.title}
                      </h2>
                      <p className="text-gray-500 text-sm">
                        Posted on {formatDate(job.createdAt)}
                      </p>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {job.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card className="px-4 py-3 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
                        <CardContent className="p-0">
                          <p className="text-sm text-gray-600 font-medium mb-1">
                            Role
                          </p>
                          <div className="flex items-center gap-2 text-gray-800 font-semibold">
                            <FaUser className="text-blue-500 text-sm" />
                            <span className="text-sm">{job.roleName}</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="px-4 py-3 bg-green-50 border-l-4 border-green-500 rounded-lg">
                        <CardContent className="p-0">
                          <p className="text-sm text-gray-600 font-medium mb-1">
                            Work Schedule
                          </p>
                          <div className="flex items-center gap-2 text-gray-800 font-semibold">
                            <FaClock className="text-green-500 text-sm" />
                            <span className="text-sm capitalize">
                              {job.workMode?.toLowerCase().replace('_', ' ')}
                            </span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="px-4 py-3 bg-purple-50 border-l-4 border-purple-500 rounded-lg">
                        <CardContent className="p-0">
                          <p className="text-sm text-gray-600 font-medium mb-1">
                            Budget
                          </p>
                          <div className="flex items-center gap-2 text-gray-800 font-semibold">
                            <FaMoneyBillWave className="text-purple-500 text-sm" />
                            <span className="text-sm">
                              {formatSalaryRange(job.minSalary, job.maxSalary)}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center border border-gray-200 rounded-xl">
                <FaBuilding className="text-4xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No Jobs Posted
                </h3>
                <p className="text-gray-500">
                  {talentData?.firstName} hasn't posted any jobs yet.
                </p>
              </Card>
            )}
          </div>
        );

      case "Security settings":
        return (
          <div className="w-full">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Security Settings
              </h1>
              <p className="text-gray-500">
                Update email and password for {talentData?.firstName}.
              </p>
            </div>

            <Card className="p-6 border border-gray-200 rounded-xl shadow-sm max-w-2xl">
              <form onSubmit={handleSecurityUpdate} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="Enter new email"
                      value={securityForm.email}
                      onChange={(e) => handleSecurityFormChange('email', e.target.value)}
                      className="w-full"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                      value={securityForm.password}
                      onChange={(e) => handleSecurityFormChange('password', e.target.value)}
                      className="w-full"
                      minLength={6}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Leave blank to keep current password
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setSecurityForm({
                        email: talentData?.email || "",
                        password: ""
                      });
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    disabled={updating}
                  >
                    {updating ? "Updating..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
        <p className="text-gray-500 mt-4">Loading HR information...</p>
      </div>
    );
  }

  if (!talentData) {
    return (
      <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm text-center">
        <p className="text-gray-500">HR not found</p>
      </div>
    );
  }

  return (
    <>
      <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-8 gap-6">
          <div className="flex items-start gap-6">
            <Image
              src={talentData?.profileImageUrl || broAvatar}
              alt={`${talentData?.firstName} ${talentData?.lastName}`}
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
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <Card className="px-5 py-4 bg-blue-50 border-l-4 border-blue-500 rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Company</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaBuilding className="text-blue-500" />
                <span>{talentData.companyName || "Not specified"}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="px-5 py-4 bg-green-50 border-l-4 border-green-500 rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Email</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaEnvelope className="text-green-500" />
                <span className="truncate">{talentData.email}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="px-5 py-4 bg-purple-50 border-l-4 border-purple-500 rounded-xl">
            <CardContent className="p-0">
              <p className="text-sm text-gray-600 font-medium">Phone Number</p>
              <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                <FaPhone className="text-purple-500" />
                <span>{talentData.phoneNumber || "+998 93 121 22 33"}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          {["Overview", "Jobs", "Security settings"].map((section) => (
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
      <div className="mt-4 bg-white p-6 w-full rounded-xl shadow-sm">
        {renderSection()}
      </div>
    </>
  );
};

export default HrInfo;