'use client';
import React, { useEffect, useRef } from 'react';
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, BarController, BarElement, Legend, Tooltip } from 'chart.js';
import { UnifiedRecord } from '@/lib/models';
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, BarController, BarElement, Legend, Tooltip);

export default function DashboardCharts({ records }: { records: UnifiedRecord[] }) {
  const ref1 = useRef<HTMLCanvasElement>(null);
  const ref2 = useRef<HTMLCanvasElement>(null);
  const ref3 = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const labels = Array.from({length: 12}).map((_,i)=> new Date(new Date().getFullYear(), i, 1).toLocaleString(undefined,{month:'short'}));
    const completedByMonth = new Array(12).fill(0);
    const byCompany = { OMAN_OIL:0, NAMA:0 };
    let totalDur = 0, durCount = 0;

    for (const r of records) {
      if (r.status === 'Completed' && r.endDate) {
        const m = new Date(r.endDate).getMonth();
        completedByMonth[m]++;
      }
      if (r.company === 'OMAN_OIL') byCompany.OMAN_OIL++;
      if (r.company === 'NAMA') byCompany.NAMA++;
      if (r.refType === 'WNSC' && r.durationDays) { totalDur += r.durationDays; durCount++; }
    }
    const avgDur = durCount ? +(totalDur / durCount).toFixed(2) : 0;

    const c1 = new Chart(ref1.current!, {
      type: 'bar',
      data: { labels, datasets: [{ label: 'Completed over time', data: completedByMonth }]},
      options: { responsive: true, animation: { duration: 400 } }
    });
    const c2 = new Chart(ref2.current!, {
      type: 'bar',
      data: { labels: ['OMAN_OIL','NAMA'], datasets: [{ label: 'By company', data: [byCompany.OMAN_OIL, byCompany.NAMA] }]},
      options: { responsive: true, animation: { duration: 400 } }
    });
    const c3 = new Chart(ref3.current!, {
      type: 'bar',
      data: { labels: ['Avg WNSC duration (days)'], datasets: [{ label: 'Avg', data: [avgDur] }]},
      options: { responsive: true, animation: { duration: 400 } }
    });

    return () => { c1.destroy(); c2.destroy(); c3.destroy(); };
  }, [records]);

  return (
    <div className="grid cols-3" style={{ gap: 16 }}>
      <div className="card"><canvas ref={ref1} aria-label="Completed over time" /></div>
      <div className="card"><canvas ref={ref2} aria-label="Breakdown by company" /></div>
      <div className="card"><canvas ref={ref3} aria-label="Average WNSC duration" /></div>
    </div>
  );
}
