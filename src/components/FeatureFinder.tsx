import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

interface FeatureFinderProps {
  data: Record<string, string[]>;
}

export const FeatureFinder = ({ data }: FeatureFinderProps) => {
  const [selectedFeature, setSelectedFeature] = useState<string>("");

  // Create a reverse mapping: feature -> app(s)
  const featureToApps: Record<string, string[]> = {};
  Object.entries(data).forEach(([app, features]) => {
    features.forEach(feature => {
      if (!featureToApps[feature]) {
        featureToApps[feature] = [];
      }
      featureToApps[feature].push(app);
    });
  });

  // Get all unique features sorted alphabetically
  const allFeatures = Object.keys(featureToApps).sort();

  const appsForSelectedFeature = selectedFeature ? featureToApps[selectedFeature] || [] : [];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Search className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Find Your App</h2>
        </div>
        <p className="text-muted-foreground text-sm">
          Select what you need to do, and we'll show you which app to use.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            What do you need to do?
          </label>
          <Select value={selectedFeature} onValueChange={setSelectedFeature}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a feature or task..." />
            </SelectTrigger>
            <SelectContent>
              {allFeatures.map((feature) => (
                <SelectItem key={feature} value={feature}>
                  {feature}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedFeature && appsForSelectedFeature.length > 0 && (
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-primary">→</span>
                Use {appsForSelectedFeature.length === 1 ? 'this app' : 'these apps'}:
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {appsForSelectedFeature.map((app) => (
                  <div key={app} className="p-3 bg-secondary/50 rounded-lg border">
                    <h3 className="font-semibold text-foreground">{app}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Available features: {data[app].join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};