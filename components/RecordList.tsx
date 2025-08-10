'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { db } from '@/lib/db';
import { UnifiedRecord, Status } from '@/lib/models';
import StatusChip from './StatusChip';
import ConcaveBevelButton from './ConcaveBevelButton';

export default function RecordList({ onEdit }: { onEdit: (r: UnifiedRecord) => void }) {
  const [records, setRecords] = useState<UnifiedRecord[]>([]);
  const [company, setCompany] = useState<'ALL'|'OMAN_OIL'|'NAMA'>('ALL');
  const [status, setStatus] = useState<'ALL'|Status>('ALL');
  const [monochrome, setMonochrome] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try { return localStorage.getItem('chip-mono') === '1'; } catch { return false; }
  });
  const [q, setQ] = useState('');

  useEffect(() => { (async () => setRecords(await db.records.toArray()))() }, []);

  const out = useMemo(() => {
    return records.filter(r => (company==='ALL'||r.company===company) && (status==='ALL'||r.status===status) && (!q || r.refNumber.toLowerCase().includes(q.toLowerCase()) || (r.title??'').toLowerCase().includes(q.toLowerCase())));
  }, [records, company, status, q]);

  async function remove(id: string) {
    await db.records.delete(id); setRecords(await db.records.toArray());
  }

  return (
    <div className="card">
      <div style={{ display:'flex', gap:12, alignItems:'center', justifyContent:'space-between' }}>
        <h2>Records</h2>
        <div className="toggle">
          <input id="mono" type="checkbox" checked={monochrome} onChange={e => { setMonochrome(e.target.checked); if (typeof window !== 'undefined') localStorage.setItem('chip-mono', e.target.checked ? '1':'0'); }} />
          <label htmlFor="mono">Monochrome chips</label>
        </div>
      </div>
      <div className="grid cols-3" style={{ marginTop: 12 }}>
        <div>
          <label>Company</label>
          <select value={company} onChange={e=>setCompany(e.target.value as any)}>
            <option value="ALL">All</option>
            <option value="OMAN_OIL">OMAN_OIL</option>
            <option value="NAMA">NAMA</option>
          </select>
        </div>
        <div>
          <label>Status</label>
          <select value={status} onChange={e=>setStatus(e.target.value as any)}>
            <option value="ALL">All</option>
            <option>Open</option><option>WaitForApproval</option><option>Approved</option><option>Completed</option>
          </select>
        </div>
        <div>
          <label>Search</label>
          <input placeholder="Search ref/title..." value={q} onChange={e=>setQ(e.target.value)} />
        </div>
      </div>
      <div style={{ overflowX:'auto', marginTop:12 }}>
        <table className="table">
          <thead><tr>
            <th>Company</th><th>Type</th><th>Ref</th><th>Title</th><th>Status</th><th>Start</th><th>End</th><th>Dur</th><th></th>
          </tr></thead>
          <tbody>
            {out.map(r => (
              <tr key={r.id}>
                <td>{r.company}</td>
                <td>{r.refType}</td>
                <td>{r.refNumber}</td>
                <td>{r.title}</td>
                <td><StatusChip status={r.status} monochrome={monochrome} /></td>
                <td>{r.startDate?.slice(0,10) ?? ''}</td>
                <td>{r.endDate?.slice(0,10) ?? ''}</td>
                <td>{r.durationDays ?? ''}</td>
                <td style={{ display:'flex', gap:8 }}>
                  <ConcaveBevelButton theme={r.company==='OMAN_OIL'?'oman':'nama'} onClick={() => onEdit(r)}>Edit</ConcaveBevelButton>
                  <ConcaveBevelButton theme={r.company==='OMAN_OIL'?'oman':'nama'} onClick={() => remove(r.id)} aria-label={`Delete ${r.refNumber}`}>Delete</ConcaveBevelButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
