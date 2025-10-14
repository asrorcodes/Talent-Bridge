"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import trash from "@/assets/icons/trash.svg";
import { useSearchJobs } from "../hooks/useJob";
import { FaMoneyBill, FaSuitcase } from "react-icons/fa";
import { deleteJob } from "../api/jobApi";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
type JobCardProps = {
  hasAssessment?: any; // ❗️ optional qilib qo‘ydik
};
const JobCard = ({ hasAssessment }: JobCardProps) => {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useSearchJobs({
    hasAssessment: hasAssessment,
    page: 0,
    size: 100,
  });

  if (isLoading) return <p className="mt-4 text-gray-500">Loading jobs...</p>;
  if (isError)
    return <p className="mt-4 text-red-500">Failed to load jobs 😞</p>;

  const jobs = data?.data?.content || [];

  if (jobs?.length === 0) {
    return <p className="mt-4 text-gray-500">No jobs found.</p>;
  }

  const deletejobs = async (id: number) => {
    // ✅ Alert bilan tasdiqlash
    const confirmed = window.confirm(
      "Are you sure you want to delete this job? This action cannot be undone."
    );
    if (!confirmed) return;

    try {
      await deleteJob(id);
      toast.success("Job deleted successfully ✅");
      refetch(); // 🔁 o‘chirgandan keyin ro‘yxatni yangilash
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete job ❌");
    }
  };

  const redirectUrl = (id: number) => {
    hasAssessment
      ? router.push(`/hr/jobs/${id}`)
      : router.push(`/hr/jobs/withoutAssesment/${id}`);
  };

  return (
    <div className="space-y-5 w-full rounded-2xl">
      {jobs.map((job: any, index: any) => (
        <Card
          onClick={() => redirectUrl(job?.id)}
          key={index}
          className="bg-white rounded-2xl p-5 border border-[#E2E6F5] relative shadow-[0_0_1px_0_#1C293D14]"
        >
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation(); // ✅ Card click ishlamaydi
                deletejobs(job.id);
              }}
              className="p-2 rounded-[10px] bg-[#E800001A]"
            >
              <Image src={trash} alt="trash" />
            </button>
          </div>

          <CardContent className="p-0">
            <h3 className="text-lg font-semibold text-[#282F3D]">
              {job?.title}
            </h3>

            <p className="text-sm text-[#697696] mt-1">
              Created by{" "}
              <span className="font-semibold">
                {job?.createdBy?.firstName} {job?.createdBy?.lastName}
              </span>{" "}
              — {new Date(job?.createdAt).toLocaleString()}
            </p>

            <p className="text-sm text-[#282F3D] mt-4">{job?.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <Card className="w-full px-5 py-3 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                <CardContent className="p-0">
                  <p className="text-sm text-[#697696] font-medium">Role</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold">
                    <FaSuitcase /> <span>{job?.roleName}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="w-full px-5 py-3 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                <CardContent className="p-0">
                  <p className="text-sm text-[#697696] font-medium">Budget</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold">
                    <FaMoneyBill />{" "}
                    <span>
                      ${job?.minSalary} – ${job?.maxSalary}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* {!hasAssessment && <AssessmentOptions />} */}
    </div>
  );
};

export default JobCard;
