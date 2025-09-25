import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronRight, Info } from "lucide-react";

interface DecisionTreeProps {
  data: Record<string, Record<string, string[]>>;
}

export const DecisionTree = ({ data }: DecisionTreeProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("");

  const categories = Object.keys(data);
  const platforms = selectedCategory ? Object.keys(data[selectedCategory] || {}) : [];
  const features = selectedCategory && selectedPlatform ? data[selectedCategory]?.[selectedPlatform] || [] : [];

  return (
    <div className="bg-card rounded-lg border shadow-node p-6">
      <div className="space-y-8">
        {/* Root Node */}
        <div className="flex justify-center">
          <div className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold">
            WAB Data Structure
          </div>
        </div>

        {/* Category Level */}
        <div className="flex justify-center gap-8">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const isLearning = category === "LearningInformation";
            
            return (
              <div key={category} className="flex flex-col items-center space-y-4">
                {/* Connection line */}
                <div className="w-px h-8 bg-connection"></div>
                
                <button
                  onClick={() => {
                    setSelectedCategory(category);
                    setSelectedPlatform("");
                  }}
                  className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                    isSelected
                      ? isLearning
                        ? 'bg-learning text-learning-foreground border-learning'
                        : 'bg-operational text-operational-foreground border-operational'
                      : 'bg-card hover:bg-muted border-border'
                  }`}
                >
                  {isLearning ? "Learning Information" : "Operational Information"}
                </button>

                {/* Platform Level */}
                {isSelected && (
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-px h-6 bg-connection"></div>
                    <div className="grid gap-2 max-w-xs">
                      {platforms.map((platform) => {
                        const isPlatformSelected = selectedPlatform === platform;
                        const platformFeatures = data[category][platform];
                        
                        return (
                          <div key={platform} className="flex flex-col items-center">
                            <button
                              onClick={() => setSelectedPlatform(platform)}
                              className={`px-3 py-2 rounded border font-medium text-sm transition-all ${
                                isPlatformSelected
                                  ? 'bg-accent text-accent-foreground border-accent'
                                  : 'bg-card hover:bg-muted border-border'
                              }`}
                            >
                              {platform}
                            </button>
                            
                            {/* Features displayed directly below platform */}
                            {isPlatformSelected && (
                              <div className="mt-2 p-3 bg-muted/30 rounded border max-w-64">
                                <div className="text-xs font-medium text-center mb-2">Features:</div>
                                <div className="grid gap-1">
                                  {platformFeatures.map((feature, index) => (
                                    <div
                                      key={index}
                                      className="text-xs text-center py-1 px-2 bg-card rounded border"
                                    >
                                      {feature}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};