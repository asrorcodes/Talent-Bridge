"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import trash from "@/assets/icons/trash.svg";
import edit from "@/assets/icons/edit.svg";
import { useSearchJobs } from "../hooks/useJob";
import InfoBox from "../../dashboard/components/InfoBox";

const JobCard = () => {
  const { data, isLoading, isError } = useSearchJobs({
    page: 0,
    size: 10,
  });

  console.log(data);

  if (isLoading) return <p className="mt-4 text-gray-500">Loading jobs...</p>;
  if (isError)
    return <p className="mt-4 text-red-500">Failed to load jobs 😞</p>;

  const jobs = data?.data?.content || [];

  if (jobs?.length === 0) {
    return <p className="mt-4 text-gray-500">No jobs found.</p>;
  }

  return (
    <Card className="bg-white rounded-2xl p-5 border border-[#E2E6F5] relative shadow-[0_0_1px_0_#1C293D14]">
      {jobs.map((job: any) => (
        <>
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="p-2 rounded-[10px] bg-[#EBEFFA]">
              <Image src={edit} alt="edit" />
            </button>
            <button className="p-2 rounded-[10px] bg-[#E800001A]">
              <Image src={trash} alt="trash" />
            </button>
          </div>

          <CardContent className="p-0">
            <h3 className="text-lg font-semibold text-[#282F3D]">
              {job?.title}
            </h3>
            {/* Created By & Date */}
            <p className="text-sm text-[#697696] mt-1">
              Created by{" "}
              <span className="font-semibold">
                {job.createdBy.firstName} {job.createdBy.lastName}
              </span>{" "}
              — {new Date(job.createdAt).toLocaleString()} PM
            </p>
            <p className="text-sm text-[#282F3D] mt-4">{job.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <Card className="w-full px-5 py-3 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                <CardContent className="p-0">
                  <p className="text-sm text-[#697696] font-medium">Timezone</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold">
                    (GMT+5) Asia/Tashkent
                  </div>
                </CardContent>
              </Card>
               <Card className="w-full px-5 py-3 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl">
                <CardContent className="p-0">
                  <p className="text-sm text-[#697696] font-medium">Test</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold">
                    Icon <span>Value</span>
                  </div>
                </CardContent>
              </Card>
              
            </div>
          </CardContent>
        </>
      ))}
    </Card>
  );
};

export default JobCard;
