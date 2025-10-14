"use client";

import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AssesmentStep1Props {
  data: {
    assessmentName: string;
    deadline: string;
    selectedTalents: number[];
  };
  onDataChange: (data: any) => void;
  selectedTalentsCount: number;
}

const AssesmentStep1 = ({ data, onDataChange, selectedTalentsCount }: AssesmentStep1Props) => {
  const handleChange = (field: string, value: string) => {
    onDataChange({
      ...data,
      [field]: value
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Basic Information
        </h2>
        <p className="text-gray-600">
          Set up the basic details for your assessment
        </p>
        {selectedTalentsCount > 0 && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <p className="text-green-700 font-medium">
              ✅ {selectedTalentsCount} talent(s) selected for this assessment
            </p>
          </div>
        )}
      </div>

      <CardContent className="space-y-6 p-0">
        <div className="space-y-3">
          <Label className="text-gray-700 font-medium text-sm">
            Assessment Name *
          </Label>
          <Input
            type="text"
            value={data.assessmentName}
            onChange={(e) => handleChange("assessmentName", e.target.value)}
            placeholder='Enter the assessment title, e.g. "JavaScript Fundamentals"'
            className="p-3 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
          />
        </div>

        <div className="space-y-3">
          <Label className="text-gray-700 font-medium text-sm">
            Deadline *
          </Label>
          <Input
            type="date"
            value={data.deadline}
            onChange={(e) => handleChange("deadline", e.target.value)}
            className="p-3 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
          />
        </div>

        {/* Selected Talents Info */}
        <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <Label className="text-blue-700 font-medium text-sm">
            Selected Talents
          </Label>
          <p className="text-blue-600 text-sm">
            {selectedTalentsCount} talent(s) will receive this assessment
          </p>
          <p className="text-blue-500 text-xs">
            Talent selection was made on the previous page
          </p>
        </div>
      </CardContent>
    </div>
  );
};

export default AssesmentStep1;