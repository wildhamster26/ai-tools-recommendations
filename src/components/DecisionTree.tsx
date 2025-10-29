import { useState } from "react";
import { ExternalLink } from "lucide-react";

interface AppData {
  link?: string;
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
  const nestedApps = selectedAppData ? Object.keys(selectedAppData).filter(k => k !== 'link' && k !== 'features') : [];
  const hasDirectFeatures = selectedAppData?.features && selectedAppData.features.length > 0;
  const features = selectedNestedApp && selectedAppData ? (selectedAppData[selectedNestedApp] as string[]) : (hasDirectFeatures ? selectedAppData?.features : []);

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
                
                <button
                  onClick={() => {
                    setSelectedApp(app);
                    setSelectedNestedApp("");
                  }}
                  className={`px-6 py-4 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-md hover:shadow-lg ${
                    isSelected
                      ? 'bg-primary text-white border-0'
                      : 'bg-white hover:bg-gray-50 border-2 border-gray-200'
                  }`}
                >
                  {app}
                  {appData.link && (
                    <ExternalLink 
                      className="w-4 h-4 cursor-pointer" 
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(appData.link, '_blank');
                      }}
                    />
                  )}
                </button>

                {/* Nested Apps or Direct Features */}
                {isSelected && (
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-px h-6 bg-connection"></div>
                    
                    {nestedApps.length > 0 ? (
                      <div className="grid gap-2 max-w-xs">
                        {nestedApps.map((nestedApp) => {
                          const isNestedSelected = selectedNestedApp === nestedApp;
                          const nestedFeatures = selectedAppData![nestedApp] as string[];
                          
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
                              
                              {/* Features displayed directly below nested app */}
                              {isNestedSelected && (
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
                            </div>
                          );
                        })}
                      </div>
                    ) : hasDirectFeatures && (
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