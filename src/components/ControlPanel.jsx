import { motion } from 'framer-motion';
import { useState } from 'react';
import { Zap, Wifi, RotateCw, Battery } from 'lucide-react';

const actionIcons = {
  protocol: Zap,
  scan: Wifi,
  restart: RotateCw,
  energy: Battery,
};

const ControlPanel = ({ actions, onActionClick, delay = 0 }) => {
  const [activeAction, setActiveAction] = useState(null);
  const [ripples, setRipples] = useState([]);

  const handleClick = (action, event) => {
    setActiveAction(action.id);

    // Create ripple effect
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rippleId = Date.now();

    setRipples((prev) => [...prev, { id: rippleId, x, y, color: action.color }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 600);

    onActionClick(action);

    setTimeout(() => {
      setActiveAction(null);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="glass rounded-xl p-6 border border-cyber-yellow/20"
    >
      <h3 className="text-xl font-orbitron font-semibold text-cyber-yellow mb-6 glow-text flex items-center gap-2">
        <Zap className="w-6 h-6" />
        PAINEL DE CONTROLE
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action, index) => {
          const Icon = actionIcons[action.action];
          const isActive = activeAction === action.id;

          return (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + index * 0.1 }}
              onClick={(e) => handleClick(action, e)}
              className="relative overflow-hidden glass rounded-lg p-6 border group"
              style={{ borderColor: `${action.color}40` }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Ripple effects */}
              {ripples
                .filter((r) => r.color === action.color)
                .map((ripple) => (
                  <motion.div
                    key={ripple.id}
                    className="ripple"
                    style={{
                      left: ripple.x,
                      top: ripple.y,
                      backgroundColor: ripple.color,
                    }}
                  />
                ))}

              {/* Background glow */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
                style={{
                  background: `radial-gradient(circle at center, ${action.color} 0%, transparent 70%)`,
                }}
              />

              {/* Active pulse */}
              {isActive && (
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  style={{
                    background: `radial-gradient(circle at center, ${action.color} 0%, transparent 70%)`,
                  }}
                />
              )}

              {/* Content */}
              <div className="relative z-10 flex items-center gap-4">
                <motion.div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: `${action.color}20`,
                  }}
                  animate={
                    isActive
                      ? {
                          rotate: action.action === 'restart' ? 360 : 0,
                          scale: [1, 1.2, 1],
                        }
                      : {}
                  }
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="w-6 h-6" style={{ color: action.color }} />
                </motion.div>

                <div className="flex-1 text-left">
                  <h4
                    className="font-orbitron font-semibold text-sm"
                    style={{ color: action.color }}
                  >
                    {action.name}
                  </h4>
                  <p className="text-xs text-cyber-silver font-rajdhani mt-1">
                    {isActive ? 'Executando...' : 'Pronto'}
                  </p>
                </div>
              </div>

              {/* Border glow animation */}
              <motion.div
                className="absolute inset-0 rounded-lg pointer-events-none"
                animate={{
                  boxShadow: [
                    `inset 0 0 0px ${action.color}00`,
                    `inset 0 0 20px ${action.color}40`,
                    `inset 0 0 0px ${action.color}00`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Status bar */}
      <motion.div
        className="mt-6 p-4 rounded-lg bg-cyber-dark/50 border border-cyber-yellow/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.5 }}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-cyber-silver font-rajdhani">
            Sistema de controle operacional
          </span>
          <motion.div
            className="flex items-center gap-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 rounded-full bg-green-400 shadow-neon-blue" />
            <span className="text-xs text-green-400 font-rajdhani font-semibold">
              PRONTO
            </span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ControlPanel;
