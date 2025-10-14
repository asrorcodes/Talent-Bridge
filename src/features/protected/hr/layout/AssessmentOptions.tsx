"use client";
import React from "react";

const AssessmentOptions = () => {
  return (
    <div className="w-full flex items-center justify-end gap-3 bg-white px-10 py-3">
      {/* Generate with AI assessment */}
      <button
        className="flex gap-3 px-4 py-[14px] text-white text-[16px] font-medium leading-[20px] rounded-[12px] cursor-pointer"
        style={{
          background: "linear-gradient(180deg, #5D7CF6 0%, #4E3CF4 100%)",
          border: "1px solid",
          borderImageSource: `conic-gradient(from 14.48deg at 50% 50%, rgba(255, 255, 255, 0) 0deg, #FFB300 360deg),
										radial-gradient(50% 50% at 50% 50%, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%),
										linear-gradient(266.27deg, #FFFFFF 1.32%, rgba(255, 255, 255, 0) 97.42%)`,
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_1232_10325)">
            <path
              d="M3.75008 18.3335V14.1668M3.75008 5.83346V1.66679M1.66675 3.75013H5.83341M1.66675 16.2501H5.83341M10.8334 2.50013L9.38827 6.25751C9.15326 6.86854 9.03575 7.17405 8.85302 7.43103C8.69107 7.65879 8.49208 7.85779 8.26432 8.01974C8.00734 8.20247 7.70182 8.31997 7.0908 8.55498L3.33341 10.0001L7.0908 11.4453C7.70183 11.6803 8.00734 11.7978 8.26432 11.9805C8.49208 12.1425 8.69107 12.3415 8.85302 12.5692C9.03575 12.8262 9.15326 13.1317 9.38827 13.7427L10.8334 17.5001L12.2786 13.7427C12.5136 13.1317 12.6311 12.8262 12.8138 12.5692C12.9758 12.3415 13.1748 12.1425 13.4025 11.9805C13.6595 11.7978 13.965 11.6803 14.576 11.4453L18.3334 10.0001L14.576 8.55498C13.965 8.31997 13.6595 8.20246 13.4025 8.01974C13.1748 7.85779 12.9758 7.65879 12.8138 7.43103C12.6311 7.17405 12.5136 6.86854 12.2786 6.25751L10.8334 2.50013Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1232_10325">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
        Generate with AI assessment
      </button>

      {/* Use a ready-made assessment */}
      <button className="px-4 py-[14px] text-white bg-[#07B012] text-[16px] font-medium leading-[20px] rounded-[12px] cursor-pointer">
        Use a ready-made assessment
      </button>
    </div>
  );
};

export default AssessmentOptions;
