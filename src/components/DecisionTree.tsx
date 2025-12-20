import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, ExternalLink } from "lucide-react";
import { AppItem } from "@/data/appsData";
import { useTranslation } from "react-i18next";

interface DecisionTreeProps {
  data: AppItem[];
}

export const DecisionTree = ({ data }: DecisionTreeProps) => {
  const { t } = useTranslation();
  const [selectedPath, setSelectedPath] = useState<number[]>([]);

  // Helper function to translate app/item names
  const translateName = (name: string): string => {
    if (name.startsWith("apps.")) {
      return t(name);
    }
    return name;
  };

  const handleSelect = (level: number, index: number) => {
    const newPath = selectedPath.slice(0, level);
    newPath[level] = index;
    setSelectedPath(newPath);
  };

  // Calculate the depth of the current level being displayed
  // This is the number of items in the path that have children
  const getCurrentLevelDepth = (): number => {
    let depth = 0;
    let current = data;
    for (const index of selectedPath) {
      if (current[index]?.children) {
        current = current[index].children!;
        depth++;
      } else {
        break;
      }
    }
    return depth;
  };

  const getCurrentLevel = (): AppItem[] => {
    let current = data;
    for (const index of selectedPath) {
      if (current[index]?.children) {
        current = current[index].children!;
      } else {
        break;
      }
    }
    return current;
  };

  const getSelectedItem = (): AppItem | null => {
    if (selectedPath.length === 0) return null;
    
    let current: AppItem | null = null;
    let items = data;
    
    for (const index of selectedPath) {
      current = items[index];
      if (current?.children) {
        items = current.children;
      }
    }
    
    return current;
  };

  const getParentApp = (): AppItem | null => {
    if (selectedPath.length <= 1) return null;
    
    let items = data;
    let parent: AppItem | null = null;
    
    // Navigate to the first level (the main app)
    parent = items[selectedPath[0]];
    
    return parent;
  };

  const currentLevel = getCurrentLevel();
  const selectedItem = getSelectedItem();
  const parentApp = getParentApp();
  
  // Check if we're viewing children of special apps that should always show parent links
  const specialApps = ['apps.toddleESMS', 'apps.sodexo', 'apps.wabMobileConnect'];
  const isSpecialAppChild = parentApp && specialApps.some(name => 
    parentApp.name === name
  );
  
  // Check if selected item has exactly one child
  const singleChild = selectedItem?.children?.length === 1 ? selectedItem.children[0] : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="bg-white shadow-lg">
        <CardHeader className="text-center bg-primary text-white rounded-t-lg">
          <CardTitle className="text-2xl">
            {t("common.wabApps")}{" "}
            <a 
              href="https://parents.wab-edu.cn/welcome-to-wab-25-26/wab-online-systems"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white underline text-base font-normal"
            >
              {t("common.seeAppsOverview")}
            </a>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Current Level Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-foreground">
              {selectedPath.length === 0 ? t("common.selectCategoryOrApp") : t("common.selectOption")}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentLevel.map((item, index) => {
                const currentDepth = getCurrentLevelDepth();
                const isSelected = selectedPath[currentDepth] === index;
                const hasChildren = item.children && item.children.length > 0;
                
                return (
                  <Button
                    key={item.name}
                    variant={isSelected ? "default" : "outline"}
                    className="justify-between h-auto py-3 px-4 whitespace-normal text-left"
                    onClick={() => handleSelect(getCurrentLevelDepth(), index)}
                  >
                    <span className="text-left flex-1 min-w-0 break-words">{translateName(item.name)}</span>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      {item.links?.primary && (
                        <ExternalLink 
                          className="w-4 h-4" 
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(item.links!.primary, '_blank');
                          }}
                        />
                      )}
                      {hasChildren && <ChevronRight className="w-4 h-4" />}
                    </div>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Selected Path Breadcrumb */}
          {selectedPath.length > 0 && (
            <div className="border-t pt-4">
              <p className="text-sm text-muted-foreground mb-2">{t("common.currentPath")}</p>
              <div className="flex flex-wrap gap-2 items-center">
                {selectedPath.map((itemIndex, level) => {
                  let items = data;
                  for (let i = 0; i < level; i++) {
                    const currentItem = items[selectedPath[i]];
                    if (!currentItem?.children) return null;
                    items = currentItem.children;
                  }
                  const item = items[itemIndex];
                  if (!item) return null;
                  
                  return (
                    <div key={level} className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedPath(selectedPath.slice(0, level + 1))}
                        className="text-primary hover:text-primary/80 whitespace-normal h-auto py-1 px-2 text-left"
                      >
                        {translateName(item.name)}
                      </Button>
                      {level < selectedPath.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selected Item Details */}
          {selectedItem && (
            <div className="border-t pt-4 space-y-3">
              <h3 className="text-lg font-semibold text-foreground">{t("common.details")}</h3>
              
              {/* Show parent app links if viewing children of special apps */}
              {isSpecialAppChild && parentApp && (
                <div className="space-y-2">
                  {parentApp.tutorialLink && (
                    <div>
                      <a 
                        href={parentApp.tutorialLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        {t("common.howToAccessApp")} <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                  
                  {parentApp.links && Object.keys(parentApp.links).length > 0 && (
                    <div>
                      <div className="space-y-1">
                        {Object.entries(parentApp.links).map(([key, url]) => (
                          <a 
                            key={key}
                            href={url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary hover:underline flex items-center gap-1"
                          >
                            {key === 'primary' ? t("common.goThere") : `${t("common.goThere")} (${key.toUpperCase()})`} <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Show current item's own links if not a special app child */}
              {!isSpecialAppChild && (
                <>
                  {selectedItem.tutorialLink && (
                    <div>
                      <a 
                        href={selectedItem.tutorialLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        {t("common.howToAccessApp")} <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                  
                  {/* Show single child's links if it has only one child */}
                  {singleChild?.links && Object.keys(singleChild.links).length > 0 && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{translateName(singleChild.name)}:</p>
                      <div className="space-y-1">
                        {Object.entries(singleChild.links).map(([key, url]) => (
                          <a 
                            key={key}
                            href={url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary hover:underline flex items-center gap-1"
                          >
                            {key === 'primary' ? t("common.goThere") : `${t("common.goThere")} (${key.toUpperCase()})`} <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Show own links if no single child or single child has no links */}
                  {!singleChild && selectedItem.links && Object.keys(selectedItem.links).length > 0 && (
                    <div>
                      <div className="space-y-1">
                        {Object.entries(selectedItem.links).map(([key, url]) => (
                          <a 
                            key={key}
                            href={url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary hover:underline flex items-center gap-1"
                          >
                            {key === 'primary' ? t("common.goThere") : `${t("common.goThere")} (${key.toUpperCase()})`} <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Reset Button */}
          {selectedPath.length > 0 && (
            <div className="border-t pt-4">
              <Button
                variant="outline"
                onClick={() => setSelectedPath([])}
                className="w-full"
              >
                {t("common.startOver")}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
