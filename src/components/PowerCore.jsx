import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Zap, Thermometer, Activity, Radio } from 'lucide-react';

const CoreIndicator = ({ label, value, unit, color, icon: Icon, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="glass rounded-xl p-6 border"
      style={{ borderColor: `${color}30` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
          animate={{
            boxShadow: [
              `0 0 10px ${color}40`,
              `0 0 20px ${color}60`,
              `0 0 10px ${color}40`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </motion.div>
        <div className="flex-1">
          <p className="text-xs text-cyber-silver font-rajdhani uppercase tracking-wide">
            {label}
          </p>
        </div>
      </div>

      <div className="flex items-end gap-2">
        <motion.span
          className="text-4xl font-orbitron font-bold"
          style={{ color }}
          animate={{
            textShadow: [
              `0 0 10px ${color}`,
              `0 0 20px ${color}`,
              `0 0 10px ${color}`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {typeof value === 'number' ? value.toFixed(1) : value}
        </motion.span>
        <span className="text-xl text-cyber-silver font-orbitron mb-1">{unit}</span>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-2 bg-cyber-dark/50 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${typeof value === 'number' ? value : 0}%` }}
          transition={{ duration: 1, delay: delay + 0.3 }}
        />
      </div>
    </motion.div>
  );
};

const PowerCore = ({ initialData }) => {
  const [coreData, setCoreData] = useState(initialData);
  const [status, setStatus] = useState('STABLE');
  const [isOverdrive, setIsOverdrive] = useState(false);
  const coreControls = useAnimation();

  useEffect(() => {
    // Simulate data updates
    const interval = setInterval(() => {
      setCoreData((prev) => ({
        temperature: Math.max(50, Math.min(100, prev.temperature + (Math.random() - 0.5) * 3)),
        energyOutput: Math.max(60, Math.min(100, prev.energyOutput + (Math.random() - 0.5) * 4)),
        syncRate: Math.max(95, Math.min(100, prev.syncRate + (Math.random() - 0.5) * 0.5)),
        status: prev.status,
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleCoreClick = async () => {
    // Pulse animation sequence
    setStatus('OVERCHARGED');
    await coreControls.start({
      scale: [1, 1.3, 1],
      rotate: [0, 180, 360],
      filter: [
        'brightness(1) blur(0px)',
        'brightness(2) blur(5px)',
        'brightness(1) blur(0px)',
      ],
      transition: { duration: 1.5 },
    });
    setStatus('REBOOTING');
    await new Promise((resolve) => setTimeout(resolve, 500));
    setStatus('STABLE');
  };

  const handleOverdrive = async () => {
    setIsOverdrive(true);
    setStatus('OVERDRIVE MODE');

    // Intense animation sequence
    await coreControls.start({
      scale: [1, 1.4, 1.2, 1],
      rotate: [0, 720],
      filter: [
        'brightness(1)',
        'brightness(3)',
        'brightness(2)',
        'brightness(1)',
      ],
      transition: { duration: 3, ease: 'easeInOut' },
    });

    setTimeout(() => {
      setStatus('STABLE');
      setIsOverdrive(false);
    }, 3000);
  };

  const statusColor = {
    STABLE: '#4ADE80',
    OVERCHARGED: '#FFD700',
    REBOOTING: '#00FFFF',
    'OVERDRIVE MODE': '#FF00CC',
  }[status];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink mb-3">
          POWER CORE
        </h1>
        <motion.p
          className="text-xl font-rajdhani font-semibold"
          style={{ color: statusColor }}
          animate={{
            textShadow: [
              `0 0 10px ${statusColor}`,
              `0 0 20px ${statusColor}`,
              `0 0 10px ${statusColor}`,
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          STATUS: {status}
        </motion.p>
      </motion.div>

      {/* Main Core Visualization */}
      <div className="relative flex items-center justify-center py-12">
        {/* Background glow effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, rgba(0, 255, 255, 0.2), transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Orbital Ring */}
        <motion.div
          className="absolute w-96 h-96 rounded-full border-2 border-cyber-purple/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cyber-purple"
            animate={{
              boxShadow: [
                '0 0 10px #8A2BE2',
                '0 0 30px #8A2BE2',
                '0 0 10px #8A2BE2',
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>

        {/* Secondary Ring */}
        <motion.div
          className="absolute w-80 h-80 rounded-full border-2 border-cyber-pink/30"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        >
          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full bg-cyber-pink"
            animate={{
              boxShadow: [
                '0 0 10px #FF00CC',
                '0 0 30px #FF00CC',
                '0 0 10px #FF00CC',
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>

        {/* Core Sphere */}
        <motion.div
          animate={coreControls}
          onClick={handleCoreClick}
          className="relative w-64 h-64 rounded-full cursor-pointer"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #00FFFF, #8A2BE2, #FF00CC, #0A0A0F)',
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Inner glow layers */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle, ${
                  i === 0 ? '#00FFFF' : i === 1 ? '#8A2BE2' : '#FF00CC'
                }40, transparent)`,
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2 + i,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}

          {/* Center core */}
          <motion.div
            className="absolute inset-[25%] rounded-full bg-white"
            animate={{
              boxShadow: [
                '0 0 20px #00FFFF, inset 0 0 20px #8A2BE2',
                '0 0 60px #FF00CC, inset 0 0 40px #00FFFF',
                '0 0 20px #00FFFF, inset 0 0 20px #8A2BE2',
              ],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Energy particles */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-cyber-blue"
              style={{
                top: '50%',
                left: '50%',
              }}
              animate={{
                x: [0, Math.cos((i * 30 * Math.PI) / 180) * 100],
                y: [0, Math.sin((i * 30 * Math.PI) / 180) * 100],
                opacity: [1, 0],
                scale: [1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeOut',
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Indicators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CoreIndicator
          label="Core Temperature"
          value={coreData.temperature}
          unit="°C"
          color="#F87171"
          icon={Thermometer}
          delay={0.1}
        />
        <CoreIndicator
          label="Energy Output"
          value={coreData.energyOutput}
          unit="%"
          color="#FFD700"
          icon={Zap}
          delay={0.2}
        />
        <CoreIndicator
          label="Sync Rate"
          value={coreData.syncRate}
          unit="%"
          color="#00FFFF"
          icon={Radio}
          delay={0.3}
        />
      </div>

      {/* Overdrive Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex justify-center"
      >
        <motion.button
          onClick={handleOverdrive}
          disabled={isOverdrive}
          className="px-8 py-4 rounded-xl font-orbitron font-bold text-xl bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-blue text-white relative overflow-hidden disabled:opacity-50"
          whileHover={{ scale: isOverdrive ? 1 : 1.05 }}
          whileTap={{ scale: isOverdrive ? 1 : 0.95 }}
          animate={
            isOverdrive
              ? {
                  boxShadow: [
                    '0 0 30px #FF00CC',
                    '0 0 60px #8A2BE2',
                    '0 0 30px #00FFFF',
                    '0 0 60px #FF00CC',
                  ],
                }
              : {
                  boxShadow: [
                    '0 0 20px rgba(255, 0, 204, 0.5)',
                    '0 0 40px rgba(138, 43, 226, 0.5)',
                    '0 0 20px rgba(255, 0, 204, 0.5)',
                  ],
                }
          }
          transition={{ duration: 1, repeat: Infinity }}
        >
          {isOverdrive && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          )}
          <span className="relative z-10 flex items-center gap-3">
            <Activity className={isOverdrive ? 'animate-pulse' : ''} />
            {isOverdrive ? 'OVERDRIVE ACTIVE' : 'ACTIVATE OVERDRIVE'}
          </span>
        </motion.button>
      </motion.div>

      {/* System Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="glass rounded-xl p-6 border border-cyber-blue/20 text-center"
      >
        <p className="text-cyber-silver font-rajdhani text-sm">
          {isOverdrive
            ? '⚡ OVERDRIVE MODE ENGAGED — MAXIMUM POWER OUTPUT'
            : status === 'OVERCHARGED'
            ? '⚠ CORE OVERCHARGED — INITIATING COOLDOWN SEQUENCE'
            : status === 'REBOOTING'
            ? '🔄 REBOOTING CORE SYSTEMS...'
            : '✓ All systems nominal. Core operating within safe parameters.'}
        </p>
      </motion.div>
    </div>
  );
};

export default PowerCore;
