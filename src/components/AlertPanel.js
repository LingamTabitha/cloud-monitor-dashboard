import React, { useState } from 'react';

export default function AlertPanel({ metrics, thresholds, setThresholds, role }) {
  const latest = metrics[metrics.length - 1] || {};
  const alerts = [
    latest.cpu > thresholds.cpu && `CPU at ${latest.cpu}% exceeds threshold of ${thresholds.cpu}%`,
    latest.memory > thresholds.memory && `Memory at ${latest.memory}% exceeds threshold of ${thresholds.memory}%`,
    latest.network > thresholds.network && `Network at ${latest.network} Mbps exceeds threshold of ${thresholds.network} Mbps`,
  ].filter(Boolean);

  return (
    <div style={styles.panel}>
      <h3 style={styles.heading}>🔔 Alerts & Thresholds</h3>
      {role === 'Admin' && (
        <div style={styles.controls}>
          {['cpu', 'memory', 'network'].map(key => (
            <label key={key} style={styles.label}>
              {key.toUpperCase()} Threshold:
              <input type="number" style={styles.input} value={thresholds[key]}
                onChange={e => setThresholds(t => ({ ...t, [key]: +e.target.value }))} />
            </label>
          ))}
        </div>
      )}
      {alerts.length === 0
        ? <p style={styles.ok}>✅ All metrics within normal range</p>
        : alerts.map((a, i) => <div key={i} style={styles.alert}>⚠️ {a}</div>)
      }
    </div>
  );
}

const styles = {
  panel: { background:'#1e293b', borderRadius:'12px', padding:'20px' },
  heading: { color:'#f8fafc', marginBottom:'14px' },
  controls: { display:'flex', gap:'16px', flexWrap:'wrap', marginBottom:'14px' },
  label: { color:'#94a3b8', fontSize:'13px', display:'flex', flexDirection:'column', gap:'4px' },
  input: { padding:'6px 10px', borderRadius:'6px', border:'1px solid #334155',
    background:'#0f172a', color:'white', width:'80px' },
  alert: { background:'#450a0a', color:'#fca5a5', padding:'10px 14px',
    borderRadius:'8px', marginBottom:'8px', fontSize:'13px' },
  ok: { color:'#4ade80', fontSize:'13px' },
};