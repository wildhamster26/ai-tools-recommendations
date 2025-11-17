import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, ExternalLink } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AppItem } from "@/data/appsData";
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
  const { t } = useTranslation('common');
  const [selectedFeature, setSelectedFeature] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [hasClosedDropdown, setHasClosedDropdown] = useState(false);

  const buildFeatureMapping = (items: AppItem[], path: string[] = [], parentTutorialLink?: string): FeatureMapping[] => {
    const features: FeatureMapping[] = [];
    
    items.forEach(item => {
      const currentPath = [...path, item.name];
      const currentParentTutorial = item.tutorialLink || parentTutorialLink;
      const isLeaf = !item.children || item.children.length === 0;
      
      if (isLeaf) {
        const appLinks: Array<{ url: string; label: string }> = [];
        
        if (item.links) {
          if (item.links.primary) {
            appLinks.push({ url: item.links.primary, label: 'Primary' });
          }
          
          Object.entries(item.links).forEach(([key, value]) => {
            if (key !== 'primary' && value) {
              appLinks.push({ url: value, label: key.toUpperCase() });
            }
          });
        }
        
        features.push({
          featureName: item.name,
          appPath: currentPath,
          tutorialLink: item.tutorialLink,
          parentTutorialLink: currentParentTutorial,
          appLinks: appLinks
        });
      }
      
      if (item.children && item.children.length > 0) {
        features.push(...buildFeatureMapping(item.children, currentPath, currentParentTutorial));
      }
    });
    
    return features;
  };

  const allFeatures = buildFeatureMapping(data);
  
  const featureGroups: Record<string, FeatureMapping[]> = {};
  allFeatures.forEach(feature => {
    const key = feature.featureName.toLowerCase();
    if (!featureGroups[key]) {
      featureGroups[key] = [];
    }
    featureGroups[key].push(feature);
  });

  const uniqueFeatureNames = Object.keys(featureGroups)
    .map(key => featureGroups[key][0].featureName)
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

  const selectedFeatureMappings = selectedFeature 
    ? featureGroups[selectedFeature.toLowerCase()] || []
    : [];

  const customFilter = (value: string, search: string) => {
    const normalizedValue = value.toLowerCase();
    const normalizedSearch = search.toLowerCase();
    
    if (normalizedValue.includes(normalizedSearch)) return 1;
    
    const searchWords = normalizedSearch.split(' ').filter(word => word.length > 0);
    const allWordsMatch = searchWords.every(word => normalizedValue.includes(word));
    
    return allWordsMatch ? 1 : 0;
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 bg-white p-6 rounded-lg">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Search className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">{t('featureFinder.title')}</h2>
        </div>
        <p className="text-muted-foreground mb-6">{t('featureFinder.description')}</p>
        
        <Popover open={open} onOpenChange={(isOpen) => {
          setOpen(isOpen);
          if (!isOpen) setHasClosedDropdown(true);
        }}>
          <PopoverTrigger asChild>
            <Button variant="outline" role="combobox" aria-expanded={open} className="w-full justify-between">
              {selectedFeature || t('featureFinder.selectPlaceholder')}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0">
            <Command filter={customFilter}>
              <CommandInput placeholder={t('featureFinder.searchPrompt')} />
              <CommandList>
                <CommandEmpty>{t('featureFinder.noResults')}</CommandEmpty>
                <CommandGroup>
                  {uniqueFeatureNames.map((featureName) => (
                    <CommandItem
                      key={featureName}
                      value={featureName}
                      onSelect={(currentValue) => {
                        setSelectedFeature(currentValue === selectedFeature.toLowerCase() ? "" : featureName);
                        setOpen(false);
                      }}
                    >
                      <Check className={cn("mr-2 h-4 w-4", selectedFeature.toLowerCase() === featureName.toLowerCase() ? "opacity-100" : "opacity-0")} />
                      {featureName}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      {!selectedFeature && hasClosedDropdown && (
        <Alert>
          <AlertDescription>{t('featureFinder.selectPlaceholder')}</AlertDescription>
        </Alert>
      )}

      {selectedFeature && selectedFeatureMappings.length > 0 && (
        <div className="space-y-4">
          <Card className="shadow-md">
            <CardHeader className="bg-primary text-white rounded-t-lg">
              <CardTitle className="text-xl">{selectedFeature}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {selectedFeatureMappings.map((featureMapping, idx) => (
                <div key={idx} className="pb-4 last:pb-0 border-b last:border-b-0">
                  <div className="text-sm text-muted-foreground mb-3">{t('featureFinder.availableIn')}:</div>
                  <div className="flex items-center gap-2 mb-3 text-foreground">
                    {featureMapping.appPath.map((app, i) => (
                      <span key={i} className="flex items-center">
                        <span className="font-medium">{app}</span>
                        {i < featureMapping.appPath.length - 1 && <span className="mx-2 text-muted-foreground">›</span>}
                      </span>
                    ))}
                  </div>

                  {featureMapping.appLinks.length > 0 && (
                    <div className="space-y-2">
                      <a href={featureMapping.appLinks[0].url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                        {t('featureFinder.goThere')}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      
                      {featureMapping.appLinks.length > 1 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {featureMapping.appLinks.slice(1).map((link, linkIdx) => (
                            <a key={linkIdx} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded hover:bg-secondary/80 transition-colors">
                              {link.label}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {(featureMapping.tutorialLink || featureMapping.parentTutorialLink) && (
                    <div className="mt-4 pt-4 border-t">
                      <h4 className="font-semibold mb-2 text-sm">{t('featureFinder.tutorial')}:</h4>
                      <div className="space-y-2">
                        {featureMapping.tutorialLink && (
                          <div>
                            <span className="text-xs text-muted-foreground">{t('featureFinder.tutorial')}:</span>
                            <a href={featureMapping.tutorialLink} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline block">
                              {featureMapping.tutorialLink}
                            </a>
                          </div>
                        )}
                        {featureMapping.parentTutorialLink && (
                          <div>
                            <span className="text-xs text-muted-foreground">{t('featureFinder.parentTutorial')}:</span>
                            <a href={featureMapping.parentTutorialLink} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline block">
                              {featureMapping.parentTutorialLink}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
