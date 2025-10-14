"use client";
import { assesmentQuestionGET } from "@/features/protected/hr/jobs/api/assesment";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const ViewQuestion = () => {
  const { id } = useParams();
  const [questions, setQuestions] = useState<any[]>([]);
  const stageId = Number(id);
  const question = async () => {
    const response = await assesmentQuestionGET(stageId);
    setQuestions(response?.data);
  };

  useEffect(() => {
    question();
  }, [id]);
  return (
    <div className="w-full bg-white p-6 rounded-xl ">
      <h1 className="font-bold">Question</h1>
      <p className="text-gray-500 mb-10">
        One assessment can contain multiple stages.
      </p>
      <div>
        {questions?.map((ques, idx) => (
          <div key={idx} className="border border-gray-300 rounded-lg p-5 mb-2">
            <p className="text-gray-500 ">Question {idx + 1}</p>
            <h1 className="font-bold my-3">{ques?.questionText}</h1>
            <div>
              {ques?.options.map((options: any, idx: number) => (
                <p className="text-gray-500 my-2 ml-4" key={idx}>
                  {options?.optionText}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewQuestion;
