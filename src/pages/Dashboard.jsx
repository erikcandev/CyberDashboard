import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import OverviewCard from '../components/OverviewCard';
import { LineChartCard, BarChartCard, PieChartCard } from '../components/ChartCard';
import LogsPanel from '../components/LogsPanel';
import ControlPanel from '../components/ControlPanel';
import SystemsPanel from '../components/SystemsPanel';
import ControlPanelPage from '../components/ControlPanelPage';
import LogsPanelPage from '../components/LogsPanelPage';
import PowerCore from '../components/PowerCore';
import Background from '../components/Background';
import {
  overviewStats,
  performanceData,
  resourceUsageData,
  energyDistributionData,
  initialLogs,
  controlActions,
  systemsData,
  controlDefaults,
  logMessages,
  powerCoreData,
} from '../data/mockData';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [logs, setLogs] = useState(initialLogs);

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;
  };

  const generateRandomLog = () => {
    const messages = [
      { message: 'Conexão estabelecida com sucesso', status: 'success' },
      { message: 'Backup automático concluído', status: 'success' },
      { message: 'Atualização de firmware disponível', status: 'warning' },
      { message: 'CPU operando acima de 85%', status: 'warning' },
      { message: 'Tentativa de acesso não autorizado bloqueada', status: 'error' },
      { message: 'Sincronização de dados em andamento', status: 'success' },
      { message: 'Temperatura do sistema normal', status: 'success' },
      { message: 'Latência de rede detectada', status: 'warning' },
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    return {
      id: Date.now(),
      time: getCurrentTime(),
      ...randomMessage,
    };
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = generateRandomLog();
      setLogs((prevLogs) => [...prevLogs.slice(-9), newLog]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleActionClick = (action) => {
    const actionMessages = {
      protocol: { message: 'Protocolo ativado com sucesso', status: 'success' },
      scan: { message: 'Scan de rede iniciado', status: 'success' },
      restart: { message: 'Reiniciando núcleo do sistema...', status: 'warning' },
      energy: { message: 'Energia liberada - Boost ativado', status: 'success' },
    };

    const newLog = {
      id: Date.now(),
      time: getCurrentTime(),
      ...actionMessages[action.action],
    };

    setLogs((prevLogs) => [...prevLogs, newLog]);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <motion.main
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="p-6 space-y-8"
          >
            {/* Overview Cards */}
            <section>
              <h2 className="text-2xl font-orbitron font-bold text-cyber-silver mb-6">
                OVERVIEW
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {overviewStats.map((stat, index) => (
                  <OverviewCard
                    key={stat.id}
                    title={stat.title}
                    value={stat.value}
                    suffix={stat.suffix}
                    color={stat.color}
                    trend={stat.trend}
                    delay={index * 0.1}
                  />
                ))}
              </div>
            </section>

            {/* Control & Logs Section */}
            <section>
              <h2 className="text-2xl font-orbitron font-bold text-cyber-silver mb-6">
                CONTROLE E MONITORAMENTO
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ControlPanel
                  actions={controlActions}
                  onActionClick={handleActionClick}
                  delay={0.5}
                />
                <LogsPanel logs={logs} delay={0.6} />
              </div>
            </section>
          </motion.main>
        );
      case 'analytics':
        return (
          <motion.main
            key="analytics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="p-6 space-y-8"
          >
            {/* Analytics Header */}
            <section>
              <h2 className="text-3xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple mb-2">
                ANALYTICS DASHBOARD
              </h2>
              <p className="text-cyber-silver font-rajdhani">
                Análise detalhada de performance e recursos do sistema
              </p>
            </section>

            {/* Charts Section */}
            <section>
              <h2 className="text-2xl font-orbitron font-bold text-cyber-silver mb-6">
                PERFORMANCE & RECURSOS
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LineChartCard
                  title="PERFORMANCE SEMANAL"
                  data={performanceData}
                  delay={0.1}
                />
                <BarChartCard
                  title="USO DE RECURSOS"
                  data={resourceUsageData}
                  delay={0.2}
                />
              </div>
            </section>

            {/* Energy Distribution */}
            <section>
              <h2 className="text-2xl font-orbitron font-bold text-cyber-silver mb-6">
                DISTRIBUIÇÃO DE ENERGIA
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PieChartCard
                  title="DISTRIBUIÇÃO ATUAL"
                  data={energyDistributionData}
                  delay={0.3}
                />
                <div className="glass rounded-xl p-6 border border-cyber-purple/20">
                  <h3 className="text-xl font-orbitron font-semibold text-cyber-purple mb-4">
                    Estatísticas de Energia
                  </h3>
                  <div className="space-y-4">
                    {energyDistributionData.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-cyber-silver font-rajdhani">
                            {item.name}
                          </span>
                        </div>
                        <span
                          className="text-xl font-orbitron font-bold"
                          style={{ color: item.color }}
                        >
                          {item.value}%
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </motion.main>
        );
      case 'systems':
        return (
          <motion.main
            key="systems"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="p-6"
          >
            <SystemsPanel systems={systemsData} />
          </motion.main>
        );
      case 'control':
        return (
          <motion.main
            key="control"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="p-6"
          >
            <ControlPanelPage defaults={controlDefaults} />
          </motion.main>
        );
      case 'logs':
        return (
          <motion.main
            key="logs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="p-6"
          >
            <LogsPanelPage logMessages={logMessages} />
          </motion.main>
        );
      case 'power':
        return (
          <motion.main
            key="power"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="p-6"
          >
            <PowerCore initialData={powerCoreData} />
          </motion.main>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative">
      <Background />

      <div className="relative z-10">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

        <div className="ml-20 lg:ml-64">
          <Header />

          <AnimatePresence mode="wait">
            {renderSection()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
