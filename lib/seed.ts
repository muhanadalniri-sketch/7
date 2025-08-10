import { db } from './db';
import { UnifiedRecord, Status } from './models';

function randomPick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)] }

function dateISO(offset: number): string {
  const d = new Date(); d.setDate(d.getDate() - offset); d.setHours(12,0,0,0);
  return d.toISOString();
}

export async function seedIfEmpty() {
  const count = await db.records.count();
  if (count > 0) return;

  const statuses: Status[] = ['Open','WaitForApproval','Approved','Completed'];

  const records: UnifiedRecord[] = [];
  for (let i=0; i<20; i++) {
    const s = randomPick(statuses);
    records.push({
      id: crypto.randomUUID(),
      company: 'OMAN_OIL',
      refType: 'WO',
      refNumber: `WO-2025-${String(i+1).padStart(4,'0')}`,
      title: 'WO Task ' + (i+1),
      description: 'Auto-seeded Work Order for Oman Oil context.',
      status: s,
      startDate: dateISO(30 - i),
      endDate: s === 'Completed' ? dateISO(29 - i) : undefined,
      durationDays: s === 'Completed' ? 1 : undefined,
      photosBefore: [], photosAfter: [], tags: [],
      createdAt: Date.now(), updatedAt: Date.now()
    });
  }

  for (let i=0; i<20; i++) {
    const s = randomPick(statuses);
    const start = dateISO(28 - i);
    const end = Math.random() > .5 ? dateISO(25 - i) : undefined;
    const duration = end ? Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / (1000*60*60*24)) : undefined;
    records.push({
      id: crypto.randomUUID(),
      company: 'NAMA',
      refType: 'WNSC',
      refNumber: `WNSC-2025-${String(i+1).padStart(4,'0')}`,
      title: 'WNSC Ticket ' + (i+1),
      description: 'Auto-seeded WNSC for NAMA context.',
      status: s,
      startDate: start,
      endDate: end,
      durationDays: duration,
      photosBefore: [], photosAfter: [], tags: [],
      createdAt: Date.now(), updatedAt: Date.now()
    });
  }

  await db.records.bulkAdd(records);
}
