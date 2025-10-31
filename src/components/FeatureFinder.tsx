import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

interface AppData {
  link?: string;
  features?: string[];
  [key: string]: any;
}

interface FeatureFinderProps {
  data: Record<string, AppData>;
}

export const FeatureFinder = ({ data }: FeatureFinderProps) => {
  const [selectedFeature, setSelectedFeature] = useState<string>("");

  // Create a reverse mapping: feature -> app(s) and links
  const featureToApps: Record<string, Array<{app: string, nestedApp?: string, link?: string}>> = {};
  
  Object.entries(data).forEach(([app, appData]) => {
    const link = appData.link;
    
    // Check for direct features
    if (appData.features && appData.features.length > 0) {
      appData.features.forEach(feature => {
        if (!featureToApps[feature]) {
          featureToApps[feature] = [];
        }
        featureToApps[feature].push({ app, link });
      });
    }
    
    // Check for nested apps
    Object.keys(appData).forEach(key => {
      if (key !== 'link' && key !== 'features' && Array.isArray(appData[key])) {
        (appData[key] as string[]).forEach(feature => {
          if (!featureToApps[feature]) {
            featureToApps[feature] = [];
          }
          featureToApps[feature].push({ app, nestedApp: key, link });
        });
      }
    });
  });

  // Get all unique features sorted alphabetically (case-insensitive)
  const allFeatures = Object.keys(featureToApps).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

  const appsForSelectedFeature = selectedFeature ? featureToApps[selectedFeature] || [] : [];

  return (
    <div className="max-w-2xl mx-auto space-y-6 bg-white p-6 rounded-lg">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Search className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold" style={{ color: '#2262D5' }}>Find Your App</h2>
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
          <Card variant="default" className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-headline">
                <span className="text-primary">→</span>
                Use {appsForSelectedFeature.length === 1 ? 'this app' : 'these apps'}:
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {appsForSelectedFeature.map((item, index) => {
                  const appData = data[item.app];
                  let allFeatures: string[] = [];
                  
                  if (item.nestedApp) {
                    allFeatures = appData[item.nestedApp] as string[];
                  } else if (appData.features) {
                    allFeatures = appData.features;
                  }
                  
                  // Sort features alphabetically (case-insensitive)
                  allFeatures = allFeatures.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
                  
                  const colors = ['#7346C3', '#008995', '#2262D5'];
                  const bgColor = colors[index % colors.length];
                  
                  return (
                    <div key={`${item.app}-${index}`} className="p-4 rounded-xl shadow-sm" style={{ backgroundColor: bgColor, color: 'white' }}>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold">
                          {item.nestedApp ? `${item.app} > ${item.nestedApp}` : item.app}
                        </h3>
                        {item.link && (
                          <a 
                            href={item.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-white hover:text-white/80"
                          >
                            <Search className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className="text-sm mt-2">
                        Available features: {allFeatures.join(", ")}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};