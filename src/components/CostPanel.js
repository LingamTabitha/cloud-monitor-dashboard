import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#38bdf8','#818cf8','#34d399','#fb923c','#f472b6'];

export default function CostPanel({ costData }) {
  const total = costData.reduce((s, d) => s + d.cost, 0);
  return (
    <div style={styles.panel}>
      <h3 style={styles.heading}>💰 Cost Estimation</h3>
      <p style={styles.total}>Total Monthly Cost: <strong style={{color:'#38bdf8'}}>${total.toFixed(2)}</strong></p>
      <PieChart width={300} height={220}>
        <Pie data={costData} dataKey="cost" nameKey="service" cx="50%" cy="50%" outerRadius={80}>
          {costData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip formatter={v => `$${v}`} />
        <Legend />
      </PieChart>
    </div>
  );
}

const styles = {
  panel: { background:'#1e293b', borderRadius:'12px', padding:'20px' },
  heading: { color:'#f8fafc', marginBottom:'10px' },
  total: { color:'#94a3b8', marginBottom:'10px', fontSize:'14px' },
};