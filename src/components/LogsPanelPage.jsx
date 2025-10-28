import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Terminal, Trash2, Download, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const logTypeConfig = {
  info: {
    icon: Info,
    color: '#00FFFF',
    label: 'INFO',
  },
  warning: {
    icon: AlertTriangle,
    color: '#FFD700',
    label: 'WARN',
  },
  alert: {
    icon: AlertCircle,
    color: '#F87171',
    label: 'ALERT',
  },
};

const LogEntry = ({ log, delay }) => {
  const config = logTypeConfig[log.type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay, duration: 0.3 }}
      className="flex items-start gap-3 py-2 px-3 hover:bg-white/5 rounded transition-colors font-mono text-sm"
    >
      <span className="text-cyber-silver font-rajdhani" style={{ minWidth: '60px' }}>
        [{log.time}]
      </span>
      <motion.div
        className="flex items-center gap-2 font-rajdhani font-semibold"
        style={{ color: config.color, minWidth: '70px' }}
        animate={{
          textShadow: [
            `0 0 5px ${config.color}`,
            `0 0 10px ${config.color}`,
            `0 0 5px ${config.color}`,
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Icon className="w-3 h-3" />
        {config.label}
      </motion.div>
      <span className="flex-1 text-cyber-silver font-rajdhani">{log.message}</span>
      <motion.div
        className="w-1.5 h-1.5 rounded-full mt-1.5"
        style={{ backgroundColor: config.color }}
        animate={{
          boxShadow: [
            `0 0 3px ${config.color}`,
            `0 0 8px ${config.color}`,
            `0 0 3px ${config.color}`,
          ],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.div>
  );
};

const LogsPanelPage = ({ logMessages }) => {
  const [logs, setLogs] = useState([]);
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [audioEnabled] = useState(false); // Keep for future implementation

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
  };

  const generateLog = () => {
    const types = ['info', 'warning', 'alert'];
    const weights = [0.7, 0.2, 0.1]; // 70% info, 20% warning, 10% alert

    const random = Math.random();
    let type = 'info';
    let sum = 0;
    for (let i = 0; i < weights.length; i++) {
      sum += weights[i];
      if (random <= sum) {
        type = types[i];
        break;
      }
    }

    const messages = logMessages[type];
    const message = messages[Math.floor(Math.random() * messages.length)];

    return {
      id: Date.now(),
      time: getCurrentTime(),
      type,
      message,
    };
  };

  useEffect(() => {
    // Initialize with some logs
    const initialLogs = Array.from({ length: 5 }, () => generateLog());
    setLogs(initialLogs);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const newLog = generateLog();
      setLogs((prev) => [...prev.slice(-49), newLog]); // Keep last 50 logs

      // Play beep sound (optional - requires audio implementation)
      if (audioEnabled) {
        // playBeep();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, audioEnabled]);

  useEffect(() => {
    if (scrollRef.current && !isPaused) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, isPaused]);

  const handleClearLogs = () => {
    setLogs([]);
  };

  const handleDownloadLogs = () => {
    const logText = logs
      .map((log) => `[${log.time}] [${log.type.toUpperCase()}] ${log.message}`)
      .join('\n');

    const blob = new Blob([logText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neonpulse-logs-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const logCounts = {
    info: logs.filter((l) => l.type === 'info').length,
    warning: logs.filter((l) => l.type === 'warning').length,
    alert: logs.filter((l) => l.type === 'alert').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple mb-2">
            SYSTEM LOGS
          </h1>
          <p className="text-cyber-silver font-rajdhani">
            Real-time system event monitoring
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <motion.button
            onClick={() => setIsPaused(!isPaused)}
            className={`px-4 py-2 rounded-lg font-rajdhani font-semibold border transition-all ${
              isPaused
                ? 'bg-cyber-blue/20 border-cyber-blue text-cyber-blue'
                : 'glass border-white/20 text-cyber-silver'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isPaused ? 'RESUME' : 'PAUSE'}
          </motion.button>
          <motion.button
            onClick={handleClearLogs}
            className="px-4 py-2 rounded-lg font-rajdhani font-semibold glass border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Trash2 className="w-4 h-4" />
            CLEAR
          </motion.button>
          <motion.button
            onClick={handleDownloadLogs}
            className="px-4 py-2 rounded-lg font-rajdhani font-semibold glass border border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/10 transition-all flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-4 h-4" />
            DOWNLOAD
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(logCounts).map(([type, count], index) => {
          const config = logTypeConfig[type];
          return (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-lg p-4 border"
              style={{ borderColor: `${config.color}30` }}
            >
              <div className="flex items-center gap-3">
                <config.icon className="w-5 h-5" style={{ color: config.color }} />
                <div className="flex-1">
                  <p className="text-xs text-cyber-silver font-rajdhani uppercase">
                    {config.label}
                  </p>
                  <motion.p
                    className="text-2xl font-orbitron font-bold"
                    style={{ color: config.color }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {count}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Terminal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-xl border border-cyber-blue/20 overflow-hidden"
      >
        {/* Terminal Header */}
        <div className="bg-cyber-dark/50 p-4 border-b border-cyber-blue/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyber-blue" />
            <h3 className="text-sm font-orbitron font-semibold text-cyber-blue">
              TERMINAL INTERFACE
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{
                boxShadow: [
                  '0 0 5px #4ADE80',
                  '0 0 15px #4ADE80',
                  '0 0 5px #4ADE80',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs font-rajdhani text-green-400 font-semibold">
              {isPaused ? 'PAUSED' : 'ACTIVE'}
            </span>
          </div>
        </div>

        {/* Logs Container */}
        <div
          ref={scrollRef}
          className="h-[500px] overflow-y-auto p-4 bg-cyber-dark/30"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(0, 255, 255, 0.3) rgba(10, 10, 15, 0.5)',
          }}
        >
          {logs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex items-center justify-center"
            >
              <p className="text-cyber-silver font-rajdhani text-sm">
                No logs available. Waiting for system events...
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {logs.map((log, index) => (
                <LogEntry key={log.id} log={log} delay={0} />
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Terminal Footer */}
        <motion.div
          className="bg-cyber-dark/50 p-3 border-t border-cyber-blue/20 flex items-center justify-between"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs text-cyber-silver font-rajdhani">
            Monitoring {logs.length} events
          </span>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-cyber-blue animate-pulse" />
            <span className="text-xs text-cyber-blue font-rajdhani font-semibold">
              STREAM ACTIVE
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LogsPanelPage;
