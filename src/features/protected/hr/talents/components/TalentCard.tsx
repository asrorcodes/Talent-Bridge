"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import broAvatar from "@/assets/images/bro.png";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { searchTalent } from "../api/talentApi";
import { useEffect, useState } from "react";
import {
  FaSuitcase,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaStar,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

interface Talent {
  userId: number;
  firstName: string;
  lastName: string;
  profileImageUrl: string | null;
  expectedSalary: number;
  roles: Array<{
    id: number;
    name: string;
    description: string;
  }>;
  yearsOfExperience: number;
  status: string;
  countryName: string;
  countryTimezone: string;
  skills: Array<{
    id: number;
    name: string;
  }>;
}

const TalentCard = () => {
  const [talents, setTalents] = useState<Talent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTalents, setSelectedTalents] = useState<number[]>([]);
  const router = useRouter();
  const searchTalents = async () => {
    try {
      setLoading(true);
      const response = await searchTalent();
      setTalents(response?.data?.content || []);
    } catch (error) {
      console.error("Error fetching talents:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchTalents();
  }, []);

  const handleTalentSelect = (userId: number) => {
    setSelectedTalents((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const formatSalary = (salary: number) => {
    return salary > 0 ? `$${salary}` : "Not specified";
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: { [key: string]: { text: string; className: string } } =
      {
        READY_TO_OFFERS: {
          text: "Open to offers",
          className: "text-[#07B012] bg-[#07B0121A]",
        },
        NOT_AVAILABLE: {
          text: "Not available",
          className: "text-[#697696] bg-[#F2F4F7]",
        },
        IN_CONVERSATION: {
          text: "In conversation",
          className: "text-[#F59E0B] bg-[#FEF3C7]",
        },
      };

    const config = statusConfig[status] || {
      text: status,
      className: "text-[#697696] bg-[#F2F4F7]",
    };

    return (
      <span
        className={`text-xs font-medium px-3 py-1 rounded-full ${config.className}`}
      >
        {config.text}
      </span>
    );
  };

  const getRoleNames = (roles: Array<{ name: string }>) => {
    return roles.map((role) => role.name).join(", ");
  };

  if (loading) {
    return (
      <div className="space-y-5">
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="flex gap-[14px] w-full rounded-2xl p-5 shadow-[0_0_1px_0_#1C293D14] border border-[#E2E6F5] bg-white animate-pulse"
          >
            <div className="w-5 h-5 bg-gray-200 rounded mt-1"></div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
                <div className="h-6 bg-gray-200 rounded w-20"></div>
              </div>
              <div className="h-6 bg-gray-200 rounded w-32 mt-4"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                <div className="h-16 bg-gray-200 rounded-xl"></div>
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-6 bg-gray-200 rounded-full w-16"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {talents.map((talent) => (
        <div
          key={talent.userId}
          onClick={() => router.push(`/hr/talents/${talent.userId}`)}
          className={`flex gap-[14px] w-full rounded-2xl p-5 shadow-[0_0_1px_0_#1C293D14] border border-[#E2E6F5] bg-white transition-all hover:shadow-md ${
            selectedTalents.includes(talent.userId)
              ? "ring-2 ring-green-500"
              : ""
          }`}
        >
          <Checkbox
            checked={selectedTalents.includes(talent.userId)}
            onCheckedChange={() => handleTalentSelect(talent.userId)}
            className="data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 mt-1"
          />

          <div className="flex-1">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <Image
                  src={talent.profileImageUrl || broAvatar}
                  alt={`${talent.firstName} ${talent.lastName}`}
                  width={50}
                  height={50}
                  className="rounded-full object-cover w-12 h-12"
                />
                <div>
                  <h3 className="font-semibold text-[#282F3D] text-lg">
                    {talent.firstName} {talent.lastName}
                  </h3>
                  <p className="text-sm text-[#697696] mt-1">
                    {getRoleNames(talent.roles)}
                  </p>
                </div>
              </div>
              {getStatusBadge(talent.status)}
            </div>

            {/* Price */}
            <p className="text-[#282F3D] text-lg font-semibold mt-4">
              {formatSalary(talent.expectedSalary)}
              <span className="text-sm font-normal text-[#697696]">
                {" "}
                / month
              </span>
            </p>

            {/* InfoBoxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              <Card className="w-full px-5 py-3 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                <CardContent className="p-0">
                  <p className="text-sm text-[#697696] font-medium">
                    Experience
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold">
                    <FaSuitcase className="text-[#32C949]" />
                    <span>{talent.yearsOfExperience} years</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="w-full px-5 py-3 bg-blue-50 border-l-4 border-blue-500 rounded-xl">
                <CardContent className="p-0">
                  <p className="text-sm text-[#697696] font-medium">Location</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold">
                    <FaMapMarkerAlt className="text-blue-500" />
                    <span>{talent.countryName}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="w-full px-5 py-3 bg-purple-50 border-l-4 border-purple-500 rounded-xl">
                <CardContent className="p-0">
                  <p className="text-sm text-[#697696] font-medium">Roles</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold">
                    <FaStar className="text-purple-500" />
                    <span>
                      {talent.roles.length} role
                      {talent.roles.length > 1 ? "s" : ""}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mt-5">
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
      ))}
    </div>
  );
};

export default TalentCard;
