import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, Activity, RefreshCw, AlertTriangle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const statusConfig = {
  online: {
    color: '#4ADE80',
    bg: 'rgba(74, 222, 128, 0.1)',
    label: 'ONLINE',
  },
  degraded: {
    color: '#FFD700',
    bg: 'rgba(255, 215, 0, 0.1)',
    label: 'DEGRADED',
  },
  offline: {
    color: '#F87171',
    bg: 'rgba(248, 113, 113, 0.1)',
    label: 'OFFLINE',
  },
};

const SystemCard = ({ system, onClick, delay }) => {
  const config = statusConfig[system.status];
  const chartData = [
    { name: 'Active', value: system.integrity },
    { name: 'Inactive', value: 100 - system.integrity },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      onClick={onClick}
      className="glass rounded-xl p-6 border cursor-pointer group hover:border-cyber-blue/50 transition-all"
      style={{ borderColor: `${system.color}40` }}
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-orbitron font-bold" style={{ color: system.color }}>
            {system.name}
          </h3>
          <p className="text-xs text-cyber-silver font-rajdhani mt-1">
            Updated {system.lastUpdate}
          </p>
        </div>
        <motion.div
          className="px-3 py-1 rounded text-xs font-rajdhani font-bold"
          style={{ backgroundColor: config.bg, color: config.color }}
          animate={{
            boxShadow: [
              `0 0 10px ${config.color}40`,
              `0 0 20px ${config.color}60`,
              `0 0 10px ${config.color}40`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {config.label}
        </motion.div>
      </div>

      {/* Chart and Integrity */}
      <div className="flex items-center gap-4">
        <div className="w-24 h-24">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={25}
                outerRadius={40}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
                animationDuration={1500}
              >
                <Cell fill={system.color} />
                <Cell fill="rgba(255,255,255,0.05)" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1">
          <div className="flex items-end gap-2 mb-2">
            <motion.span
              className="text-4xl font-orbitron font-bold"
              style={{ color: system.color }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {system.integrity}
            </motion.span>
            <span className="text-xl text-cyber-silver font-orbitron mb-1">%</span>
          </div>
          <p className="text-xs text-cyber-silver font-rajdhani uppercase tracking-wide">
            System Integrity
          </p>
        </div>
      </div>

      {/* Activity Indicator */}
      <motion.div
        className="mt-4 flex items-center gap-2"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Activity className="w-4 h-4" style={{ color: config.color }} />
        <div className="flex-1 h-1 bg-cyber-dark/50 rounded overflow-hidden">
          <motion.div
            className="h-full rounded"
            style={{ backgroundColor: config.color }}
            initial={{ width: 0 }}
            animate={{ width: `${system.integrity}%` }}
            transition={{ duration: 1, delay: delay + 0.3 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const SystemModal = ({ system, onClose }) => {
  const config = statusConfig[system.status];
  const [isRestarting, setIsRestarting] = useState(false);

  const handleRestart = () => {
    setIsRestarting(true);
    setTimeout(() => {
      setIsRestarting(false);
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: 'spring', damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="glass rounded-2xl border max-w-2xl w-full p-8 relative overflow-hidden"
        style={{ borderColor: `${system.color}40` }}
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${system.color}, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg glass hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5 text-cyber-silver" />
        </button>

        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start gap-4 mb-6">
            <motion.div
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${system.color}20` }}
              animate={{
                boxShadow: [
                  `0 0 20px ${system.color}40`,
                  `0 0 40px ${system.color}60`,
                  `0 0 20px ${system.color}40`,
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Activity className="w-8 h-8" style={{ color: system.color }} />
            </motion.div>
            <div className="flex-1">
              <h2 className="text-3xl font-orbitron font-bold mb-2" style={{ color: system.color }}>
                {system.name}
              </h2>
              <div className="flex items-center gap-3">
                <span
                  className="px-3 py-1 rounded text-sm font-rajdhani font-bold"
                  style={{ backgroundColor: config.bg, color: config.color }}
                >
                  {config.label}
                </span>
                <span className="text-cyber-silver font-rajdhani text-sm">
                  Integrity: {system.integrity}%
                </span>
              </div>
            </div>
          </div>

          {/* Recent Logs */}
          <div className="mb-6">
            <h3 className="text-sm font-orbitron font-semibold text-cyber-blue mb-3 uppercase tracking-wide">
              Recent Activity Logs
            </h3>
            <div className="space-y-2">
              {system.logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-lg p-3 flex items-start gap-3"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: system.color }}
                  />
                  <p className="text-cyber-silver font-rajdhani text-sm">{log}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Restart Button */}
          <motion.button
            onClick={handleRestart}
            disabled={isRestarting}
            className="w-full py-4 rounded-xl font-orbitron font-bold text-lg relative overflow-hidden disabled:opacity-50"
            style={{
              backgroundColor: `${system.color}20`,
              color: system.color,
              borderWidth: 2,
              borderColor: system.color,
            }}
            whileHover={{ scale: isRestarting ? 1 : 1.02 }}
            whileTap={{ scale: isRestarting ? 1 : 0.98 }}
            animate={
              isRestarting
                ? {
                    boxShadow: [
                      `0 0 20px ${system.color}`,
                      `0 0 40px ${system.color}`,
                      `0 0 20px ${system.color}`,
                    ],
                  }
                : {}
            }
            transition={{ duration: 0.5, repeat: isRestarting ? Infinity : 0 }}
          >
            {isRestarting && (
              <motion.div
                className="absolute inset-0"
                style={{ backgroundColor: system.color }}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            )}
            <span className="relative z-10 flex items-center justify-center gap-2">
              <RefreshCw className={`w-5 h-5 ${isRestarting ? 'animate-spin' : ''}`} />
              {isRestarting ? 'RESTARTING MODULE...' : 'RESTART MODULE'}
            </span>
          </motion.button>

          {system.status === 'degraded' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-yellow-400 font-rajdhani font-semibold text-sm mb-1">
                  System Warning
                </h4>
                <p className="text-yellow-200/80 font-rajdhani text-sm">
                  This module is operating in degraded mode. Consider restarting to restore full functionality.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const SystemsPanel = ({ systems }) => {
  const [selectedSystem, setSelectedSystem] = useState(null);
  const [systemsData, setSystemsData] = useState(systems);

  useEffect(() => {
    // Simulate system updates every 5 seconds
    const interval = setInterval(() => {
      setSystemsData((prev) =>
        prev.map((sys) => ({
          ...sys,
          integrity: Math.round(
            Math.max(
              60,
              Math.min(100, sys.integrity + (Math.random() - 0.5) * 5)
            )
          ),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple mb-2">
          SYSTEM STATUS
        </h1>
        <p className="text-cyber-silver font-rajdhani">
          Monitor and manage all subsystems
        </p>
      </motion.div>

      {/* Systems Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {systemsData.map((system, index) => (
          <SystemCard
            key={system.id}
            system={system}
            onClick={() => setSelectedSystem(system)}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedSystem && (
          <SystemModal
            system={selectedSystem}
            onClose={() => setSelectedSystem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default SystemsPanel;
