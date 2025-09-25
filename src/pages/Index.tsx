import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { MindMap } from "@/components/MindMap";
import { DecisionTree } from "@/components/DecisionTree";
import { Brain, TreePine } from "lucide-react";

const Index = () => {
  const [viewMode, setViewMode] = useState<"mindmap" | "tree">("mindmap");

  const dataStructure = {
    "LearningInformation": {
      "Toddle (ES + MS)": [
        "classroom learning",
        "activities"
      ],
      "MyTime (HS)": [
        "class feedback",
        "assignments",
        "reports",
        "timetables"
      ]
    },
    "OperationalInformation": {
      "WAB Mobile Connect": [
        "events",
        "student absences",
        "bus changes",
        "report cards",
        "trip permissions",
        "health info",
        "parent ID cards",
        "staff directory",
        "WAB Weekly",
        "special email archive"
      ],
      "Parent Portal": [
        "calendars",
        "policies",
        "staff directory"
      ],
      "SchoolsBuddy": [
        "WABX sports and activity sign-up"
      ],
      "Vidigami": [
        "photos sharing platform"
      ],
      "PickATime": [
        "parent, student, teacher conferences booking system"
      ],
      "Sodexo": [
        "top up",
        "menu",
        "nutrition"
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            WAB's Data Structure MVP
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Explore the school's digital ecosystem through interactive visualizations
          </p>
          
          {/* View Toggle */}
          <Card className="inline-flex items-center gap-4 p-4 shadow-elevated">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              <span className="font-medium">Mind Map</span>
            </div>
            <Switch
              checked={viewMode === "tree"}
              onCheckedChange={(checked) => setViewMode(checked ? "tree" : "mindmap")}
              className="data-[state=checked]:bg-secondary"
            />
            <div className="flex items-center gap-2">
              <TreePine className="w-5 h-5 text-secondary" />
              <span className="font-medium">Decision Tree</span>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="w-full">
          {viewMode === "mindmap" ? (
            <MindMap data={dataStructure} />
          ) : (
            <DecisionTree data={dataStructure} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;