"use client";
import { Card, CardContent } from "@/components/ui/card";
import {
  jobAssesment,
  jobAssesmentTalents,
} from "@/features/protected/hr/jobs/api/assesment";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import apple from "../../../../../assets/icons/apple-logo.png";
import {
  FaCalendarAlt,
  FaClock,
  FaEye,
  FaMoneyBillWave,
  FaStar,
  FaUser,
} from "react-icons/fa";

const ViewAssessment = () => {
  const router = useRouter();

  const { id } = useParams();
  const jobDetailId = Number(id);
  const searchParams = useSearchParams();
  const [assesment, setAssesment] = useState<any>(null);
  const [talents, setTalents] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const assesmentId = searchParams.get("assesmentId"); 
  const assesmentId2 = Number(assesmentId)
  const jobAssesmentGet = async () => {
    try {
      setLoading(true);
      const response = await jobAssesment(jobDetailId);
      setAssesment(response?.data);
    } catch (error) {
      console.error("Error fetching job details:", error);
    } finally {
      setLoading(false);
    }
  };

  const talent = async () => {
    try {
      const response = await jobAssesmentTalents(assesmentId2);
      setTalents(response?.data);
    } catch (error) {
      console.error("Error fetching job details:", error);
    }
  };

  useEffect(() => {
    jobAssesmentGet();
    talent();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!assesment) return <p className="text-center mt-10">No data found</p>;

  const job = assesment?.job;
  const assessmentList = talents?.talents || [];
  const assessmentListID = talents?.assessment?.id || [];
  console.log(assessmentListID);
  return (
    <div className="w-full mx-auto p-6 bg-white rounded-xl shadow-sm">
      {/* Sarlavha qismi */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-2 gap-4">
        <div className="flex items-center gap-4">
          <Image src={apple} alt="apple" width={60} height={60} />
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {job?.title}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center text-gray-500 text-sm mb-2 gap-2">
              <div className="flex items-center">
                <FaUser className="mr-2" />
                <span>{job?.roleName}</span>
              </div>
              <span className="hidden sm:block mx-2">•</span>
              <div className="flex items-center">
                <FaCalendarAlt className="mr-2" />
                <span>
                  Created at: {new Date(job?.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mb-10">{job?.description}</p>
      {/* Asosiy ma'lumotlar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 px-5">
        <Card className="px-5 py-4 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Expected Salary</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaMoneyBillWave className="text-[#32C949]" />
              <span>
                ${job?.minSalary} - ${job?.maxSalary}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="px-5 py-4 bg-green-50 border-l-4 border-green-500 rounded-xl">
          <CardContent className="p-0">
            <p className="text-sm text-gray-600 font-medium">Work Mode</p>
            <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
              <FaStar className="text-green-500" />
              <span>{job?.workMode}</span>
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

      {/* Assessments qismi */}
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Talent list</h2>

      <div className="border p-4 rounded-lg mb-4">
        {assessmentList &&
          assessmentList?.map((t: any) => (
            <div key={t.userId}>
              <div className="flex items-center gap-4 my-3">
                <Image
                  src={t.profileImageUrl || "/default-avatar.png"}
                  alt={t.firstName || "User avatar"}
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />

                <div>
                  <p className="font-medium text-gray-800">
                    {t.firstName} {t.lastName}
                  </p>
                  <p className="text-sm text-gray-500">{t.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
                <Card className="px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                  <CardContent className="p-0">
                    <p className="text-sm text-gray-600 font-medium">
                      Last Activity
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                      <FaMoneyBillWave className="text-[#32C949]" />
                      <span>20.01.2024</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                  <CardContent className="p-0">
                    <p className="text-sm text-gray-600 font-medium">
                      Attempts
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                      <FaMoneyBillWave className="text-[#32C949]" />
                      <span>4</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                  <CardContent className="p-0">
                    <p className="text-sm text-gray-600 font-medium">
                      Duration
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                      <FaMoneyBillWave className="text-[#32C949]" />
                      <span>45 min</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                  <CardContent className="p-0">
                    <p className="text-sm text-gray-600 font-medium">Status</p>
                    <div className="flex items-center gap-2 mt-2 text-gray-800 font-semibold">
                      <FaMoneyBillWave className="text-[#32C949]" />
                      <span>Completed</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="flex justify-end gap-4 mt-10">
                <button
                  onClick={() =>
                    router.push(
                      `/hr/massage?userId=${t?.userId}`
                    )
                  }
                  className="py-2 px-5 bg-gray-200 hover:bg-gray-300 transition rounded-lg text-gray-700 font-medium"
                >
                  Request Interview
                </button>
                <button
                  onClick={() =>
                    router.push(
                      `/hr/jobs/viewresult/${t?.userId}?assesmentId=${assesmentId}`
                    )
                  }
                  className="py-2 px-5 flex items-center gap-2 bg-green-600 hover:bg-green-700 transition text-white rounded-lg font-medium"
                >
                  <FaEye />
                  <span>View Result {t?.userId}</span>
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ViewAssessment;
