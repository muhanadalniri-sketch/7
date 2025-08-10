'use client';
import React from 'react';
import ConcaveBevelButton from './ConcaveBevelButton';
import { useDirection } from '@/lib/ui/direction';

export default function Toolbar({ onNew, onExportCSV, onExportPDF }: { onNew: () => void, onExportCSV: () => void, onExportPDF: () => void }) {
  const { lang, toggle } = useDirection();
  return (
    <div style={{ display:'flex', gap:12, alignItems:'center', justifyContent:'space-between' }}>
      <div style={{ display:'flex', gap:12 }}>
        <ConcaveBevelButton onClick={onNew} theme="oman">+ New</ConcaveBevelButton>
        <ConcaveBevelButton onClick={onExportCSV} theme="oman">Export CSV</ConcaveBevelButton>
        <ConcaveBevelButton onClick={onExportPDF} theme="nama">PDF (Monthly)</ConcaveBevelButton>
      </div>
      <div style={{ display:'flex', gap:12 }}>
        <ConcaveBevelButton onClick={toggle}>{lang==='ar'?'EN':'ع'}</ConcaveBevelButton>
      </div>
    </div>
  );
}
