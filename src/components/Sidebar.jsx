import { motion } from 'framer-motion';
import { Home, BarChart3, Settings, Monitor, ScrollText, Zap } from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { id: 1, name: 'Overview', icon: Home },
  { id: 2, name: 'Analytics', icon: BarChart3 },
  { id: 3, name: 'Systems', icon: Monitor },
  { id: 4, name: 'Control', icon: Settings },
  { id: 5, name: 'Logs', icon: ScrollText },
];

const Sidebar = ({ activeSection, onSectionChange }) => {
  const [isPowerActive, setIsPowerActive] = useState(true);

  const handlePowerCoreClick = () => {
    setIsPowerActive(!isPowerActive);
    onSectionChange('power');
  };

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed left-0 top-0 h-screen w-20 lg:w-64 glass border-r border-cyber-blue/20 z-50 flex flex-col"
    >
      {/* Logo */}
      <motion.div
        className="p-6 border-b border-cyber-blue/20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
      >
        <div className="flex items-center justify-center lg:justify-start gap-3">
          <motion.div
            animate={{
              rotate: 360,
              boxShadow: [
                '0 0 20px rgba(0, 255, 255, 0.5)',
                '0 0 40px rgba(138, 43, 226, 0.5)',
                '0 0 20px rgba(255, 0, 204, 0.5)',
                '0 0 40px rgba(0, 255, 255, 0.5)',
              ],
            }}
            transition={{
              rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
              boxShadow: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-blue via-cyber-purple to-cyber-pink flex items-center justify-center"
          >
            <Zap className="w-6 h-6 text-cyber-dark" />
          </motion.div>
          <h1 className="hidden lg:block text-xl font-orbitron font-bold text-cyber-blue glow-text">
            NEONPULSE
          </h1>
        </div>
      </motion.div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.id}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 * index }}
            onClick={() => onSectionChange(item.name.toLowerCase())}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 group relative overflow-hidden ${
              activeSection === item.name.toLowerCase()
                ? 'bg-cyber-blue/10 border border-cyber-blue/50'
                : 'hover:bg-white/5'
            }`}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            {activeSection === item.name.toLowerCase() && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyber-blue to-cyber-purple"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <item.icon
              className={`w-5 h-5 transition-all ${
                activeSection === item.name.toLowerCase()
                  ? 'text-cyber-blue drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]'
                  : 'text-cyber-silver group-hover:text-cyber-blue'
              }`}
            />
            <span
              className={`hidden lg:block font-rajdhani font-medium ${
                activeSection === item.name.toLowerCase() ? 'text-cyber-blue' : 'text-cyber-silver group-hover:text-white'
              }`}
            >
              {item.name}
            </span>
          </motion.button>
        ))}
      </nav>

      {/* Power Core Button */}
      <motion.div
        className="p-4 border-t border-cyber-blue/20"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <motion.button
          onClick={handlePowerCoreClick}
          className={`w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg font-orbitron font-semibold transition-all ${
            activeSection === 'power'
              ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-cyber-dark'
              : 'bg-white/5 text-cyber-silver'
          }`}
          animate={{
            boxShadow: activeSection === 'power'
              ? [
                  '0 0 20px rgba(0, 255, 255, 0.5)',
                  '0 0 30px rgba(138, 43, 226, 0.5)',
                  '0 0 20px rgba(0, 255, 255, 0.5)',
                ]
              : '0 0 0px rgba(0, 255, 255, 0)',
          }}
          transition={{
            boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Zap className="w-5 h-5" />
          <span className="hidden lg:block">POWER CORE</span>
        </motion.button>
      </motion.div>
    </motion.aside>
  );
};

export default Sidebar;
