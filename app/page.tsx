'use client';
import React, { useEffect, useState } from 'react';
import { seedIfEmpty } from '@/lib/seed';
import { db } from '@/lib/db';
import { UnifiedRecord } from '@/lib/models';
import RecordForm from '@/components/RecordForm';
import RecordList from '@/components/RecordList';
import Toolbar from '@/components/Toolbar';
import DashboardCharts from '@/components/DashboardCharts';
import { exportCSV, exportMonthlyPDF } from '@/lib/export';

export default function Page() {
  const [records, setRecords] = useState<UnifiedRecord[]>([]);
  const [editing, setEditing] = useState<UnifiedRecord|null>(null);
  const [context, setContext] = useState<'OMAN_OIL'|'NAMA'>('OMAN_OIL');

  useEffect(() => {
    (async () => {
      await seedIfEmpty();
      setRecords(await db.records.toArray());
      if ('serviceWorker' in navigator) {
        // manual registration is handled by next-pwa injection
        // But we can listen for controllerchange to notify updates if desired
      }
    })();
  }, []);

  async function refresh() { setRecords(await db.records.toArray()); }

  return (
    <main className="container">
      <div className={context==='OMAN_OIL' ? 'card surface-oman' : 'card surface-nama'} style={{ marginBottom: 16 }}>
        <div className="parallax">
          <div className="layer">
            <h1>{context==='OMAN_OIL' ? 'Oman Oil — Work Orders' : 'NAMA — WNSC'}</h1>
            <p>{context==='OMAN_OIL' ? 'Apple-like gradient shift, parallax, spring transitions.' : 'Red gradients + white theme.'}</p>
            <div style={{ display:'flex', gap:12, marginTop: 8 }}>
              <button className="concave" data-theme="oman" onClick={()=>setContext('OMAN_OIL')}>Oman Oil</button>
              <button className="concave" data-theme="nama" onClick={()=>setContext('NAMA')}>NAMA</button>
            </div>
          </div>
        </div>
      </div>

      <Toolbar
        onNew={() => setEditing({ id: '', company: context, refType: context==='OMAN_OIL'?'WO':'WNSC', refNumber: '', status: 'Open', photosBefore: [], photosAfter: [], tags: [], createdAt: Date.now(), updatedAt: Date.now()})}
        onExportCSV={() => exportCSV(records)}
        onExportPDF={() => exportMonthlyPDF(records, new Date().toISOString())}
      />

      {editing && <div style={{ marginTop: 16 }}><RecordForm editing={editing.id ? editing : null} onSaved={async () => { setEditing(null); await refresh(); }} /></div>}

      <div style={{ marginTop: 16 }}><RecordList onEdit={setEditing} /></div>

      <div style={{ marginTop: 16 }}><DashboardCharts records={records} /></div>
    </main>
  );
}
