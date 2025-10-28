import { motion } from 'framer-motion';
import { useState } from 'react';
import { Sliders, Zap, Cpu, Fan, Shield, RotateCcw } from 'lucide-react';

const SliderControl = ({ label, value, onChange, color, icon: Icon, delay }) => {
  const percentage = value;
  const barCount = 20;
  const activeBars = Math.floor((percentage / 100) * barCount);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass rounded-xl p-6 border border-white/10"
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
          animate={{
            boxShadow: [
              `0 0 10px ${color}30`,
              `0 0 20px ${color}50`,
              `0 0 10px ${color}30`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </motion.div>
        <div className="flex-1">
          <h3 className="text-lg font-orbitron font-semibold" style={{ color }}>
            {label}
          </h3>
          <p className="text-xs text-cyber-silver font-rajdhani">
            Current: {value}%
          </p>
        </div>
        <motion.span
          className="text-3xl font-orbitron font-bold"
          style={{ color }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {value}
        </motion.span>
      </div>

      {/* Custom Slider */}
      <div className="space-y-3">
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, ${color} 0%, ${color} ${value}%, rgba(255,255,255,0.1) ${value}%, rgba(255,255,255,0.1) 100%)`,
          }}
        />

        {/* Plasma Bars Visualization */}
        <div className="flex gap-1 h-12">
          {[...Array(barCount)].map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded"
              style={{
                backgroundColor: i < activeBars ? color : 'rgba(255,255,255,0.05)',
                opacity: i < activeBars ? 1 : 0.3,
              }}
              animate={
                i < activeBars
                  ? {
                      scaleY: [0.6, 1, 0.6],
                      boxShadow: [
                        `0 0 5px ${color}40`,
                        `0 0 15px ${color}80`,
                        `0 0 5px ${color}40`,
                      ],
                    }
                  : {}
              }
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.05,
              }}
            />
          ))}
        </div>

        {/* Status Labels */}
        <div className="flex justify-between text-xs font-rajdhani text-cyber-silver">
          <span className={value < 30 ? 'text-red-400' : ''}>
            {value < 30 ? 'LOW' : value < 70 ? 'NORMAL' : 'HIGH'}
          </span>
          <span>{value > 85 ? '⚠ CRITICAL' : 'OPERATIONAL'}</span>
        </div>
      </div>
    </motion.div>
  );
};

const ControlPanelPage = ({ defaults }) => {
  const [energyFlow, setEnergyFlow] = useState(defaults.energyFlow);
  const [cpuOverclock, setCpuOverclock] = useState(defaults.cpuOverclock);
  const [coolingSystem, setCoolingSystem] = useState(defaults.coolingSystem);
  const [shieldModulation, setShieldModulation] = useState(defaults.shieldModulation);
  const [isStabilizing, setIsStabilizing] = useState(false);

  const handleStabilize = () => {
    setIsStabilizing(true);

    // Animate all sliders back to 70%
    const targetValue = 70;
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const stabilizeInterval = setInterval(() => {
      step++;
      const progress = step / steps;

      setEnergyFlow((prev) => prev + (targetValue - prev) * 0.1);
      setCpuOverclock((prev) => prev + (targetValue - prev) * 0.1);
      setCoolingSystem((prev) => prev + (targetValue - prev) * 0.1);
      setShieldModulation((prev) => prev + (targetValue - prev) * 0.1);

      if (step >= steps) {
        clearInterval(stabilizeInterval);
        setEnergyFlow(targetValue);
        setCpuOverclock(targetValue);
        setCoolingSystem(targetValue);
        setShieldModulation(targetValue);
        setIsStabilizing(false);
      }
    }, interval);
  };

  const averageValue = Math.round(
    (energyFlow + cpuOverclock + coolingSystem + shieldModulation) / 4
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-pink mb-2">
            SYSTEM CONTROL
          </h1>
          <p className="text-cyber-silver font-rajdhani">
            Adjust system parameters and performance
          </p>
        </div>

        {/* Status Indicator */}
        <motion.div
          className="glass rounded-lg px-4 py-2 border border-cyber-blue/30"
          animate={{
            boxShadow: [
              '0 0 10px rgba(0, 255, 255, 0.3)',
              '0 0 20px rgba(0, 255, 255, 0.5)',
              '0 0 10px rgba(0, 255, 255, 0.3)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-cyber-blue"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-sm font-rajdhani font-semibold text-cyber-blue">
              SYSTEM CONTROL ACTIVE
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* System Overview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-xl p-6 border border-cyber-blue/20"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-rajdhani text-cyber-silver uppercase tracking-wide mb-1">
              Overall System Performance
            </h3>
            <div className="flex items-end gap-2">
              <motion.span
                className="text-5xl font-orbitron font-bold text-cyber-blue"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {averageValue}
              </motion.span>
              <span className="text-2xl text-cyber-silver font-orbitron mb-2">%</span>
            </div>
          </div>

          <motion.button
            onClick={handleStabilize}
            disabled={isStabilizing}
            className="px-6 py-3 rounded-lg font-orbitron font-semibold bg-gradient-to-r from-cyber-blue to-cyber-purple text-cyber-dark flex items-center gap-2 disabled:opacity-50"
            whileHover={{ scale: isStabilizing ? 1 : 1.05 }}
            whileTap={{ scale: isStabilizing ? 1 : 0.95 }}
            animate={
              isStabilizing
                ? {
                    boxShadow: [
                      '0 0 20px rgba(0, 255, 255, 0.5)',
                      '0 0 40px rgba(138, 43, 226, 0.5)',
                      '0 0 20px rgba(0, 255, 255, 0.5)',
                    ],
                  }
                : {}
            }
            transition={{ duration: 1, repeat: isStabilizing ? Infinity : 0 }}
          >
            <RotateCcw className={`w-5 h-5 ${isStabilizing ? 'animate-spin' : ''}`} />
            {isStabilizing ? 'STABILIZING...' : 'STABILIZE SYSTEM'}
          </motion.button>
        </div>
      </motion.div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SliderControl
          label="Energy Flow"
          value={Math.round(energyFlow)}
          onChange={setEnergyFlow}
          color="#FFD700"
          icon={Zap}
          delay={0.1}
        />
        <SliderControl
          label="CPU Overclock"
          value={Math.round(cpuOverclock)}
          onChange={setCpuOverclock}
          color="#00FFFF"
          icon={Cpu}
          delay={0.2}
        />
        <SliderControl
          label="Cooling System"
          value={Math.round(coolingSystem)}
          onChange={setCoolingSystem}
          color="#4ADE80"
          icon={Fan}
          delay={0.3}
        />
        <SliderControl
          label="Shield Modulation"
          value={Math.round(shieldModulation)}
          onChange={setShieldModulation}
          color="#8A2BE2"
          icon={Shield}
          delay={0.4}
        />
      </div>

      {/* Warning Message */}
      {(energyFlow > 90 || cpuOverclock > 90 || coolingSystem < 40 || shieldModulation < 40) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4 border border-red-500/30 bg-red-500/10"
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Sliders className="w-5 h-5 text-red-400" />
            </motion.div>
            <div>
              <h4 className="text-red-400 font-rajdhani font-semibold text-sm">
                ⚠ System Warning
              </h4>
              <p className="text-red-200/80 font-rajdhani text-sm">
                Critical parameters detected. Consider stabilizing the system to prevent damage.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ControlPanelPage;
