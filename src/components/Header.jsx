import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline((prev) => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="glass border-b border-cyber-blue/20 p-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Title Section */}
        <div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl lg:text-4xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink glow-text"
          >
            NEONPULSE CONTROL CENTER
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '100%' }}
            transition={{ delay: 0.6, duration: 2 }}
            className="text-cyber-silver font-rajdhani mt-2 overflow-hidden whitespace-nowrap"
          >
            SYNCHRONIZING NETWORK DATA...
          </motion.p>
        </div>

        {/* Status Section */}
        <div className="flex items-center gap-6">
          {/* Time */}
          <div className="text-right">
            <motion.div
              className="text-2xl font-orbitron font-bold text-cyber-blue"
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {formatTime(currentTime)}
            </motion.div>
            <div className="text-sm text-cyber-silver font-rajdhani">
              {formatDate(currentTime)}
            </div>
          </div>

          {/* Status Indicator */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
          >
            <motion.div
              className={`w-3 h-3 rounded-full ${
                isOnline ? 'bg-green-400' : 'bg-red-400'
              }`}
              animate={{
                boxShadow: isOnline
                  ? [
                      '0 0 10px rgba(74, 222, 128, 0.5)',
                      '0 0 20px rgba(74, 222, 128, 0.8)',
                      '0 0 10px rgba(74, 222, 128, 0.5)',
                    ]
                  : [
                      '0 0 10px rgba(248, 113, 113, 0.5)',
                      '0 0 20px rgba(248, 113, 113, 0.8)',
                      '0 0 10px rgba(248, 113, 113, 0.5)',
                    ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sm font-rajdhani font-medium text-cyber-silver">
              {isOnline ? 'ONLINE' : 'SYNCING'}
            </span>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
