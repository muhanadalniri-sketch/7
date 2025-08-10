import { UnifiedRecord } from './models';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function exportCSV(records: UnifiedRecord[]) {
  const header = ['company','refType','refNumber','title','status','startDate','endDate','durationDays'];
  const rows = records.map(r => [
    r.company, r.refType, r.refNumber, r.title ?? '', r.status,
    r.startDate ?? '', r.endDate ?? '', r.durationDays ?? ''
  ]);
  const csv = [header.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'EXPORT.csv'; a.click();
  URL.revokeObjectURL(url);
}

export function exportMonthlyPDF(records: UnifiedRecord[], monthISO: string) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const month = new Date(monthISO).toLocaleDateString(undefined, { year: 'numeric', month: 'long' });
  doc.text('Monthly Summary - ' + month, 40, 40);
  autoTable(doc, {
    startY: 60,
    head: [['Company','Type','Ref','Title','Status','Start','End','Dur']],
    body: records.map(r => [r.company, r.refType, r.refNumber, r.title ?? '', r.status, r.startDate ?? '', r.endDate ?? '', String(r.durationDays ?? '')]),
    styles: { fontSize: 9 }
  });
  doc.save(`summary-${month}.pdf`);
}
