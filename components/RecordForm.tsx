'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { UnifiedRecord, Status } from '@/lib/models';
import { db, saveFile } from '@/lib/db';
import { compressImage } from '@/lib/image';
import ConcaveBevelButton from './ConcaveBevelButton';

type Props = { editing?: UnifiedRecord | null; onSaved: (r: UnifiedRecord) => void };

export default function RecordForm({ editing=null, onSaved }: Props) {
  const [company, setCompany] = useState<'OMAN_OIL'|'NAMA'>(editing?.company ?? 'OMAN_OIL');
  const [refType, setRefType] = useState<'WO'|'WNSC'>(editing?.refType ?? 'WO');
  const [refNumber, setRefNumber] = useState(editing?.refNumber ?? '');
  const [title, setTitle] = useState(editing?.title ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  const [status, setStatus] = useState<Status>(editing?.status ?? 'Open');
  const [startDate, setStartDate] = useState<string>(editing?.startDate ?? '');
  const [endDate, setEndDate] = useState<string>(editing?.endDate ?? '');
  const [photosBefore, setPhotosBefore] = useState<string[]>(editing?.photosBefore ?? []);
  const [photosAfter, setPhotosAfter] = useState<string[]>(editing?.photosAfter ?? []);

  const durationDays = useMemo(() => {
    if (!startDate || !endDate) return undefined;
    const ms = new Date(endDate).getTime() - new Date(startDate).getTime();
    return Math.max(1, Math.ceil(ms / (1000*60*60*24)));
  }, [startDate, endDate]);

  useEffect(() => {
    if (editing) {
      setCompany(editing.company); setRefType(editing.refType);
      setRefNumber(editing.refNumber); setTitle(editing.title ?? '');
      setDescription(editing.description ?? ''); setStatus(editing.status);
      setStartDate(editing.startDate ?? ''); setEndDate(editing.endDate ?? '');
      setPhotosBefore(editing.photosBefore); setPhotosAfter(editing.photosAfter);
    }
  }, [editing]);

  async function handlePhoto(files: FileList | null, before=true) {
    if (!files?.length) return;
    const f = files[0];
    const compressed = await compressImage(f);
    const meta = await saveFile(compressed, f.name);
    (before ? setPhotosBefore : setPhotosAfter)(prev => [...prev, meta.id]);
  }

  async function save() {
    const now = Date.now();
    const rec: UnifiedRecord = {
      id: editing?.id ?? crypto.randomUUID(),
      company, refType, refNumber, title, description, status,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      durationDays,
      photosBefore, photosAfter,
      tags: [], createdAt: editing?.createdAt ?? now, updatedAt: now
    };
    await db.records.put(rec);
    onSaved(rec);
  }

  return (
    <div className="card">
      <h2>{editing ? 'Edit Record' : 'New Record'}</h2>
      <div className="grid cols-3" style={{ marginTop: 12 }}>
        <div>
          <label>Company</label>
          <select value={company} onChange={e=>setCompany(e.target.value as any)}>
            <option value="OMAN_OIL">OMAN_OIL</option>
            <option value="NAMA">NAMA</option>
          </select>
        </div>
        <div>
          <label>Type</label>
          <select value={refType} onChange={e=>setRefType(e.target.value as any)}>
            <option value="WO">WO</option>
            <option value="WNSC">WNSC</option>
          </select>
        </div>
        <div>
          <label>Ref Number</label>
          <input value={refNumber} onChange={e=>setRefNumber(e.target.value)} placeholder={refType==='WO' ? 'WO-...' : 'WNSC-...'} />
        </div>
        <div>
          <label>Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} />
        </div>
        <div>
          <label>Status</label>
          <select value={status} onChange={e=>setStatus(e.target.value as any)}>
            <option>Open</option><option>WaitForApproval</option><option>Approved</option><option>Completed</option>
          </select>
        </div>
        <div>
          <label>Start Date</label>
          <input type="date" value={startDate?.slice(0,10) ?? ''} onChange={e=>setStartDate(e.target.value)} />
        </div>
        <div>
          <label>End Date</label>
          <input type="date" value={endDate?.slice(0,10) ?? ''} onChange={e=>setEndDate(e.target.value)} />
        </div>
        <div>
          <label>Photo (Before)</label>
          <input type="file" accept="image/*" onChange={e=>handlePhoto(e.target.files, true)} />
          <div className="badge">{photosBefore.length} attached</div>
        </div>
        <div>
          <label>Photo (After)</label>
          <input type="file" accept="image/*" onChange={e=>handlePhoto(e.target.files, false)} />
          <div className="badge">{photosAfter.length} attached</div>
        </div>
        <div className="col-span-3">
          <label>Description</label>
          <textarea value={description} onChange={e=>setDescription(e.target.value)} rows={3} />
        </div>
      </div>
      <div style={{ display:'flex', gap:12, marginTop: 12 }}>
        <ConcaveBevelButton theme={company==='OMAN_OIL'?'oman':'nama'} onClick={save}>Save</ConcaveBevelButton>
      </div>
    </div>
  );
}
