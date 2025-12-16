import { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { DiagramNode as NodeType } from '@/data/diagramData';

interface DiagramNodeProps {
  node: NodeType;
  isVisible: boolean;
  isActive: boolean;
  onClick: () => void;
  onDragUpdate?: () => void;
  dragConstraintsRef?: React.RefObject<HTMLDivElement>;
  style?: React.CSSProperties;
  animationDelay?: number;
}

const sizeClasses: Record<string, string> = {
  hero: 'w-[var(--node-hero)] h-[var(--node-hero)]',
  xl: 'w-[var(--node-xl)] h-[var(--node-xl)]',
  lg: 'w-[var(--node-lg)] h-[var(--node-lg)]',
  md: 'w-[var(--node-md)] h-[var(--node-md)]',
  sm: 'w-[var(--node-sm)] h-[var(--node-sm)]',
  xs: 'w-[var(--node-xs)] h-[var(--node-xs)]',
};

const fontSizeClasses: Record<string, string> = {
  hero: 'text-base sm:text-lg md:text-xl lg:text-2xl',
  xl: 'text-[10px] sm:text-xs md:text-sm',
  lg: 'text-[9px] sm:text-[10px] md:text-xs',
  md: 'text-[8px] sm:text-[9px] md:text-[10px]',
  sm: 'text-[7px] sm:text-[8px] md:text-[9px]',
  xs: 'text-[6px] sm:text-[7px] md:text-[8px]',
};

const colorClasses: Record<string, string> = {
  coppe: 'node-coppe',
  green: 'node-green',
  blue: 'node-blue',
  cyan: 'node-cyan',
  yellow: 'node-yellow',
  purple: 'node-purple',
};

const glowColors: Record<string, string> = {
  coppe: 'bg-primary',
  green: 'bg-accent',
  blue: 'bg-coppe-blue',
  cyan: 'bg-coppe-cyan',
  yellow: 'bg-coppe-yellow',
  purple: 'bg-coppe-purple',
};

export const DiagramNodeComponent = ({
  node,
  isVisible,
  isActive,
  onClick,
  onDragUpdate,
  dragConstraintsRef,
  style,
  animationDelay = 0,
}: DiagramNodeProps) => {
  const isCentral = node.level === 0;
  const nodeRef = useRef<HTMLDivElement>(null);
  const hasDragged = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
    hasDragged.current = false;
  }, []);

  const handleDrag = useCallback((event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // Mark as dragged if moved more than threshold
    if (Math.abs(info.offset.x) > 5 || Math.abs(info.offset.y) > 5) {
      hasDragged.current = true;
    }
    // Notify parent to update connections
    onDragUpdate?.();
  }, [onDragUpdate]);

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    // Final update for connections
    onDragUpdate?.();
  }, [onDragUpdate]);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    // Only trigger click if we didn't drag
    if (!hasDragged.current) {
      onClick();
    }
    hasDragged.current = false;
  }, [onClick]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={nodeRef}
          key={node.id}
          layout={false}
          initial={{ 
            opacity: 0, 
            scale: 0.3,
          }}
          animate={{ 
            opacity: 1, 
            scale: 1,
          }}
          exit={{ 
            opacity: 0, 
            scale: 0.3,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 25,
            delay: animationDelay,
          }}
          style={{
            position: 'absolute',
            left: `${node.position.x}%`,
            top: `${node.position.y}%`,
            x: '-50%',
            y: '-50%',
            zIndex: isDragging ? 1000 : (isCentral ? 100 : 50 + (3 - node.level) * 10),
            willChange: 'transform',
            ...style,
          }}
          drag
          dragMomentum={false}
          dragElastic={0}
          dragConstraints={dragConstraintsRef}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          whileDrag={{ 
            scale: 1.05,
            cursor: 'grabbing',
          }}
          whileHover={{ scale: isDragging ? 1.05 : 1.06 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleClick}
          data-node-id={node.id}
          className={cn(
            'node-base relative cursor-grab active:cursor-grabbing',
            sizeClasses[node.size],
            colorClasses[node.color],
            isActive && 'active',
            isCentral && !isDragging && 'animate-node-pulse'
          )}
          role="button"
          tabIndex={0}
          aria-label={node.title}
          aria-expanded={isActive}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick();
            }
          }}
        >
          {/* Glow effect */}
          <div className={cn('node-glow', glowColors[node.color])} />
          
          {/* Content container */}
          <div className="flex flex-col items-center justify-center w-full h-full p-[10%] pointer-events-none select-none">
            {/* Title */}
            <span
              className={cn(
                'font-display font-semibold text-white text-center leading-tight',
                fontSizeClasses[node.size],
                'drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]'
              )}
            >
              {node.title}
            </span>

            {/* Click hint for central node */}
            {isCentral && !isActive && !isDragging && (
              <motion.span
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-[18%] left-1/2 -translate-x-1/2 text-[10px] sm:text-xs text-white/60 font-medium whitespace-nowrap"
              >
                Clique para explorar
              </motion.span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DiagramNodeComponent;
