import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Expand, Minimize } from "lucide-react";

interface MindMapProps {
  data: Record<string, Record<string, string[]>>;
}

export const MindMap = ({ data }: MindMapProps) => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [expandedPlatforms, setExpandedPlatforms] = useState<Set<string>>(new Set());

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
      // Also collapse all platforms in this category
      const newExpandedPlatforms = new Set(expandedPlatforms);
      Object.keys(data[category]).forEach(platform => {
        newExpandedPlatforms.delete(`${category}-${platform}`);
      });
      setExpandedPlatforms(newExpandedPlatforms);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const togglePlatform = (category: string, platform: string) => {
    const key = `${category}-${platform}`;
    const newExpanded = new Set(expandedPlatforms);
    if (newExpanded.has(key)) {
      newExpanded.delete(key);
    } else {
      newExpanded.add(key);
    }
    setExpandedPlatforms(newExpanded);
  };

  const expandAll = () => {
    const allCategories = new Set(Object.keys(data));
    const allPlatforms = new Set<string>();
    
    Object.entries(data).forEach(([category, platforms]) => {
      Object.keys(platforms).forEach(platform => {
        allPlatforms.add(`${category}-${platform}`);
      });
    });
    
    setExpandedCategories(allCategories);
    setExpandedPlatforms(allPlatforms);
  };

  const collapseAll = () => {
    setExpandedCategories(new Set());
    setExpandedPlatforms(new Set());
  };

  // Calculate layout dimensions
  const rootX = 100;
  const rootY = 300;
  const categorySpacing = 300;
  const platformSpacing = 200;
  const featureSpacing = 150;

  // Calculate total width needed
  let maxWidth = rootX + 200;
  Object.entries(data).forEach(([category, platforms]) => {
    const categoryX = rootX + categorySpacing;
    if (expandedCategories.has(category)) {
      const platformX = categoryX + platformSpacing;
      maxWidth = Math.max(maxWidth, platformX + 200);
      
      Object.entries(platforms).forEach(([platform]) => {
        const key = `${category}-${platform}`;
        if (expandedPlatforms.has(key)) {
          const featureX = platformX + featureSpacing;
          maxWidth = Math.max(maxWidth, featureX + 200);
        }
      });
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
            WAB Data
          </text>

          {/* Categories */}
          {Object.entries(data).map(([categoryName, platforms], categoryIndex) => {
            const isLearning = categoryName === "LearningInformation";
            const categoryX = rootX + categorySpacing;
            const categoryY = rootY + (categoryIndex - 0.5) * 150;
            const isExpanded = expandedCategories.has(categoryName);

            return (
              <g key={categoryName}>
                {/* Connection line to root */}
                <line
                  x1={rootX + 50}
                  y1={rootY}
                  x2={categoryX - 70}
                  y2={categoryY}
                  stroke="hsl(var(--connection))"
                  strokeWidth="2"
                />

                {/* Category Node */}
                <rect
                  x={categoryX - 70}
                  y={categoryY - 30}
                  width="140"
                  height="60"
                  rx="10"
                  fill="hsl(var(--card))"
                  stroke={isLearning ? "hsl(var(--learning))" : "hsl(var(--operational))"}
                  strokeWidth="3"
                  className="cursor-pointer hover:opacity-80"
                  onClick={() => toggleCategory(categoryName)}
                />
                
                {/* Expand/Collapse Icon */}
                <g 
                  className="cursor-pointer"
                  onClick={() => toggleCategory(categoryName)}
                >
                  {isExpanded ? (
                    <ChevronDown 
                      x={categoryX + 50} 
                      y={categoryY - 20} 
                      width="16" 
                      height="16" 
                      className="fill-muted-foreground" 
                    />
                  ) : (
                    <ChevronRight 
                      x={categoryX + 50} 
                      y={categoryY - 20} 
                      width="16" 
                      height="16" 
                      className="fill-muted-foreground" 
                    />
                  )}
                </g>

                <text
                  x={categoryX}
                  y={categoryY - 5}
                  textAnchor="middle"
                  className="fill-foreground font-semibold text-sm cursor-pointer"
                  onClick={() => toggleCategory(categoryName)}
                >
                  {isLearning ? "Learning" : "Operational"}
                </text>
                <text
                  x={categoryX}
                  y={categoryY + 10}
                  textAnchor="middle"
                  className="fill-foreground font-semibold text-sm cursor-pointer"
                  onClick={() => toggleCategory(categoryName)}
                >
                  Information
                </text>

                {/* Platforms (horizontal from category) */}
                {isExpanded && Object.entries(platforms).map(([platformName, features], platformIndex) => {
                    const platformX = categoryX + platformSpacing;
                    const platformY = categoryY + (platformIndex - (Object.keys(platforms).length - 1) / 2) * 100;
                    const platformKey = `${categoryName}-${platformName}`;
                    const isPlatformExpanded = expandedPlatforms.has(platformKey);

                    return (
                      <g key={platformName}>
                        {/* Connection line to category */}
                        <line
                          x1={categoryX + 70}
                          y1={categoryY}
                          x2={platformX - 60}
                          y2={platformY}
                          stroke="hsl(var(--connection))"
                          strokeWidth="1.5"
                          opacity="0.7"
                        />

                        {/* Platform Node */}
                        <rect
                          x={platformX - 60}
                          y={platformY - 25}
                          width="120"
                          height="50"
                          rx="8"
                          fill="hsl(var(--card))"
                          stroke={isLearning ? "hsl(var(--learning))" : "hsl(var(--operational))"}
                          strokeWidth="2"
                          className="cursor-pointer hover:opacity-80"
                          onClick={() => togglePlatform(categoryName, platformName)}
                        />

                        {/* Platform Expand/Collapse Icon */}
                        <g 
                          className="cursor-pointer"
                          onClick={() => togglePlatform(categoryName, platformName)}
                        >
                          {isPlatformExpanded ? (
                            <ChevronDown 
                              x={platformX + 40} 
                              y={platformY - 15} 
                              width="12" 
                              height="12" 
                              className="fill-muted-foreground" 
                            />
                          ) : (
                            <ChevronRight 
                              x={platformX + 40} 
                              y={platformY - 15} 
                              width="12" 
                              height="12" 
                              className="fill-muted-foreground" 
                            />
                          )}
                        </g>

                        <text
                          x={platformX}
                          y={platformY}
                          textAnchor="middle"
                          className="fill-foreground font-medium text-xs cursor-pointer"
                          onClick={() => togglePlatform(categoryName, platformName)}
                        >
                          {platformName.length > 15 ? platformName.substring(0, 15) + "..." : platformName}
                        </text>

                        {/* Features (horizontal from platform) */}
                        {isPlatformExpanded && features.map((feature, featureIndex) => {
                          const featureX = platformX + featureSpacing;
                          const featureY = platformY + (featureIndex - (features.length - 1) / 2) * 30;

                          return (
                            <g key={featureIndex}>
                              {/* Connection line to platform */}
                              <line
                                x1={platformX + 60}
                                y1={platformY}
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