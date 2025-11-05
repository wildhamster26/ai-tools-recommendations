import { useState } from "react";
import { ExternalLink } from "lucide-react";

interface AppData {
  directLink?: string;
  directLinks?: Record<string, string>;
  logInTutorialLink?: string;
  features?: string[];
  [key: string]: any;
}

interface DecisionTreeProps {
  data: Record<string, AppData>;
}

export const DecisionTree = ({ data }: DecisionTreeProps) => {
  const [selectedApp, setSelectedApp] = useState<string>("");
  const [selectedNestedApp, setSelectedNestedApp] = useState<string>("");

  const apps = Object.keys(data);
  const selectedAppData = selectedApp ? data[selectedApp] : null;
  const nestedApps = selectedAppData ? Object.keys(selectedAppData).filter(k => 
    k !== 'directLink' && 
    k !== 'directLinks' && 
    k !== 'logInTutorialLink' && 
    k !== 'features' && 
    k !== 'children' &&
    typeof selectedAppData[k] !== 'string'
  ) : [];
  const hasDirectFeatures = selectedAppData?.features && selectedAppData.features.length > 0;
  const hasChildren = selectedAppData?.children && Array.isArray(selectedAppData.children) && selectedAppData.children.length > 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="space-y-8">
        {/* Root Node */}
        <div className="flex justify-center">
          <div className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg shadow-md">
            WAB Apps
          </div>
        </div>

        {/* App Level */}
        <div className="flex justify-center gap-4 flex-wrap">
          {apps.map((app) => {
            const isSelected = selectedApp === app;
            const appData = data[app];
            
            return (
              <div key={app} className="flex flex-col items-center space-y-4">
                {/* Connection line */}
                <div className="w-px h-8 bg-connection"></div>
                
                <div className="flex flex-col items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedApp(app);
                      setSelectedNestedApp("");
                    }}
                    className={`px-6 py-4 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg ${
                      isSelected
                        ? 'bg-primary text-white border-0'
                        : 'bg-white hover:bg-gray-50 border-2 border-gray-200'
                    }`}
                  >
                    {app}
                  </button>
                  
                  {/* Links for the app */}
                  {(appData.logInTutorialLink || appData.directLink || appData.directLinks) && (
                    <div className="flex flex-col gap-2 text-xs">
                      {appData.logInTutorialLink && (
                        <a 
                          href={appData.logInTutorialLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80 underline flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          How to access this app
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {appData.directLink && (
                        <a 
                          href={appData.directLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80 underline flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Go to app
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {appData.directLinks && Object.entries(appData.directLinks).map(([label, url]) => (
                        <a 
                          key={label}
                          href={url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80 underline flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Go to app ({label})
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Nested Apps, Children, or Direct Features */}
                {isSelected && (
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-px h-6 bg-connection"></div>
                    
                    {/* Show nested apps if they exist */}
                    {nestedApps.length > 0 && (
                      <div className="grid gap-2 max-w-xs">
                        {nestedApps.map((nestedApp) => {
                          const isNestedSelected = selectedNestedApp === nestedApp;
                          const nestedData = selectedAppData![nestedApp];
                          let nestedFeatures: string[] = [];
                          let nestedChildren: any[] = [];
                          
                          // Handle both string arrays and object arrays
                          if (Array.isArray(nestedData)) {
                            nestedFeatures = nestedData
                              .filter(item => typeof item === 'string')
                              .concat(nestedData.filter(item => typeof item === 'object' && item.name).map(item => item.name));
                          } else if (typeof nestedData === 'object' && nestedData.children && Array.isArray(nestedData.children)) {
                            // Handle nested objects with children (like "WAB Learns" or "Parent Portal")
                            nestedChildren = nestedData.children;
                          }
                          
                          return (
                            <div key={nestedApp} className="flex flex-col items-center">
                              <button
                                onClick={() => setSelectedNestedApp(nestedApp)}
                                className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm ${
                                  isNestedSelected
                                    ? 'bg-secondary text-white'
                                    : 'bg-white hover:bg-gray-50 border-2 border-gray-200'
                                }`}
                              >
                                {nestedApp}
                              </button>
                              
                              {isNestedSelected && (
                                <>
                                  {/* Features displayed directly below nested app */}
                                  {nestedFeatures.length > 0 && (
                                    <div className="mt-3 p-4 bg-gray-50 rounded-xl border-2 border-gray-200 max-w-64 shadow-sm">
                                      <div className="text-xs font-bold text-headline text-center mb-2">Features:</div>
                                      <div className="grid gap-2">
                                        {nestedFeatures.map((feature, index) => (
                                          <div
                                            key={index}
                                            className="text-xs text-center py-2 px-3 bg-white rounded-lg border border-gray-200 shadow-sm"
                                          >
                                            {feature}
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                  
                                  {/* Children displayed as features */}
                                  {nestedChildren.length > 0 && (
                                    <div className="mt-3 p-4 bg-gray-50 rounded-xl border-2 border-gray-200 max-w-64 shadow-sm">
                                      <div className="text-xs font-bold text-headline text-center mb-2">Features:</div>
                                      <div className="grid gap-2">
                                        {nestedChildren.map((child, index) => (
                                          <div key={index} className="flex flex-col items-center">
                                            <div className="text-xs text-center py-2 px-3 bg-white rounded-lg border border-gray-200 shadow-sm w-full">
                                              {child.name}
                                            </div>
                                            {(child.directLink || child.directLinks) && (
                                              <div className="flex flex-col gap-1 text-xs mt-2">
                                                {child.directLink && (
                                                  <a 
                                                    href={child.directLink} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:text-primary/80 underline flex items-center gap-1"
                                                  >
                                                    Go to app
                                                    <ExternalLink className="w-3 h-3" />
                                                  </a>
                                                )}
                                                {child.directLinks && Object.entries(child.directLinks).map(([label, url]) => (
                                                  <a 
                                                    key={label}
                                                    href={url as string} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:text-primary/80 underline flex items-center gap-1"
                                                  >
                                                    Go to app ({label})
                                                    <ExternalLink className="w-3 h-3" />
                                                  </a>
                                                ))}
                                              </div>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    
                    {/* Show children if they exist and no nested apps */}
                    {nestedApps.length === 0 && hasChildren && (
                      <div className="grid gap-2 max-w-xs">
                        {selectedAppData!.children.map((child: any, index: number) => (
                          <div key={index} className="flex flex-col items-center">
                            <div className="px-4 py-3 rounded-xl font-semibold text-sm bg-white border-2 border-gray-200 shadow-sm">
                              {child.name}
                            </div>
                            {child.directLink && (
                              <a 
                                href={child.directLink} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-xs text-primary hover:text-primary/80 underline flex items-center gap-1 mt-2"
                              >
                                Go to app
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Show direct features if no nested apps and no children */}
                    {nestedApps.length === 0 && !hasChildren && hasDirectFeatures && (
                      <div className="p-4 bg-gray-50 rounded-xl border-2 border-gray-200 max-w-64 shadow-sm">
                        <div className="text-xs font-bold text-headline text-center mb-2">Features:</div>
                        <div className="grid gap-2">
                          {selectedAppData!.features!.map((feature, index) => (
                            <div
                              key={index}
                              className="text-xs text-center py-2 px-3 bg-white rounded-lg border border-gray-200 shadow-sm"
                            >
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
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