import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Expand, Minimize, ExternalLink } from "lucide-react";
import { AppItem } from "@/data/appsData";

interface MindMapProps {
  data: AppItem[];
}

export const MindMap = ({ data }: MindMapProps) => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  const toggleNode = (path: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(path)) {
      // When collapsing, also collapse all children
      const toRemove = Array.from(newExpanded).filter(p => p.startsWith(path + '/'));
      toRemove.forEach(p => newExpanded.delete(p));
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedNodes(newExpanded);
  };

  const expandAll = () => {
    const allPaths = new Set<string>();
    const collectPaths = (items: AppItem[], parentPath: string = '') => {
      items.forEach(item => {
        const currentPath = parentPath ? `${parentPath}/${item.name}` : item.name;
        if (item.children && item.children.length > 0) {
          allPaths.add(currentPath);
          collectPaths(item.children, currentPath);
        }
      });
    };
    collectPaths(data);
    setExpandedNodes(allPaths);
  };

  const collapseAll = () => {
    setExpandedNodes(new Set());
  };

  // Recursive function to render nodes
  const renderNodes = (items: AppItem[], parentPath: string = '', level: number = 0) => {
    const baseX = 100 + level * 250;
    const spacing = 120;

    return items.map((item, index) => {
      const currentPath = parentPath ? `${parentPath}/${item.name}` : item.name;
      const isExpanded = expandedNodes.has(currentPath);
      const hasChildren = item.children && item.children.length > 0;
      const y = 600 + (index - (items.length - 1) / 2) * spacing;

      return (
        <g key={currentPath}>
          {/* Node */}
          <rect
            x={baseX - 80}
            y={y - 30}
            width="160"
            height="60"
            rx="16"
            fill={level === 0 ? "hsl(var(--primary))" : "hsl(var(--secondary))"}
            className="cursor-pointer hover:opacity-90 drop-shadow-lg"
            onClick={() => hasChildren && toggleNode(currentPath)}
          />

          {/* Expand/Collapse Icon */}
          {hasChildren && (
            <g 
              className="cursor-pointer"
              onClick={() => toggleNode(currentPath)}
            >
              {isExpanded ? (
                <ChevronDown 
                  x={baseX + 60} 
                  y={y - 20} 
                  width="16" 
                  height="16" 
                  className="fill-muted-foreground" 
                />
              ) : (
                <ChevronRight 
                  x={baseX + 60} 
                  y={y - 20} 
                  width="16" 
                  height="16" 
                  className="fill-muted-foreground" 
                />
              )}
            </g>
          )}

          {/* External Link Icon */}
          {item.links?.primary && (
            <ExternalLink 
              x={baseX + 60} 
              y={y + 5} 
              width="12" 
              height="12" 
              className="fill-primary cursor-pointer" 
              onClick={() => window.open(item.links!.primary, '_blank')}
            />
          )}

          <text
            x={baseX}
            y={y + 5}
            textAnchor="middle"
            className="fill-white font-bold text-sm cursor-pointer pointer-events-none"
          >
            {item.name.length > 20 ? item.name.substring(0, 18) + '...' : item.name}
          </text>

          {/* Render children if expanded */}
          {isExpanded && hasChildren && (
            <>
              {item.children!.map((child, childIndex) => {
                const childPath = `${currentPath}/${child.name}`;
                const childY = y + (childIndex - (item.children!.length - 1) / 2) * 80;
                const childX = baseX + 250;

                return (
                  <g key={childPath}>
                    {/* Connection line */}
                    <line
                      x1={baseX + 80}
                      y1={y}
                      x2={childX - 80}
                      y2={childY}
                      stroke="hsl(var(--connection))"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
              {renderNodes(item.children!, currentPath, level + 1)}
            </>
          )}
        </g>
      );
    });
  };

  // Calculate SVG dimensions
  const maxDepth = expandedNodes.size > 0 ? 4 : 1;
  const svgWidth = Math.max(1200, 100 + maxDepth * 250 + 200);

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
      <div className="overflow-auto p-6 max-h-[1200px]">
        <svg 
          width={svgWidth} 
          height="1200" 
          viewBox={`0 0 ${svgWidth} 1200`}
          className="w-full"
          style={{ minWidth: `${svgWidth}px` }}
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
            x={20}
            y={570}
            width="120"
            height="60"
            rx="16"
            fill="hsl(var(--primary))"
            className="drop-shadow-lg"
          />
          <text
            x={80}
            y={605}
            textAnchor="middle"
            className="fill-white font-bold text-base"
          >
            WAB Apps
          </text>

          {/* Connection lines to root */}
          {data.map((_, index) => {
            const y = 600 + (index - (data.length - 1) / 2) * 120;
            return (
              <line
                key={index}
                x1={140}
                y1={600}
                x2={20}
                y2={y}
                stroke="hsl(var(--connection))"
                strokeWidth="2"
              />
            );
          })}

          {/* Render all nodes */}
          {renderNodes(data)}
        </svg>
      </div>
    </div>
  );
};
