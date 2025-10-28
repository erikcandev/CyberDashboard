import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { Terminal, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

const statusConfig = {
  success: {
    icon: CheckCircle,
    color: '#4ADE80',
    bg: 'rgba(74, 222, 128, 0.1)',
  },
  warning: {
    icon: AlertTriangle,
    color: '#FFD700',
    bg: 'rgba(255, 215, 0, 0.1)',
  },
  error: {
    icon: XCircle,
    color: '#F87171',
    bg: 'rgba(248, 113, 113, 0.1)',
  },
};

const LogsPanel = ({ logs, delay = 0 }) => {
  const [displayedLogs, setDisplayedLogs] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    setDisplayedLogs(logs);
  }, [logs]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayedLogs]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="glass rounded-xl border border-cyber-blue/20 overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-cyber-blue/20 flex items-center gap-3">
        <Terminal className="w-5 h-5 text-cyber-blue" />
        <h3 className="text-lg font-orbitron font-semibold text-cyber-blue glow-text">
          SYSTEM LOGS — TEMPO REAL
        </h3>
      </div>

      {/* Logs Container */}
      <div ref={scrollRef} className="h-80 overflow-y-auto p-4 space-y-2 font-mono text-sm">
        <AnimatePresence>
          {displayedLogs.map((log, index) => {
            const config = statusConfig[log.status];
            const Icon = config.icon;

            return (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                style={{ backgroundColor: config.bg }}
              >
                <Icon
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: config.color }}
                />
                <div className="flex-1">
                  <span className="text-cyber-silver font-rajdhani">[{log.time}]</span>
                  <span
                    className="ml-2 font-rajdhani font-medium"
                    style={{ color: config.color }}
                  >
                    {log.message}
                  </span>
                </div>
                <motion.div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: config.color }}
                  animate={{
                    boxShadow: [
                      `0 0 5px ${config.color}`,
                      `0 0 15px ${config.color}`,
                      `0 0 5px ${config.color}`,
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Footer with pulse indicator */}
      <motion.div
        className="p-3 border-t border-cyber-blue/20 flex items-center justify-between bg-cyber-blue/5"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs text-cyber-silver font-rajdhani">
          Monitorando {displayedLogs.length} eventos
        </span>
        <motion.div
          className="flex items-center gap-2"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-2 h-2 rounded-full bg-cyber-blue shadow-neon-blue" />
          <span className="text-xs text-cyber-blue font-rajdhani font-semibold">
            ATIVO
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default LogsPanel;
