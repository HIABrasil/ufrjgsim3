import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { nodes, getNodeById, getChildrenNodes } from '@/data/diagramData';
import DiagramNode from './DiagramNode';
import ConnectionsLayer from './ConnectionsLayer';
import logoCoppePng from '@/assets/logo-coppe.png';

export const DiagramCanvas = () => {
  const [centralExpanded, setCentralExpanded] = useState(false);
  const [activeLevel1, setActiveLevel1] = useState<Set<string>>(new Set());
  const [activeLevel2, setActiveLevel2] = useState<Set<string>>(new Set());
  const [isMobile, setIsMobile] = useState(false);
  const [connectionUpdateTrigger, setConnectionUpdateTrigger] = useState(0);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Check for mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Throttled connection update
  const handleDragUpdate = useCallback(() => {
    setConnectionUpdateTrigger(prev => prev + 1);
  }, []);

  // Get visible nodes based on state
  const visibleNodes = useMemo(() => {
    const visible = new Set<string>(['central']);

    if (centralExpanded) {
      nodes.filter(n => n.level === 1).forEach(n => visible.add(n.id));
    }

    activeLevel1.forEach(parentId => {
      const children = getChildrenNodes(parentId);
      children.forEach(child => visible.add(child.id));
    });

    activeLevel2.forEach(parentId => {
      const children = getChildrenNodes(parentId);
      children.forEach(child => visible.add(child.id));
    });

    return visible;
  }, [centralExpanded, activeLevel1, activeLevel2]);

  // Handle central node click
  const handleCentralClick = useCallback(() => {
    if (centralExpanded) {
      setCentralExpanded(false);
      setActiveLevel1(new Set());
      setActiveLevel2(new Set());
    } else {
      setCentralExpanded(true);
    }
  }, [centralExpanded]);

  // Handle level 1 node click
  const handleLevel1Click = useCallback((nodeId: string) => {
    setActiveLevel1(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
        const node = getNodeById(nodeId);
        if (node?.children) {
          setActiveLevel2(prevLevel2 => {
            const nextLevel2 = new Set(prevLevel2);
            node.children?.forEach(childId => nextLevel2.delete(childId));
            return nextLevel2;
          });
        }
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  // Handle level 2 node click
  const handleLevel2Click = useCallback((nodeId: string) => {
    setActiveLevel2(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  // Handle node click based on level
  const handleNodeClick = useCallback((nodeId: string, level: number) => {
    if (level === 0) {
      handleCentralClick();
    } else if (level === 1) {
      handleLevel1Click(nodeId);
    } else if (level === 2) {
      handleLevel2Click(nodeId);
    }
  }, [handleCentralClick, handleLevel1Click, handleLevel2Click]);

  // Handle background click to close all
  const handleBackgroundClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setCentralExpanded(false);
      setActiveLevel1(new Set());
      setActiveLevel2(new Set());
    }
  }, []);

  // Calculate animation delays for staggered entrance
  const getAnimationDelay = useCallback((node: typeof nodes[0], index: number) => {
    if (node.level === 0) return 0;
    if (node.level === 1) return 0.03 * index;
    if (node.level === 2) return 0.02 * index;
    return 0.01 * index;
  }, []);

  return (
    <div 
      ref={canvasRef}
      className="relative w-full h-screen overflow-hidden"
      onClick={handleBackgroundClick}
    >
      {/* Background gradient animation */}
      <div className="absolute inset-0 bg-gradient-coppe animate-pulse-glow" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-overlay pointer-events-none" />
      
      {/* Vignette */}
      <div className="absolute inset-0 vignette pointer-events-none" />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 pointer-events-none"
      >
        <img
          src={logoCoppePng}
          alt="COPPE UFRJ"
          className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto object-contain drop-shadow-lg"
        />
      </motion.div>

      {/* Connections SVG */}
      <ConnectionsLayer
        centralExpanded={centralExpanded}
        activeLevel1={activeLevel1}
        activeLevel2={activeLevel2}
        updateTrigger={connectionUpdateTrigger}
      />

      {/* Canvas with nodes */}
      <div className="relative w-full h-full z-10">
        {nodes.map((node, index) => (
          <DiagramNode
            key={node.id}
            node={node}
            isVisible={visibleNodes.has(node.id)}
            isActive={
              (node.level === 0 && centralExpanded) ||
              (node.level === 1 && activeLevel1.has(node.id)) ||
              (node.level === 2 && activeLevel2.has(node.id))
            }
            onClick={() => handleNodeClick(node.id, node.level)}
            onDragUpdate={handleDragUpdate}
            dragConstraintsRef={canvasRef}
            animationDelay={getAnimationDelay(node, index)}
          />
        ))}
      </div>

      {/* Instructions */}
      <AnimatePresence>
        {!centralExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 glass-panel px-4 py-2 sm:px-6 sm:py-3 z-50 pointer-events-none"
          >
            <p className="text-xs sm:text-sm text-white/85 font-medium text-center">
              <span className="text-coppe-yellow font-bold">🔵</span>{' '}
              {isMobile ? 'Toque para explorar' : 'Clique para explorar'}{' '}
              <span className="text-white/50">•</span>{' '}
              <span className="text-coppe-yellow font-bold">⚡</span>{' '}
              {isMobile ? 'Arraste para mover' : 'Arraste para reposicionar'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Close hint */}
      <AnimatePresence>
        {(centralExpanded || activeLevel1.size > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 glass-panel px-4 py-2 z-40 pointer-events-none"
          >
            <p className="text-[10px] sm:text-xs text-white/70 text-center">
              {isMobile ? 'Toque fora para fechar' : 'Clique fora para fechar'}{' '}
              <span className="text-white/40">•</span>{' '}
              Arraste os nós livremente
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Watermark */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-2 right-4 sm:bottom-4 sm:right-6 z-50 pointer-events-none"
      >
        <p className="font-display text-[10px] sm:text-xs font-semibold tracking-widest text-white/20 uppercase">
          COPPE UFRJ
        </p>
      </motion.div>
    </div>
  );
};

export default DiagramCanvas;
