import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, ExternalLink } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AppItem, AppLink } from "@/data/appsData";
import { useTranslation } from "react-i18next";

interface FeatureFinderProps {
  data: AppItem[];
}

interface FeatureMapping {
  featureName: string;
  appPath: string[];
  tutorialLink?: string;
  parentTutorialLink?: string;
  appLinks: Array<{ url: string; label: string }>;
}

export const FeatureFinder = ({ data }: FeatureFinderProps) => {
  const { t } = useTranslation();
  const [selectedFeature, setSelectedFeature] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [hasClosedDropdown, setHasClosedDropdown] = useState(false);

  // Helper function to translate app/item names
  const translateName = (name: string): string => {
    if (name.startsWith("apps.")) {
      return t(name);
    }
    return name;
  };

  // Build a flat list of only leaf features with their app paths
  const buildFeatureMapping = (items: AppItem[], path: string[] = [], parentTutorialLink?: string, parentLinks?: AppLink): FeatureMapping[] => {
    const features: FeatureMapping[] = [];
    
    items.forEach(item => {
      const translatedName = translateName(item.name);
      const currentPath = [...path, translatedName];
      
      // Update parent tutorial link if current item has one
      const currentParentTutorial = item.tutorialLink || parentTutorialLink;
      
      // Merge parent links with current item's links (current item takes precedence)
      const currentParentLinks = item.links || parentLinks;
      
      // Only add leaf nodes (items with no children or type === "feature")
      const isLeaf = !item.children || item.children.length === 0;
      
      if (isLeaf) {
        // Build app links array from the links object
        const appLinks: Array<{ url: string; label: string }> = [];
        
        // Use current item's links if available, otherwise use parent links
        const linksToUse = item.links || parentLinks;
        
        if (linksToUse) {
          // Add primary link first
          if (linksToUse.primary) {
            appLinks.push({ 
              url: linksToUse.primary, 
              label: 'Primary' 
            });
          }
          
          // Add other links (MS, ES, etc.)
          Object.entries(linksToUse).forEach(([key, value]) => {
            if (key !== 'primary' && value) {
              appLinks.push({ 
                url: value, 
                label: key.toUpperCase() 
              });
            }
          });
        }
        
        // Add this item as a feature
        features.push({
          featureName: translatedName,
          appPath: currentPath,
          tutorialLink: item.tutorialLink,
          parentTutorialLink: currentParentTutorial,
          appLinks: appLinks
        });
      }
      
      // Recursively process children
      if (item.children && item.children.length > 0) {
        features.push(...buildFeatureMapping(item.children, currentPath, currentParentTutorial, currentParentLinks));
      }
    });
    
    return features;
  };

  const allFeatures = buildFeatureMapping(data);
  
  // Group features by name (case-insensitive)
  const featureGroups: Record<string, FeatureMapping[]> = {};
  allFeatures.forEach(feature => {
    const key = feature.featureName.toLowerCase();
    if (!featureGroups[key]) {
      featureGroups[key] = [];
    }
    featureGroups[key].push(feature);
  });

  // Get unique feature names sorted alphabetically (case-insensitive)
  const uniqueFeatureNames = Object.keys(featureGroups)
    .map(key => featureGroups[key][0].featureName)
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

  const selectedFeatureMappings = selectedFeature 
    ? featureGroups[selectedFeature.toLowerCase()] || []
    : [];

  return (
    <div className="max-w-2xl mx-auto space-y-6 bg-white p-6 rounded-lg">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Search className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold" style={{ color: '#2262D5' }}>{t("common.findYourApp")}</h2>
        </div>
        <p className="text-muted-foreground text-sm">
          {t("common.selectWhatYouNeed")}
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            {t("common.whatDoYouNeed")}
          </label>
          <Popover open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) setHasClosedDropdown(true);
          }}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between"
              >
                {selectedFeature || t("common.selectFeatureOrTask")}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0" align="start">
              <Command
                filter={(value, search) => {
                  if (!search) return 1;
                  const searchLower = search.toLowerCase();
                  const valueLower = value.toLowerCase();
                  
                  // First check: simple contains check (catches acronyms in parentheses)
                  if (valueLower.includes(searchLower)) return 1;
                  
                  // Second check: word starts with (better UX for word matching)
                  const words = valueLower.split(/\s+/);
                  const hasWordStartingWithSearch = words.some(word => {
                    // Strip leading punctuation from the word
                    const cleanedWord = word.replace(/^[^\w]+/, '');
                    return cleanedWord.startsWith(searchLower);
                  });
                  
                  return hasWordStartingWithSearch ? 1 : 0;
                }}
              >
                <CommandInput placeholder={t("common.searchFeatures")} />
                <CommandList>
                  <CommandEmpty>{t("common.noFeatureFound")}</CommandEmpty>
                  <CommandGroup>
                    {uniqueFeatureNames.map((feature) => (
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

        {hasClosedDropdown && (
          <Alert className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
            <AlertDescription className="text-sm text-foreground">
              <strong>{t("common.cantFindWhatYoureLookingFor")}</strong>
              <ol className="mt-2 ml-4 list-decimal space-y-1">
                <li>{t("common.goOverList")}</li>
                <li>{t("common.requestMissingInfo")}</li>
              </ol>
            </AlertDescription>
          </Alert>
        )}

        {selectedFeature && selectedFeatureMappings.length > 0 && (
          <Card variant="default" className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-headline">
                <span className="text-primary">→</span>
                {selectedFeatureMappings.length === 1 ? t("common.useThisApp") : t("common.useTheseApps")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {selectedFeatureMappings.map((mapping, index) => {
                  const colors = ['#7346C3', '#008995', '#2262D5'];
                  const bgColor = colors[index % colors.length];
                  
                  return (
                    <div key={`${mapping.appPath.join('-')}-${index}`} className="p-4 rounded-xl shadow-sm space-y-3" style={{ backgroundColor: bgColor, color: 'white' }}>
                      {/* App Path */}
                      <h3 className="font-bold text-lg">
                        {mapping.appPath.join(' > ')}
                      </h3>
                      
                      {/* Links Section - Column Layout */}
                      <div className="flex flex-col gap-2 mt-3">
                        {/* Tutorial Link - Show own tutorial or parent tutorial */}
                        {(mapping.tutorialLink || mapping.parentTutorialLink) && (
                          <a 
                            href={mapping.tutorialLink || mapping.parentTutorialLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between bg-white/20 hover:bg-white/30 px-3 py-2 rounded transition-colors"
                          >
                            <span className="text-sm font-medium">{t("common.howToAccessApp")}</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        
                        {/* App Links */}
                        {mapping.appLinks.length > 0 && (
                          <>
                            {mapping.appLinks.map((link, linkIndex) => (
                              <a 
                                key={linkIndex}
                                href={link.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center justify-between bg-white/20 hover:bg-white/30 px-3 py-2 rounded transition-colors"
                              >
                                <span className="text-sm font-medium">
                                  {t("common.goThere")} {link.label !== 'Primary' ? `(${link.label})` : ''}
                                </span>
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            ))}
                          </>
                        )}
                      </div>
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
