import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MindMap } from "@/components/MindMap";
import { DecisionTree } from "@/components/DecisionTree";
import { FeatureFinder } from "@/components/FeatureFinder";
import { Brain, TreePine, Search } from "lucide-react";
import { dataStructure } from "@/data/wabDataStructure";

const Index = () => {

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