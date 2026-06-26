import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import MetricCard from './MetricCard';
import AlertPanel from './AlertPanel';
import CostPanel from './CostPanel';
import { generateMetrics, instances, costData } from '../data/mockData';

export default function Dashboard({ user, onLogout }) {
  const [metrics, setMetrics] = useState(generateMetrics());
  const [filter, setFilter] = useState('all');
  const [thresholds, setThresholds] = useState({ cpu: 75, memory: 80, network: 400 });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const next = [...prev.slice(1), {
          time: new Date().toLocaleTimeString(),
          cpu: Math.floor(Math.random() * 40 + 40),
          memory: Math.floor(Math.random() * 30 + 50),
          network: Math.floor(Math.random() * 500 + 100),
        }];
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const latest = metrics[metrics.length - 1] || {};
  const filteredInstances = filter === 'all' ? instances
    : instances.filter(i => i.platform.toLowerCase().includes(filter));

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>☁️ Cloud Monitor Dashboard</h1>
          <p style={styles.sub}>Real-time Infrastructure Monitoring</p>
        </div>
        <div style={styles.userInfo}>
          <span style={styles.role}>{user.role}</span>
          <span style={styles.username}>{user.username}</span>
          <button style={styles.logout} onClick={onLogout}>Logout</button>
        </div>
      </div>

      {/* Metric Cards */}
      <div style={styles.cards}>
        <MetricCard title="CPU Usage" value={latest.cpu} unit="%" icon="🖥️"
          color="#38bdf8" alert={latest.cpu > thresholds.cpu} />
        <MetricCard title="Memory Usage" value={latest.memory} unit="%" icon="💾"
          color="#818cf8" alert={latest.memory > thresholds.memory} />
        <MetricCard title="Network I/O" value={latest.network} unit=" Mbps" icon="🌐"
          color="#34d399" alert={latest.network > thresholds.network} />
        <MetricCard title="Instances" value={instances.length} unit="" icon="⚙️"
          color="#fb923c" alert={false} />
      </div>

      {/* Charts */}
      <div style={styles.chartBox}>
        <h3 style={styles.chartTitle}>📈 Live Metrics (Last 20 readings)</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={metrics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" tick={{ fill:'#64748b', fontSize:11 }} />
            <YAxis tick={{ fill:'#64748b', fontSize:11 }} />
            <Tooltip contentStyle={{ background:'#1e293b', border:'none', color:'white' }} />
            <Legend />
            <Line type="monotone" dataKey="cpu" stroke="#38bdf8" dot={false} name="CPU %" />
            <Line type="monotone" dataKey="memory" stroke="#818cf8" dot={false} name="Memory %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Alerts + Cost */}
      <div style={styles.row}>
        <div style={{ flex: 1 }}>
          <AlertPanel metrics={metrics} thresholds={thresholds}
            setThresholds={setThresholds} role={user.role} />
        </div>
        <CostPanel costData={costData} />
      </div>

      {/* Instances Table */}
      <div style={styles.tableBox}>
        <div style={styles.tableHeader}>
          <h3 style={styles.chartTitle}>🖥️ Monitored Instances</h3>
          <select style={styles.select} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All Platforms</option>
            <option value="aws">AWS Only</option>
            <option value="azure">Azure Only</option>
          </select>
        </div>
        <table style={styles.table}>
          <thead>
            <tr>{['Instance ID','Name','Platform','Status'].map(h =>
              <th key={h} style={styles.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {filteredInstances.map(inst => (
              <tr key={inst.id}>
                <td style={styles.td}>{inst.id}</td>
                <td style={styles.td}>{inst.name}</td>
                <td style={styles.td}>{inst.platform}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.status,
                    background: inst.status === 'Running' ? '#166534' : '#92400e',
                    color: inst.status === 'Running' ? '#4ade80' : '#fbbf24' }}>
                    {inst.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: { background:'#0f172a', minHeight:'100vh', padding:'24px', color:'white', fontFamily:'sans-serif' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px' },
  title: { color:'#f8fafc', margin:0 },
  sub: { color:'#64748b', margin:'4px 0 0', fontSize:'14px' },
  userInfo: { display:'flex', alignItems:'center', gap:'12px' },
  role: { background:'#1e40af', color:'#93c5fd', padding:'4px 10px', borderRadius:'20px', fontSize:'12px' },
  username: { color:'#94a3b8', fontSize:'14px' },
  logout: { padding:'8px 16px', background:'#dc2626', color:'white', border:'none',
    borderRadius:'8px', cursor:'pointer' },
  cards: { display:'flex', gap:'16px', marginBottom:'24px', flexWrap:'wrap' },
  chartBox: { background:'#1e293b', borderRadius:'12px', padding:'20px', marginBottom:'24px' },
  chartTitle: { color:'#f8fafc', marginBottom:'16px', marginTop:0 },
  row: { display:'flex', gap:'16px', marginBottom:'24px', flexWrap:'wrap' },
  tableBox: { background:'#1e293b', borderRadius:'12px', padding:'20px' },
  tableHeader: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px' },
  select: { background:'#0f172a', color:'white', border:'1px solid #334155',
    padding:'8px 12px', borderRadius:'8px' },
  table: { width:'100%', borderCollapse:'collapse' },
  th: { color:'#64748b', padding:'10px 14px', textAlign:'left',
    borderBottom:'1px solid #334155', fontSize:'13px' },
  td: { padding:'12px 14px', borderBottom:'1px solid #1e293b', color:'#e2e8f0', fontSize:'14px' },
  status: { padding:'4px 10px', borderRadius:'20px', fontSize:'12px', fontWeight:'bold' },
};