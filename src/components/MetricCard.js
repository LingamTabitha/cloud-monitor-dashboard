import React from 'react';

export default function MetricCard({ title, value, unit, icon, color, alert }) {
  return (
    <div style={{ ...styles.card, borderColor: alert ? '#ef4444' : '#334155' }}>
      <div style={styles.top}>
        <span style={styles.icon}>{icon}</span>
        <span style={{ ...styles.badge, background: alert ? '#ef4444' : '#22c55e' }}>
          {alert ? '⚠ Alert' : '✓ Normal'}
        </span>
      </div>
      <div style={{ ...styles.value, color }}>{value}<span style={styles.unit}>{unit}</span></div>
      <div style={styles.title}>{title}</div>
    </div>
  );
}

const styles = {
  card: { background:'#1e293b', borderRadius:'12px', padding:'20px',
    border:'2px solid', minWidth:'160px', flex:'1' },
  top: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'12px' },
  icon: { fontSize:'24px' },
  badge: { fontSize:'11px', padding:'3px 8px', borderRadius:'20px', color:'white' },
  value: { fontSize:'36px', fontWeight:'bold' },
  unit: { fontSize:'16px', marginLeft:'4px', color:'#94a3b8' },
  title: { color:'#94a3b8', fontSize:'13px', marginTop:'4px' },
};