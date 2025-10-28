import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass border border-cyber-blue/30 rounded-lg p-3">
        <p className="text-cyber-blue font-rajdhani font-semibold">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-cyber-silver text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const LineChartCard = ({ title, data, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="glass rounded-xl p-6 border border-cyber-blue/20"
    >
      <h3 className="text-xl font-orbitron font-semibold text-cyber-blue mb-6 glow-text">
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="name"
            stroke="#C0C0C0"
            style={{ fontFamily: 'Rajdhani', fontSize: '12px' }}
          />
          <YAxis stroke="#C0C0C0" style={{ fontFamily: 'Rajdhani', fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontFamily: 'Rajdhani' }} />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#00FFFF"
            strokeWidth={3}
            dot={{ fill: '#00FFFF', r: 5 }}
            activeDot={{ r: 8, fill: '#00FFFF', stroke: '#00FFFF', strokeWidth: 2 }}
            animationDuration={1500}
          />
          <Line
            type="monotone"
            dataKey="capacity"
            stroke="#8A2BE2"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export const BarChartCard = ({ title, data, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="glass rounded-xl p-6 border border-cyber-purple/20"
    >
      <h3 className="text-xl font-orbitron font-semibold text-cyber-purple mb-6 glow-text">
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="name"
            stroke="#C0C0C0"
            style={{ fontFamily: 'Rajdhani', fontSize: '12px' }}
          />
          <YAxis stroke="#C0C0C0" style={{ fontFamily: 'Rajdhani', fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="usage" animationDuration={1500} radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export const PieChartCard = ({ title, data, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="glass rounded-xl p-6 border border-cyber-pink/20"
    >
      <h3 className="text-xl font-orbitron font-semibold text-cyber-pink mb-6 glow-text">
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            animationDuration={1500}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
};
