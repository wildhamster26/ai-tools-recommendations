import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MindMap } from "@/components/MindMap";
import { DecisionTree } from "@/components/DecisionTree";
import { FeatureFinder } from "@/components/FeatureFinder";
import { Brain, TreePine, Search } from "lucide-react";

const Index = () => {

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

  // Flattened data for the feature finder
  const flattenedData = {
    "Toddle (ES + MS)": [
      "classroom learning",
      "activities"
    ],
    "MyTime (HS)": [
      "class feedback",
      "assignments",
      "reports",
      "timetables"
    ],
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
  };

  return (
    <div className="min-h-screen bg-gradient-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-6">
            WAB's Data Structure MVP
          </h1>
        </div>

        {/* Main Content with Tabs */}
        <Tabs defaultValue="mindmap" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="mindmap" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              Mind Map
            </TabsTrigger>
            <TabsTrigger value="tree" className="flex items-center gap-2">
              <TreePine className="w-4 h-4" />
              Decision Tree
            </TabsTrigger>
            <TabsTrigger value="finder" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              Feature Finder
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="mindmap" className="mt-0">
            <MindMap data={dataStructure} />
          </TabsContent>
          
          <TabsContent value="tree" className="mt-0">
            <DecisionTree data={dataStructure} />
          </TabsContent>
          
          <TabsContent value="finder" className="mt-0">
            <FeatureFinder data={flattenedData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;