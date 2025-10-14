// components/AllDoneModal.tsx
"use client";

import Link from "next/link";

export default function AllDoneModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">All Done</h1>
          <p className="text-gray-600">Taking you to browse talent...</p>
        </div>

        {/* Progress Steps */}
        <div className="space-y-4 mb-8">
          {/* Step 1 - Completed */}
          <div className="flex items-center border border-gray-300 py-2 px-3 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-green-500 flex items-center justify-center mr-3 ">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="text-sm text-gray-800">
              Processing job requirements
            </span>
          </div>
          <div className="flex items-center border border-gray-300 py-2 px-3 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-green-500 flex items-center justify-center mr-3 ">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="text-sm text-gray-800">
              Connecting to Talent bridge Talent Network
            </span>
          </div>
          <div className="flex items-center border border-gray-300 py-2 px-3 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-green-500 flex items-center justify-center mr-3 ">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="text-sm text-gray-800">Fetching skill sets</span>
          </div>
          <div className="flex items-center border border-gray-300 py-2 px-3 rounded-lg">
            <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-green-500 flex items-center justify-center mr-3 ">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="text-sm text-gray-800">
              Matching the best talent for your job opportunity
            </span>
          </div>
        </div>
        {/* Action Button */}
        <button
          onClick={() => (window.location.href = "/hr/jobs")}
          className="w-full px-6 py-3 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 transition-colors duration-200 shadow-md hover:shadow-lg"
        >
          Continue Browsing
        </button>
      </div>
    </div>
  );
}
