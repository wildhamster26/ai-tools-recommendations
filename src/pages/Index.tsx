import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MindMap } from "@/components/MindMap";
import { DecisionTree } from "@/components/DecisionTree";
import { FeatureFinder } from "@/components/FeatureFinder";
import { Brain, TreePine, Search } from "lucide-react";

const Index = () => {

  const dataStructure = {
    "Single Sign On": {
      "link": "https://resources.finalsite.net/images/v1633930084/wabedu/qhzna2q85quvtmkbhnpx/ParentSSOProcessFlow.pdf",
      "Parent Portal": [
        "calendars",
        "policies",
        "staff directory",
        "health info",
        "WAB Weekly",
        "special email archive"
      ],
      "MyTime (HS)": [
        "class feedback",
        "assignments",
        "reports",
        "timetables"
      ],
      "Vidigami": [
        "photos sharing platform",
        "albums"
      ],
      "PickATime": [
        "parent, student, teacher conferences booking system"
      ],
      "SchoolsBuddy": [
        "WABX sports and activity sign-up"
      ]
    },
    "WAB Mobile Connect": {
      "link": "https://www.wab-edu.cn/wab-mobile-connect",
      "features": [
        "events",
        "student absences",
        "bus changes",
        "report cards",
        "trip permissions",
        "health info",
        "parent ID cards",
        "staff directory",
        "WAB Weekly",
        "special email archive",
        "MAP results"
      ]
    },
    "Toddle (ES + MS)": {
      "link": "https://learn.wab.edu/EdTech/Parents/Toddle",
      "features": [
        "classroom learning",
        "activities",
        "assignments"
      ]
    },
    "Sodexo": {
      "link": "https://parents.wab-edu.cn/daily-life/food-service",
      "features": [
        "top up",
        "menu",
        "nutrition"
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Feedback Link */}
        <div className="text-center mb-4">
          <p className="text-sm text-muted-foreground">
            <a 
              href="https://forms.office.com/r/N0miwxzxNB" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline"
            >
              Please take a minute to help improve this app
            </a>
          </p>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-6" style={{ color: '#2262D5' }}>
            WAB's Data Structure MVP
          </h1>
        </div>

        {/* Main Content with Tabs */}
        <Tabs defaultValue="finder" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="finder" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">Feature Finder</span>
            </TabsTrigger>
            <TabsTrigger value="tree" className="flex items-center gap-2">
              <TreePine className="w-4 h-4" />
              <span className="hidden md:inline">Decision Tree</span>
            </TabsTrigger>
            <TabsTrigger value="mindmap" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              <span className="hidden md:inline">Mind Map</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="finder" className="mt-0">
            <FeatureFinder data={dataStructure} />
          </TabsContent>
          
          <TabsContent value="tree" className="mt-0">
            <DecisionTree data={dataStructure} />
          </TabsContent>
          
          <TabsContent value="mindmap" className="mt-0">
            <MindMap data={dataStructure} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;