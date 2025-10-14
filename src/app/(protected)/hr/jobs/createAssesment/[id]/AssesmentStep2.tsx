"use client";

import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { Stage } from "./page";

interface AssesmentStep2Props {
  stages: Stage[];
  onAddStage: () => void;
  onUpdateStage: (id: number, field: keyof Stage, value: string) => void;
  onRemoveStage: (id: number) => void;
}

const AssesmentStep2 = ({
  stages,
  onAddStage,
  onUpdateStage,
  onRemoveStage,
}: AssesmentStep2Props) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Assessment Stages
        </h2>
        <p className="text-gray-600">
          One assessment can contain multiple stages
        </p>
      </div>

      <CardContent className="space-y-6 p-0">
        {stages.map((stage, index) => (
          <div
            key={stage.id}
            className="bg-gray-50 p-6 rounded-lg border border-gray-200 relative"
          >
            {stages.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onRemoveStage(stage.id)}
                className="absolute top-4 right-4 text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}

            <h3 className="font-medium text-gray-800 mb-4">
              Stage {index + 1}
            </h3>

            <div className="space-y-4">
              <div className="space-y-3">
                <Label className="text-gray-700 font-medium text-sm">
                  Stage Type *
                </Label>
                <Select
                  value={stage.stageType}
                  onValueChange={(value) =>
                    onUpdateStage(stage.id, "stageType", value)
                  }
                >
                  <SelectTrigger className="w-full p-3 border-gray-300 focus:ring-2 focus:ring-blue-200 transition-colors">
                    <SelectValue placeholder="Choose a type..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MULTIPLE_CHOICE">
                      Multiple Choice
                    </SelectItem>
                    <SelectItem value="THEORY">Theory</SelectItem>
                    <SelectItem value="PRACTICAL">Practical</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-gray-700 font-medium text-sm">
                  Difficulty *
                </Label>
                <Select
                  value={stage.difficulty}
                  onValueChange={(value) =>
                    onUpdateStage(stage.id, "difficulty", value)
                  }
                >
                  <SelectTrigger className="w-full p-3 border-gray-300 focus:ring-2 focus:ring-blue-200 transition-colors">
                    <SelectValue placeholder="Choose difficulty..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EASY">Easy</SelectItem>
                    <SelectItem value="MEDIUM">Medium</SelectItem>
                    <SelectItem value="HARD">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-gray-700 font-medium text-sm">
                  Time Limit (optional) (Minutes)
                </Label>
                <Input
                  type="number"
                  value={stage.timeLimit}
                  onChange={(e) =>
                    onUpdateStage(stage.id, "timeLimit", e.target.value)
                  }
                  placeholder="e.g. 30"
                  className="p-3 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                />
              </div>
            </div>
          </div>
        ))}

        <Button
          variant="outline"
          onClick={onAddStage}
          className="w-full p-6 border-dashed border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700 hover:border-green-600 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Another Stage
        </Button>
      </CardContent>
    </div>
  );
};

export default AssesmentStep2;
