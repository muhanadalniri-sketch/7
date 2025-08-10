import React from 'react';
import { Status } from '@/lib/models';

export default function StatusChip({ status, monochrome=false }: { status: Status, monochrome?: boolean }) {
  if (monochrome) {
    return <span className="chip blue">{status}</span>;
  }
  switch (status) {
    case 'Open': return <span className="chip blue">Open</span>;
    case 'WaitForApproval': return <span className="chip amber">WaitForApproval</span>;
    case 'Approved': return <span className="chip green-outline">Approved</span>;
    case 'Completed': return <span className="chip green-solid">Completed</span>;
  }
}
