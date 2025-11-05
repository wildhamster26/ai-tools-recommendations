import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";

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
  const [open, setOpen] = useState(false);

  // Create a reverse mapping: feature -> app(s) and links
  const featureToApps: Record<string, Array<{app: string, nestedApp?: string, childName?: string, directLink?: string, directLinks?: Record<string, string>, logInTutorialLink?: string}>> = {};
  
  Object.entries(data).forEach(([app, appData]) => {
    const logInTutorialLink = appData.logInTutorialLink;
    const directLink = appData.directLink;
    const directLinks = appData.directLinks;
    
    // Check for direct features
    if (appData.features && appData.features.length > 0) {
      appData.features.forEach(feature => {
        if (!featureToApps[feature]) {
          featureToApps[feature] = [];
        }
        featureToApps[feature].push({ app, directLink, directLinks, logInTutorialLink });
      });
    }
    
    // Check for nested apps and children
    Object.keys(appData).forEach(key => {
      if (key !== 'directLink' && key !== 'directLinks' && key !== 'logInTutorialLink' && key !== 'features' && key !== 'children') {
        const value = appData[key];
        
        // Handle arrays that contain strings (features)
        if (Array.isArray(value)) {
          value.forEach(item => {
            // Only process if it's a string (feature), skip objects
            if (typeof item === 'string') {
              if (!featureToApps[item]) {
                featureToApps[item] = [];
              }
              featureToApps[item].push({ app, nestedApp: key, directLink, directLinks, logInTutorialLink });
            } else if (typeof item === 'object' && item.name) {
              // Handle objects with name property (like in Vidigami)
              if (!featureToApps[item.name]) {
                featureToApps[item.name] = [];
              }
              featureToApps[item.name].push({ 
                app, 
                nestedApp: key, 
                directLink: item.directLink || directLink, 
                directLinks: item.directLinks || directLinks, 
                logInTutorialLink 
              });
            }
          });
        } else if (typeof value === 'object' && value.children && Array.isArray(value.children)) {
          // Handle nested objects with children (like "WAB Learns" or "Parent Portal")
          value.children.forEach((child: any) => {
            if (child.name) {
              if (!featureToApps[child.name]) {
                featureToApps[child.name] = [];
              }
              featureToApps[child.name].push({ 
                app, 
                nestedApp: key,
                childName: child.name, 
                directLink: child.directLink || value.directLink || directLink, 
                directLinks: child.directLinks || value.directLinks || directLinks, 
                logInTutorialLink 
              });
            }
          });
        }
      }
    });
    
    // Handle children separately
    if (appData.children && Array.isArray(appData.children)) {
      appData.children.forEach((child: any) => {
        if (child.name) {
          if (!featureToApps[child.name]) {
            featureToApps[child.name] = [];
          }
          featureToApps[child.name].push({ 
            app, 
            childName: child.name, 
            directLink: child.directLink || directLink, 
            directLinks: child.directLinks || directLinks, 
            logInTutorialLink 
          });
        }
      });
    }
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
        <Alert className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
          <AlertDescription className="text-sm text-foreground">
            <strong>Can't find what you're looking for?</strong>
            <ol className="mt-2 ml-4 list-decimal space-y-1">
              <li>Go over the list and look for similar names. E.G. Teacher's emails are listed as "Staff directory".</li>
              <li>Request missing information via the feedback form linked at the top.</li>
            </ol>
          </AlertDescription>
        </Alert>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            What do you need to do?
          </label>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between"
              >
                {selectedFeature || "Select a feature or task..."}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0" align="start">
              <Command
                filter={(value, search) => {
                  if (!search) return 1;
                  const searchLower = search.toLowerCase();
                  const valueLower = value.toLowerCase();
                  
                  // Split the feature name into words
                  const words = valueLower.split(/\s+/);
                  
                  // Check if any word starts with the search term
                  const hasWordStartingWithSearch = words.some(word => word.startsWith(searchLower));
                  
                  return hasWordStartingWithSearch ? 1 : 0;
                }}
              >
                <CommandInput placeholder="Search features..." />
                <CommandList>
                  <CommandEmpty>No feature found.</CommandEmpty>
                  <CommandGroup>
                    {allFeatures.map((feature) => (
                      <CommandItem
                        key={feature}
                        value={feature}
                        onSelect={(currentValue) => {
                          setSelectedFeature(currentValue === selectedFeature ? "" : currentValue);
                          setOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            selectedFeature === feature ? "opacity-100" : "opacity-0"
                          )}
                        />
                        {feature}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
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
                  
                  if (item.childName) {
                    // For children, just show the child name as the feature
                    allFeatures = [item.childName];
                  } else if (item.nestedApp) {
                    const nestedData = appData[item.nestedApp];
                    if (Array.isArray(nestedData)) {
                      allFeatures = nestedData
                        .filter(f => typeof f === 'string')
                        .concat(nestedData.filter(f => typeof f === 'object' && f.name).map(f => f.name));
                    }
                  } else if (appData.features) {
                    allFeatures = appData.features;
                  }
                  
                  // Sort features alphabetically (case-insensitive)
                  allFeatures = allFeatures.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
                  
                  const colors = ['#7346C3', '#008995', '#2262D5'];
                  const bgColor = colors[index % colors.length];
                  
                  return (
                    <div key={`${item.app}-${index}`} className="p-4 rounded-xl shadow-sm flex flex-col" style={{ backgroundColor: bgColor, color: 'white' }}>
                      <div>
                        <h3 className="font-bold">
                          {item.childName ? `${item.app} > ${item.childName}` : item.nestedApp ? `${item.app} > ${item.nestedApp}` : item.app}
                        </h3>
                        <p className="text-sm mt-2">
                          {item.childName ? 'Feature' : 'Available features'}: {allFeatures.join(", ")}
                        </p>
                      </div>
                      
                      {/* Links at bottom */}
                      {(item.logInTutorialLink || item.directLink || item.directLinks) && (
                        <div className="mt-3 pt-3 border-t border-white/20 flex flex-col gap-2 text-sm">
                          {item.logInTutorialLink && (
                            <a 
                              href={item.logInTutorialLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-white hover:text-white/80 underline"
                            >
                              How to access this app
                            </a>
                          )}
                          {item.directLink && (
                            <a 
                              href={item.directLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-white hover:text-white/80 underline"
                            >
                              Go to app
                            </a>
                          )}
                          {item.directLinks && Object.entries(item.directLinks).map(([label, url]) => (
                            <a 
                              key={label}
                              href={url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-white hover:text-white/80 underline"
                            >
                              Go to app ({label})
                            </a>
                          ))}
                        </div>
                      )}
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