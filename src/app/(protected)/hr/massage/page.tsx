"use client";

import { Suspense } from "react";
import MessagesPage from "@/features/protected/hr/messages/components/MessagesPage";

const Page = () => {
  return (
    <Suspense fallback={<div>Loading messages...</div>}>
      <MessagesPage />
    </Suspense>
  );
};

export default Page;
