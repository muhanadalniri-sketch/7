export type Company = 'OMAN_OIL' | 'NAMA';
export type RefType = 'WO' | 'WNSC';
export type Status = 'Open' | 'WaitForApproval' | 'Approved' | 'Completed';

export type FileRef = { id: string; name: string; type: string; size: number; createdAt: number };

export interface UnifiedRecord {
  id: string; // uuid
  company: Company;
  refType: RefType;
  refNumber: string;
  title?: string;
  description?: string;
  status: Status;
  startDate?: string; // ISO
  endDate?: string;   // ISO
  durationDays?: number;
  photosBefore: string[]; // file ids
  photosAfter: string[];  // file ids
  tags: string[];
  createdAt: number;
  updatedAt: number;
}
