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
  const { t } = useTranslation('common');
  const [selectedPath, setSelectedPath] = useState<number[]>([]);

  const handleSelect = (level: number, index: number) => {
    const newPath = selectedPath.slice(0, level);
    newPath[level] = index;
    setSelectedPath(newPath);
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
    
    parent = items[selectedPath[0]];
    
    return parent;
  };

  const currentLevel = getCurrentLevel();
  const selectedItem = getSelectedItem();
  const parentApp = getParentApp();
  
  const specialApps = ['toddle', 'sodexo', 'wab mobile connect'];
  const isSpecialAppChild = parentApp && specialApps.some(name => 
    parentApp.name.toLowerCase().includes(name)
  );
  
  const singleChild = selectedItem?.children?.length === 1 ? selectedItem.children[0] : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="bg-white shadow-lg">
        <CardHeader className="text-center bg-primary text-white rounded-t-lg">
          <CardTitle className="text-2xl">{t('decisionTree.title')}</CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3 text-foreground">
              {selectedPath.length === 0 ? t('decisionTree.selectCategory') : t('decisionTree.selectOption')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentLevel.map((item, index) => {
                const isSelected = selectedPath[selectedPath.length - 1] === index;
                const hasChildren = item.children && item.children.length > 0;
                
                return (
                  <Button
                    key={item.name}
                    variant={isSelected ? "default" : "outline"}
                    className="justify-between h-auto py-3 px-4"
                    onClick={() => handleSelect(selectedPath.length, index)}
                  >
                    <span className="text-left flex-1">{item.name}</span>
                    <div className="flex items-center gap-2">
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

          {selectedItem && (
            <div className="border-t pt-6 mt-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">{t('decisionTree.selectedItem')}</h3>
              
              <div className="mb-4">
                <h4 className="font-medium text-sm text-muted-foreground mb-2">{t('decisionTree.pathTitle')}:</h4>
                <div className="flex items-center gap-2 flex-wrap text-foreground">
                  {(() => {
                    let items = data;
                    const path = [];
                    for (const index of selectedPath) {
                      path.push(items[index].name);
                      if (items[index].children) {
                        items = items[index].children!;
                      }
                    }
                    return path.map((name, i) => (
                      <span key={i} className="flex items-center">
                        <span className="font-medium">{name}</span>
                        {i < path.length - 1 && <span className="mx-2 text-muted-foreground">›</span>}
                      </span>
                    ));
                  })()}
                </div>
              </div>

              {selectedItem.children && selectedItem.children.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">{t('decisionTree.availableOptions')}:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.children.map((child) => (
                      <span key={child.name} className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-secondary-foreground rounded-md text-sm">
                        {child.name}
                        {child.links?.primary && (
                          <ExternalLink 
                            className="w-3 h-3 cursor-pointer" 
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(child.links!.primary, '_blank');
                            }}
                          />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedItem.links && (
                <div className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(selectedItem.links).map(([key, url]) => 
                      url && (
                        <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition-colors">
                          {key === 'primary' ? selectedItem.name : key.toUpperCase()}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              )}

              {(selectedItem.tutorialLink || (isSpecialAppChild && parentApp?.tutorialLink)) && (
                <div className="mt-4">
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">{t('decisionTree.tutorial')}:</h4>
                  <a href={selectedItem.tutorialLink || (isSpecialAppChild && parentApp?.tutorialLink ? parentApp.tutorialLink : '')} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                    {t('decisionTree.tutorial')}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              {singleChild && singleChild.links && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium text-sm mb-3">{singleChild.name}</h4>
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(singleChild.links).map(([key, url]) => 
                        url && (
                          <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition-colors">
                            {key === 'primary' ? singleChild.name : key.toUpperCase()}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )
                      )}
                    </div>

                    {selectedItem.tutorialLink && (
                      <div className="mt-2 pt-2 border-t">
                        <span className="text-xs text-muted-foreground block mb-1">{t('decisionTree.tutorial')}:</span>
                        <a href={selectedItem.tutorialLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                          {t('decisionTree.goThere')}
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {selectedPath.length > 0 && (
            <div className="flex justify-center pt-6 border-t">
              <Button variant="outline" onClick={() => setSelectedPath([])}>
                Start Over
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
