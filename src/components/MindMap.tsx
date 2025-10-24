import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Expand, Minimize, ExternalLink } from "lucide-react";

interface AppData {
  link?: string;
  features?: string[];
  [key: string]: any; // for nested apps
}

interface MindMapProps {
  data: Record<string, AppData>;
}

export const MindMap = ({ data }: MindMapProps) => {
  const [expandedApps, setExpandedApps] = useState<Set<string>>(new Set());
  const [expandedNestedApps, setExpandedNestedApps] = useState<Set<string>>(new Set());

  const toggleApp = (app: string) => {
    const newExpanded = new Set(expandedApps);
    if (newExpanded.has(app)) {
      newExpanded.delete(app);
      // Also collapse all nested apps
      const newExpandedNested = new Set(expandedNestedApps);
      Object.keys(data[app]).forEach(key => {
        if (key !== 'link' && key !== 'features') {
          newExpandedNested.delete(`${app}-${key}`);
        }
      });
      setExpandedNestedApps(newExpandedNested);
    } else {
      newExpanded.add(app);
    }
    setExpandedApps(newExpanded);
  };

  const toggleNestedApp = (app: string, nestedApp: string) => {
    const key = `${app}-${nestedApp}`;
    const newExpanded = new Set(expandedNestedApps);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedNestedApps(newExpanded);
  };

  const expandAll = () => {
    const allApps = new Set(Object.keys(data));
    const allNestedApps = new Set<string>();
    
    Object.entries(data).forEach(([app, appData]) => {
      Object.keys(appData).forEach(key => {
        if (key !== 'link' && key !== 'features') {
          allNestedApps.add(`${app}-${key}`);
        }
      });
    });
    
    setExpandedApps(allApps);
    setExpandedNestedApps(allNestedApps);
  };

  const collapseAll = () => {
    setExpandedApps(new Set());
    setExpandedNestedApps(new Set());
  };

  // Calculate layout dimensions
  const rootX = 100;
  const rootY = 300;
  const appSpacing = 250;
  const nestedAppSpacing = 200;
  const featureSpacing = 150;

  // Calculate total width needed
  let maxWidth = rootX + 200;
  Object.entries(data).forEach(([app, appData]) => {
    const appX = rootX + appSpacing;
    if (expandedApps.has(app)) {
      const hasDirectFeatures = appData.features && appData.features.length > 0;
      const nestedApps = Object.keys(appData).filter(k => k !== 'link' && k !== 'features');
      
      if (hasDirectFeatures) {
        const featureX = appX + featureSpacing;
        maxWidth = Math.max(maxWidth, featureX + 200);
      }
      
      if (nestedApps.length > 0) {
        const nestedAppX = appX + nestedAppSpacing;
        maxWidth = Math.max(maxWidth, nestedAppX + 200);
        
        nestedApps.forEach(nestedApp => {
          const key = `${app}-${nestedApp}`;
          if (expandedNestedApps.has(key)) {
            const nestedFeatureX = nestedAppX + featureSpacing;
            maxWidth = Math.max(maxWidth, nestedFeatureX + 200);
          }
        });
      }
    }
  });

  return (
    <div className="w-full bg-card rounded-lg border shadow-node">
      {/* Control Buttons */}
      <div className="flex gap-2 p-4 border-b">
        <Button
          onClick={expandAll}
          size="sm"
          variant="outline"
          className="flex items-center gap-2"
        >
          <Expand className="w-4 h-4" />
          Expand All
        </Button>
        <Button
          onClick={collapseAll}
          size="sm"
          variant="outline"
          className="flex items-center gap-2"
        >
          <Minimize className="w-4 h-4" />
          Collapse All
        </Button>
      </div>

      {/* Mind Map SVG */}
      <div className="overflow-x-auto p-6">
        <svg 
          width={Math.max(1200, maxWidth)} 
          height="600" 
          viewBox={`0 0 ${Math.max(1200, maxWidth)} 600`}
          className="w-full"
          style={{ minWidth: `${Math.max(1200, maxWidth)}px` }}
        >
          {/* Grid Background */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--muted))" strokeWidth="0.5" opacity="0.2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Root Node */}
          <rect
            x={rootX - 50}
            y={rootY - 25}
            width="100"
            height="50"
            rx="10"
            fill="hsl(var(--card))"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
          />
          <text
            x={rootX}
            y={rootY}
            textAnchor="middle"
            className="fill-foreground font-bold text-sm"
          >
            WAB Apps
          </text>

          {/* Apps */}
          {Object.entries(data).map(([appName, appData], appIndex) => {
            const appX = rootX + appSpacing;
            const appY = rootY + (appIndex - (Object.keys(data).length - 1) / 2) * 120;
            const isExpanded = expandedApps.has(appName);
            const hasDirectFeatures = appData.features && appData.features.length > 0;
            const nestedApps = Object.keys(appData).filter(k => k !== 'link' && k !== 'features');

            return (
              <g key={appName}>
                {/* Connection line to root */}
                <line
                  x1={rootX + 50}
                  y1={rootY}
                  x2={appX - 80}
                  y2={appY}
                  stroke="hsl(var(--connection))"
                  strokeWidth="2"
                />

                {/* App Node */}
                <rect
                  x={appX - 80}
                  y={appY - 30}
                  width="160"
                  height="60"
                  rx="10"
                  fill="hsl(var(--card))"
                  stroke="hsl(var(--primary))"
                  strokeWidth="3"
                  className="cursor-pointer hover:opacity-80"
                  onClick={() => appData.link ? window.open(appData.link, '_blank') : toggleApp(appName)}
                />
                
                {/* Expand/Collapse Icon (only if not just a link) */}
                {(hasDirectFeatures || nestedApps.length > 0) && (
                  <g 
                    className="cursor-pointer"
                    onClick={() => toggleApp(appName)}
                  >
                    {isExpanded ? (
                      <ChevronDown 
                        x={appX + 60} 
                        y={appY - 20} 
                        width="16" 
                        height="16" 
                        className="fill-muted-foreground" 
                      />
                    ) : (
                      <ChevronRight 
                        x={appX + 60} 
                        y={appY - 20} 
                        width="16" 
                        height="16" 
                        className="fill-muted-foreground" 
                      />
                    )}
                  </g>
                )}

                {/* External Link Icon */}
                {appData.link && (
                  <ExternalLink 
                    x={appX + 60} 
                    y={appY + 5} 
                    width="12" 
                    height="12" 
                    className="fill-primary cursor-pointer" 
                    onClick={() => window.open(appData.link, '_blank')}
                  />
                )}

                <text
                  x={appX}
                  y={appY + 5}
                  textAnchor="middle"
                  className="fill-foreground font-semibold text-sm cursor-pointer"
                  onClick={() => appData.link ? window.open(appData.link, '_blank') : toggleApp(appName)}
                >
                  {appName.length > 18 ? appName.substring(0, 18) + "..." : appName}
                </text>

                {/* Direct Features (horizontal from app) */}
                {isExpanded && hasDirectFeatures && appData.features!.map((feature, featureIndex) => {
                  const featureX = appX + featureSpacing;
                  const featureY = appY + (featureIndex - (appData.features!.length - 1) / 2) * 30;

                  return (
                    <g key={`feature-${featureIndex}`}>
                      {/* Connection line to app */}
                      <line
                        x1={appX + 80}
                        y1={appY}
                        x2={featureX - 40}
                        y2={featureY}
                        stroke="hsl(var(--connection))"
                        strokeWidth="1"
                        opacity="0.5"
                      />

                      {/* Feature Node */}
                      <rect
                        x={featureX - 40}
                        y={featureY - 12}
                        width="80"
                        height="24"
                        rx="6"
                        fill="hsl(var(--muted))"
                        stroke="hsl(var(--border))"
                        strokeWidth="1"
                      />
                      <text
                        x={featureX}
                        y={featureY + 2}
                        textAnchor="middle"
                        className="fill-muted-foreground text-xs"
                      >
                        {feature.length > 12 ? feature.substring(0, 12) + "..." : feature}
                      </text>
                    </g>
                  );
                })}

                {/* Nested Apps (horizontal from app) */}
                {isExpanded && nestedApps.map((nestedAppName, nestedIndex) => {
                  const nestedAppX = appX + nestedAppSpacing;
                  const nestedAppY = appY + (nestedIndex - (nestedApps.length - 1) / 2) * 100;
                  const nestedAppKey = `${appName}-${nestedAppName}`;
                  const isNestedExpanded = expandedNestedApps.has(nestedAppKey);
                  const nestedFeatures = appData[nestedAppName] as string[];

                  return (
                    <g key={nestedAppName}>
                      {/* Connection line to app */}
                      <line
                        x1={appX + 80}
                        y1={appY}
                        x2={nestedAppX - 60}
                        y2={nestedAppY}
                        stroke="hsl(var(--connection))"
                        strokeWidth="1.5"
                        opacity="0.7"
                      />

                      {/* Nested App Node */}
                      <rect
                        x={nestedAppX - 60}
                        y={nestedAppY - 25}
                        width="120"
                        height="50"
                        rx="8"
                        fill="hsl(var(--card))"
                        stroke="hsl(var(--accent))"
                        strokeWidth="2"
                        className="cursor-pointer hover:opacity-80"
                        onClick={() => toggleNestedApp(appName, nestedAppName)}
                      />

                      {/* Nested App Expand/Collapse Icon */}
                      <g 
                        className="cursor-pointer"
                        onClick={() => toggleNestedApp(appName, nestedAppName)}
                      >
                        {isNestedExpanded ? (
                          <ChevronDown 
                            x={nestedAppX + 40} 
                            y={nestedAppY - 15} 
                            width="12" 
                            height="12" 
                            className="fill-muted-foreground" 
                          />
                        ) : (
                          <ChevronRight 
                            x={nestedAppX + 40} 
                            y={nestedAppY - 15} 
                            width="12" 
                            height="12" 
                            className="fill-muted-foreground" 
                          />
                        )}
                      </g>

                      <text
                        x={nestedAppX}
                        y={nestedAppY}
                        textAnchor="middle"
                        className="fill-foreground font-medium text-xs cursor-pointer"
                        onClick={() => toggleNestedApp(appName, nestedAppName)}
                      >
                        {nestedAppName.length > 15 ? nestedAppName.substring(0, 15) + "..." : nestedAppName}
                      </text>

                      {/* Nested App Features (horizontal from nested app) */}
                      {isNestedExpanded && nestedFeatures.map((feature, featureIndex) => {
                        const featureX = nestedAppX + featureSpacing;
                        const featureY = nestedAppY + (featureIndex - (nestedFeatures.length - 1) / 2) * 30;

                        return (
                          <g key={`nested-feature-${featureIndex}`}>
                            {/* Connection line to nested app */}
                            <line
                              x1={nestedAppX + 60}
                              y1={nestedAppY}
                              x2={featureX - 40}
                              y2={featureY}
                              stroke="hsl(var(--connection))"
                              strokeWidth="1"
                              opacity="0.5"
                            />

                            {/* Feature Node */}
                            <rect
                              x={featureX - 40}
                              y={featureY - 12}
                              width="80"
                              height="24"
                              rx="6"
                              fill="hsl(var(--muted))"
                              stroke="hsl(var(--border))"
                              strokeWidth="1"
                            />
                            <text
                              x={featureX}
                              y={featureY + 2}
                              textAnchor="middle"
                              className="fill-muted-foreground text-xs"
                            >
                              {feature.length > 12 ? feature.substring(0, 12) + "..." : feature}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};