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

  const resetSelections = (level: "category" | "platform") => {
    if (level === "category") {
      setSelectedPlatform("");
    }
  };

  return (
    <Card className="p-6 bg-card shadow-elevated">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Interactive Decision Tree</h2>
          <p className="text-muted-foreground">
            Navigate through the data structure using dropdown selections
          </p>
        </div>

        {/* Decision Path */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-center">
          {/* Step 1: Category Selection */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
              1
            </div>
            <label className="text-sm font-medium">Information Type</label>
            <Select
              value={selectedCategory}
              onValueChange={(value) => {
                setSelectedCategory(value);
                resetSelections("category");
              }}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select category..." />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "LearningInformation" ? "Learning Information" : "Operational Information"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Arrow */}
          {selectedCategory && (
            <ChevronRight className="w-6 h-6 text-muted-foreground hidden lg:block" />
          )}

          {/* Step 2: Platform Selection */}
          {selectedCategory && (
            <div className="flex flex-col items-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-sm">
                2
              </div>
              <label className="text-sm font-medium">Platform/System</label>
              <Select
                value={selectedPlatform}
                onValueChange={setSelectedPlatform}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select platform..." />
                </SelectTrigger>
                <SelectContent>
                  {platforms.map((platform) => (
                    <SelectItem key={platform} value={platform}>
                      {platform}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Arrow */}
          {selectedPlatform && (
            <ChevronRight className="w-6 h-6 text-muted-foreground hidden lg:block" />
          )}

          {/* Step 3: Features Display */}
          {selectedPlatform && (
            <div className="flex flex-col items-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
                3
              </div>
              <label className="text-sm font-medium">Features</label>
              <div className="w-48 p-3 border rounded-md bg-muted/30 min-h-[2.5rem] flex items-center">
                <span className="text-sm text-muted-foreground">
                  {features.length} feature{features.length !== 1 ? 's' : ''} available
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Current Selection Summary */}
        {selectedCategory && (
          <Card className="p-4 bg-muted/30">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary mt-0.5" />
              <div className="space-y-2">
                <h3 className="font-semibold">Current Selection</h3>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">Category:</span>{" "}
                    <Badge 
                      variant={selectedCategory === "LearningInformation" ? "default" : "secondary"}
                      className={selectedCategory === "LearningInformation" ? "bg-learning" : "bg-operational"}
                    >
                      {selectedCategory === "LearningInformation" ? "Learning Information" : "Operational Information"}
                    </Badge>
                  </p>
                  {selectedPlatform && (
                    <p>
                      <span className="font-medium">Platform:</span>{" "}
                      <Badge variant="outline">{selectedPlatform}</Badge>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Features Display */}
        {features.length > 0 && (
          <Card className="p-4">
            <h3 className="font-semibold mb-3">Available Features</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-muted/50 border text-sm font-medium text-center hover:bg-muted/70 transition-colors"
                >
                  {feature}
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Help Text */}
        {!selectedCategory && (
          <div className="text-center py-8">
            <div className="inline-flex items-center gap-2 text-muted-foreground">
              <Info className="w-4 h-4" />
              <span>Start by selecting an information type above</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};