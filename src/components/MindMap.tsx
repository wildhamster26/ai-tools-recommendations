import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MindMapProps {
  data: Record<string, Record<string, string[]>>;
}

export const MindMap = ({ data }: MindMapProps) => {
  const centerX = 400;
  const centerY = 300;
  const mainRadius = 150;
  const subRadius = 100;

  return (
    <Card className="p-6 bg-card shadow-elevated">
      <div className="relative overflow-x-auto">
        <svg 
          width="800" 
          height="600" 
          viewBox="0 0 800 600"
          className="w-full min-w-[800px]"
        >
          {/* Background */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--muted))" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Center Node */}
          <circle
            cx={centerX}
            cy={centerY}
            r="60"
            fill="hsl(var(--node-bg))"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            className="drop-shadow-lg"
          />
          <text
            x={centerX}
            y={centerY - 10}
            textAnchor="middle"
            className="fill-foreground font-bold text-sm"
          >
            WAB Data
          </text>
          <text
            x={centerX}
            y={centerY + 10}
            textAnchor="middle"
            className="fill-foreground font-bold text-sm"
          >
            Structure
          </text>

          {/* Main Categories */}
          {Object.entries(data).map(([ categoryName, platforms], categoryIndex) => {
            const angle = (categoryIndex * 2 * Math.PI) / Object.keys(data).length - Math.PI / 2;
            const mainX = centerX + Math.cos(angle) * mainRadius;
            const mainY = centerY + Math.sin(angle) * mainRadius;
            const isLearning = categoryName === "LearningInformation";

            return (
              <g key={categoryName}>
                {/* Connection line to center */}
                <line
                  x1={centerX}
                  y1={centerY}
                  x2={mainX}
                  y2={mainY}
                  stroke="hsl(var(--connection))"
                  strokeWidth="2"
                />

                {/* Main category node */}
                <circle
                  cx={mainX}
                  cy={mainY}
                  r="50"
                  fill="hsl(var(--node-bg))"
                  stroke={isLearning ? "hsl(var(--learning))" : "hsl(var(--operational))"}
                  strokeWidth="3"
                  className="drop-shadow-lg"
                />
                <text
                  x={mainX}
                  y={mainY - 5}
                  textAnchor="middle"
                  className="fill-foreground font-semibold text-xs"
                >
                  {categoryName === "LearningInformation" ? "Learning" : "Operational"}
                </text>
                <text
                  x={mainX}
                  y={mainY + 8}
                  textAnchor="middle"
                  className="fill-foreground font-semibold text-xs"
                >
                  Information
                </text>

                {/* Platform nodes */}
                {Object.entries(platforms).map(([platformName, features], platformIndex) => {
                  const platformAngle = angle + (platformIndex - (Object.keys(platforms).length - 1) / 2) * 0.8;
                  const platformX = mainX + Math.cos(platformAngle) * subRadius;
                  const platformY = mainY + Math.sin(platformAngle) * subRadius;

                  return (
                    <g key={platformName}>
                      {/* Connection line to main category */}
                      <line
                        x1={mainX}
                        y1={mainY}
                        x2={platformX}
                        y2={platformY}
                        stroke="hsl(var(--connection))"
                        strokeWidth="1.5"
                        opacity="0.7"
                      />

                      {/* Platform node */}
                      <rect
                        x={platformX - 40}
                        y={platformY - 20}
                        width="80"
                        height="40"
                        rx="8"
                        fill="hsl(var(--node-bg))"
                        stroke={isLearning ? "hsl(var(--learning))" : "hsl(var(--operational))"}
                        strokeWidth="2"
                        className="drop-shadow-md"
                      />
                      <text
                        x={platformX}
                        y={platformY}
                        textAnchor="middle"
                        className="fill-foreground font-medium text-xs"
                      >
                        {platformName.length > 12 ? platformName.substring(0, 12) + "..." : platformName}
                      </text>

                      {/* Feature indicators */}
                      <text
                        x={platformX}
                        y={platformY + 35}
                        textAnchor="middle"
                        className="fill-muted-foreground text-xs"
                      >
                        {features.length} features
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-6 pt-6 border-t">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-learning border-2 border-learning"></div>
          <span className="text-sm font-medium">Learning Information</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-operational border-2 border-operational"></div>
          <span className="text-sm font-medium">Operational Information</span>
        </div>
      </div>

      {/* Details Panel */}
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {Object.entries(data).map(([categoryName, platforms]) => (
          <Card key={categoryName} className="p-4 bg-muted/30">
            <h3 className="font-semibold mb-3 text-center">
              {categoryName === "LearningInformation" ? "Learning Information" : "Operational Information"}
            </h3>
            <div className="space-y-3">
              {Object.entries(platforms).map(([platformName, features]) => (
                <div key={platformName} className="space-y-2">
                  <h4 className="font-medium text-sm">{platformName}</h4>
                  <div className="flex flex-wrap gap-1">
                    {features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
};