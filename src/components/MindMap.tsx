interface MindMapProps {
  data: Record<string, Record<string, string[]>>;
}

export const MindMap = ({ data }: MindMapProps) => {
  const centerX = 600;
  const centerY = 300;
  const categorySpacing = 350;

  return (
    <div className="w-full overflow-x-auto bg-card rounded-lg border shadow-node p-6">
      <svg 
        width="1400" 
        height="600" 
        viewBox="0 0 1400 600"
        className="w-full min-w-[1400px]"
      >
        {/* Grid Background */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(var(--muted))" strokeWidth="0.5" opacity="0.2"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Center Node */}
        <circle
          cx={centerX}
          cy={centerY}
          r="50"
          fill="hsl(var(--card))"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
        />
        <text
          x={centerX}
          y={centerY}
          textAnchor="middle"
          className="fill-foreground font-bold text-sm"
        >
          WAB Data
        </text>

        {/* Categories arranged horizontally */}
        {Object.entries(data).map(([categoryName, platforms], categoryIndex) => {
          const isLearning = categoryName === "LearningInformation";
          const categoryX = centerX + (categoryIndex === 0 ? -categorySpacing : categorySpacing);
          const categoryY = centerY;

          return (
            <g key={categoryName}>
              {/* Connection line to center */}
              <line
                x1={centerX}
                y1={centerY}
                x2={categoryX}
                y2={categoryY}
                stroke="hsl(var(--connection))"
                strokeWidth="2"
              />

              {/* Category Node */}
              <rect
                x={categoryX - 60}
                y={categoryY - 25}
                width="120"
                height="50"
                rx="10"
                fill="hsl(var(--card))"
                stroke={isLearning ? "hsl(var(--learning))" : "hsl(var(--operational))"}
                strokeWidth="3"
              />
              <text
                x={categoryX}
                y={categoryY - 5}
                textAnchor="middle"
                className="fill-foreground font-semibold text-xs"
              >
                {isLearning ? "Learning" : "Operational"}
              </text>
              <text
                x={categoryX}
                y={categoryY + 8}
                textAnchor="middle"
                className="fill-foreground font-semibold text-xs"
              >
                Information
              </text>

              {/* Platforms arranged vertically from category */}
              {Object.entries(platforms).map(([platformName, features], platformIndex) => {
                const platformX = categoryX;
                const platformY = categoryY + 100 + (platformIndex * 120);

                return (
                  <g key={platformName}>
                    {/* Connection line to category */}
                    <line
                      x1={categoryX}
                      y1={categoryY + 25}
                      x2={platformX}
                      y2={platformY - 40}
                      stroke="hsl(var(--connection))"
                      strokeWidth="1.5"
                      opacity="0.7"
                    />

                    {/* Platform Node */}
                    <rect
                      x={platformX - 80}
                      y={platformY - 40}
                      width="160"
                      height="80"
                      rx="8"
                      fill="hsl(var(--card))"
                      stroke={isLearning ? "hsl(var(--learning))" : "hsl(var(--operational))"}
                      strokeWidth="2"
                    />
                    
                    {/* Platform Name */}
                    <text
                      x={platformX}
                      y={platformY - 20}
                      textAnchor="middle"
                      className="fill-foreground font-semibold text-xs"
                    >
                      {platformName}
                    </text>

                    {/* Features listed in the node */}
                    {features.slice(0, 4).map((feature, featureIndex) => (
                      <text
                        key={featureIndex}
                        x={platformX}
                        y={platformY - 5 + (featureIndex * 12)}
                        textAnchor="middle"
                        className="fill-muted-foreground text-xs"
                      >
                        • {feature.length > 18 ? feature.substring(0, 18) + "..." : feature}
                      </text>
                    ))}

                    {/* Show count if more features */}
                    {features.length > 4 && (
                      <text
                        x={platformX}
                        y={platformY + 25}
                        textAnchor="middle"
                        className="fill-muted-foreground text-xs font-medium"
                      >
                        +{features.length - 4} more
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};