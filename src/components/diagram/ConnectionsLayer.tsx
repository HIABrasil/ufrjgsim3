import { useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { connections, Connection } from '@/data/diagramData';

interface ConnectionsLayerProps {
  centralExpanded: boolean;
  activeLevel1: Set<string>;
  activeLevel2: Set<string>;
  updateTrigger?: number;
}

export const ConnectionsLayer = ({
  centralExpanded,
  activeLevel1,
  activeLevel2,
  updateTrigger,
}: ConnectionsLayerProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathsRef = useRef<Map<string, { path: SVGPathElement; flow: SVGPathElement }>>(new Map());
  const rafRef = useRef<number>();

  const calculatePath = useCallback((fromId: string, toId: string): string | null => {
    const fromEl = document.querySelector(`[data-node-id="${fromId}"]`);
    const toEl = document.querySelector(`[data-node-id="${toId}"]`);
    
    if (!fromEl || !toEl) return null;

    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();

    const x1 = fromRect.left + fromRect.width / 2;
    const y1 = fromRect.top + fromRect.height / 2;
    const x2 = toRect.left + toRect.width / 2;
    const y2 = toRect.top + toRect.height / 2;

    // Calculate control points for smooth curve
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const ctrlX = midX - dy * 0.1;
    const ctrlY = midY + dx * 0.1;

    return `M ${x1} ${y1} Q ${ctrlX} ${ctrlY} ${x2} ${y2}`;
  }, []);

  const getActiveConnections = useCallback(() => {
    const activeConns: { from: string; to: string; color: string; key: string }[] = [];

    // Level 1 connections (from central)
    if (centralExpanded) {
      connections.level1.forEach((conn) => {
        activeConns.push({
          ...conn,
          key: `${conn.from}-${conn.to}`,
        });
      });
    }

    // Level 2 connections
    activeLevel1.forEach((parentId) => {
      const level2Conns = connections.level2[parentId as keyof typeof connections.level2] || [];
      level2Conns.forEach((conn: Connection) => {
        activeConns.push({
          ...conn,
          key: `${conn.from}-${conn.to}`,
        });
      });
    });

    // Level 3 connections
    activeLevel2.forEach((parentId) => {
      const level3Conns = connections.level3[parentId as keyof typeof connections.level3] || [];
      level3Conns.forEach((conn: Connection) => {
        activeConns.push({
          ...conn,
          key: `${conn.from}-${conn.to}`,
        });
      });
    });

    return activeConns;
  }, [centralExpanded, activeLevel1, activeLevel2]);

  // Direct DOM manipulation for smooth updates
  const updatePathsDirectly = useCallback(() => {
    const activeConns = getActiveConnections();
    
    activeConns.forEach((conn) => {
      const d = calculatePath(conn.from, conn.to);
      const pathData = pathsRef.current.get(conn.key);
      
      if (d && pathData) {
        pathData.path.setAttribute('d', d);
        pathData.flow.setAttribute('d', d);
      }
    });
  }, [calculatePath, getActiveConnections]);

  // Throttled update using RAF
  const scheduleUpdate = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(updatePathsDirectly);
  }, [updatePathsDirectly]);

  // Update on trigger change (drag events)
  useEffect(() => {
    if (updateTrigger !== undefined) {
      scheduleUpdate();
    }
  }, [updateTrigger, scheduleUpdate]);

  // Update on state changes
  useEffect(() => {
    const timer = setTimeout(scheduleUpdate, 50);
    return () => clearTimeout(timer);
  }, [centralExpanded, activeLevel1, activeLevel2, scheduleUpdate]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => scheduleUpdate();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [scheduleUpdate]);

  const activeConnections = getActiveConnections();

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      <AnimatePresence>
        {activeConnections.map((conn) => (
          <g key={conn.key}>
            {/* Main path */}
            <motion.path
              ref={(el) => {
                if (el) {
                  const existing = pathsRef.current.get(conn.key);
                  if (existing) {
                    existing.path = el;
                  } else {
                    pathsRef.current.set(conn.key, { path: el, flow: el });
                  }
                }
              }}
              d={calculatePath(conn.from, conn.to) || ''}
              stroke={conn.color}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 0.5, pathLength: 1 }}
              exit={{ opacity: 0, pathLength: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              filter="url(#glow)"
            />
            
            {/* Flow animation path */}
            <motion.path
              ref={(el) => {
                if (el) {
                  const existing = pathsRef.current.get(conn.key);
                  if (existing) {
                    existing.flow = el;
                  }
                }
              }}
              d={calculatePath(conn.from, conn.to) || ''}
              stroke={conn.color}
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="8 12"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 0.6,
                strokeDashoffset: [20, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.3 },
                strokeDashoffset: {
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'linear',
                },
              }}
            />
          </g>
        ))}
      </AnimatePresence>
    </svg>
  );
};

export default ConnectionsLayer;
