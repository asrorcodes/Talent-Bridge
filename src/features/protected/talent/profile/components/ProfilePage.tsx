"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "react-hot-toast";

import ProfileAbout from "./ProfileAbout";
import ResumeUploadForm from "./ResumeUploadForm";
import { useProfile, useUpdateProfile } from "../hooks/useProfile";
import Loading from "@/components/common/Loading";
import Error from "@/components/common/Error";
import { Separator } from "@/components/ui/separator";
import ProfieSocial from "./ProfieSocial";
import EducationExperience from "./EducationExperience";
import YourSkils from "./YourSkils";
import MoreDetails from "./MoreDetails";

const ProfilePage = () => {
  const { data: profile, isLoading, isError } = useProfile();
  const updateProfileMutation = useUpdateProfile();
  const [formData, setFormData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("profile");

  // Load profile into formData
  useEffect(() => {
    if (profile) setFormData(profile);
  }, [profile]);

  // Profile ma'lumotlarini saqlash
  const handleProfileSave = () => {
    if (!formData) return;

    const invalidLanguage = formData.languages?.some(
      (lang: any) => !lang.languageName || !lang.level
    );
    if (invalidLanguage) {
      toast.error("Please select both language and level for all languages!");
      return;
    }

    const invalidSkills = formData.skills?.some((s: any) => !s.name);
    if (invalidSkills) {
      toast.error("Please fill all skill names!");
      return;
    }

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      profileImageUrl: formData.profileImageUrl,
      countryId: formData.countryId,
      roleIds: formData.roles?.map((r: any) => r.id) || [],
      yearsOfExperience: formData.yearsOfExperience,
      bio: formData.bio,
      expectedSalary: formData.expectedSalary,
      websiteUrl: formData.websiteUrl,
      linkedinUrl: formData.linkedinUrl,
      githubUrl: formData.githubUrl,
      twitterUrl: formData.twitterUrl,
      skillIds:
        formData.skills?.filter((s: any) => s.id).map((s: any) => s.id) || [],
      newSkillNames:
        formData.skills?.filter((s: any) => !s.id).map((s: any) => s.name) ||
        [],
      languages:
        formData.languages?.map((lang: any) => ({
          id: lang.id || 0,
          languageName: lang.languageName,
          level: lang.level,
        })) || [],
      resumeFilePath: formData.resumeFilePath || null, // Resume path ni ham qo'shamiz
    };

    updateProfileMutation.mutate(payload, {
      onSuccess: () => toast.success("Profile updated successfully!"),
      onError: () => toast.error("Failed to update profile"),
    });
  };

  // Resume ma'lumotlarini saqlash
  const handleResumeSave = () => {
    if (!formData) return;

    const payload = {
      resumeFilePath: formData.resumeFilePath || null,
    };

    // Agar resume fayl mavjud bo'lmasa
    if (!formData.resumeFilePath) {
      toast.error("Please upload a resume file first!");
      return;
    }

    updateProfileMutation.mutate(payload, {
      onSuccess: () => toast.success("Resume updated successfully!"),
      onError: () => toast.error("Failed to update resume"),
    });
  };

  const profileNav = [
    { title: "Profile", value: "profile" },
    { title: "Resume / CV", value: "resume-cv" },
  ];

  const isSaving = updateProfileMutation.status === "pending";

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="font-semibold text-xl md:text-2xl text-gray-800">
          Edit your Talent Bridge profile
        </h2>
      </div>

      {/* Tabs */}
      <div className="bg-white mt-6 p-4 rounded-xl shadow-sm">
        <Tabs
          defaultValue="profile"
          className="w-full"
          onValueChange={(value) => setActiveTab(value)}
        >
          <TabsList className="bg-[#F4F6FC] rounded-lg p-2 flex gap-2 flex-wrap justify-start">
            {profileNav.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                className="px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
									data-[state=active]:bg-white data-[state=active]:shadow-md
									data-[state=active]:text-gray-800 data-[state=active]:font-semibold
									text-[#697696] hover:text-gray-800"
              >
                {item.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            {isLoading ? (
              <div className="flex justify-center items-center p-8">
                <Loading />
              </div>
            ) : isError ? (
              <div className="p-6">
                <Error message="Error loading profile" />
              </div>
            ) : (
              <>
                <div className="mt-6 bg-white sm:p-6 rounded-xl shadow-sm space-y-10">
                  <ProfileAbout formData={formData} setFormData={setFormData} />
                  <Separator className="bg-[#E2E6F5]" />
                  <ProfieSocial formData={formData} setFormData={setFormData} />
                  <Separator className="bg-[#E2E6F5]" />

                  <Separator className="bg-[#E2E6F5]" />
                  <EducationExperience
                    profile={profile ?? { educations: [] }}
                  />
                  <Separator className="bg-[#E2E6F5]" />
                  <YourSkils formData={formData} setFormData={setFormData} />
                  <Separator className="bg-[#E2E6F5]" />
                  <MoreDetails formData={formData} setFormData={setFormData} />
                </div>

                {/* Profile Save Tugmasi */}
                <div className="flex justify-end mt-6 p-4 bg-gray-50 rounded-lg">
                  <button
                    onClick={handleProfileSave}
                    disabled={isSaving}
                    className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 font-medium text-sm transition-colors duration-200"
                  >
                    {isSaving ? "Saving Profile..." : "Save Profile Changes"}
                  </button>
                </div>
              </>
            )}
          </TabsContent>

          {/* Resume Tab */}
          <TabsContent value="resume-cv">
            {isLoading ? (
              <div className="flex justify-center items-center p-8">
                <Loading />
              </div>
            ) : isError ? (
              <div className="p-6">
                <Error message="Error loading profile" />
              </div>
            ) : (
              <>
                <div className="mt-6 bg-white p-6 rounded-xl shadow-sm">
                  <ResumeUploadForm
                    formData={formData}
                    setFormData={setFormData}
                  />
                </div>

                {/* Resume Save Tugmasi */}
                <div className="flex justify-end mt-6 p-4 bg-gray-50 rounded-lg">
                  <button
                    onClick={handleResumeSave}
                    disabled={isSaving}
                    className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 font-medium text-sm transition-colors duration-200"
                  >
                    {isSaving ? "Saving Resume..." : "Save Resume"}
                  </button>
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProfilePage;
