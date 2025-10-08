"use client";

import JobCard from "../../jobs/components/JobCard";
import ScheduleCard from "./ScheduleCard";

const DashboardPage = () => {
  return (
    <section className="w-full flex flex-col gap-5 lg:flex-row">
      <JobCard />
      <ScheduleCard />
    </section>
  );
};

export default DashboardPage;
