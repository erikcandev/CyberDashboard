import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';

const OverviewCard = ({ title, value, suffix, color, trend, delay = 0 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const animation = animate(count, value, {
      duration: 2,
      delay: delay,
      ease: 'easeOut',
    });

    const unsubscribe = rounded.on('change', (latest) => {
      setDisplayValue(latest);
    });

    return () => {
      animation.stop();
      unsubscribe();
    };
  }, [value, count, rounded, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass rounded-xl p-6 border relative overflow-hidden group"
      style={{ borderColor: `${color}40` }}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${color}00 0%, ${color}80 100%)`,
        }}
      />

      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: `inset 0 0 30px ${color}40`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-cyber-silver font-rajdhani font-medium text-sm uppercase tracking-wider">
            {title}
          </h3>
          <motion.div
            className="flex items-center gap-1 text-xs font-rajdhani font-semibold px-2 py-1 rounded"
            style={{ backgroundColor: `${color}20`, color }}
            animate={{
              boxShadow: [
                `0 0 5px ${color}40`,
                `0 0 15px ${color}60`,
                `0 0 5px ${color}40`,
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <TrendingUp className="w-3 h-3" />
            {trend}
          </motion.div>
        </div>

        <motion.div
          className="flex items-baseline gap-2"
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span
            className="text-5xl font-orbitron font-bold glow-text"
            style={{ color }}
          >
            {displayValue}
          </span>
          {suffix && (
            <span className="text-2xl font-orbitron font-semibold text-cyber-silver">
              {suffix}
            </span>
          )}
        </motion.div>

        {/* Bottom accent line */}
        <motion.div
          className="h-1 rounded-full mt-4"
          style={{ backgroundColor: color }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: delay + 0.5, duration: 0.8, ease: 'easeOut' }}
          whileHover={{ scaleX: 1.1 }}
        />
      </div>

      {/* Corner accents */}
      <div
        className="absolute top-0 right-0 w-16 h-16 opacity-20"
        style={{
          background: `linear-gradient(135deg, transparent 50%, ${color} 50%)`,
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-16 h-16 opacity-20"
        style={{
          background: `linear-gradient(-45deg, transparent 50%, ${color} 50%)`,
        }}
      />
    </motion.div>
  );
};

export default OverviewCard;
