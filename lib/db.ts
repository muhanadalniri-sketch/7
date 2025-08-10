import Dexie, { Table } from 'dexie';
import { UnifiedRecord, FileRef } from './models';

export class AppDB extends Dexie {
  records!: Table<UnifiedRecord, string>;
  files!: Table<{ id: string; blob: Blob; meta: FileRef }, string>;

  constructor() {
    super('rekaz-offline-db');
    this.version(1).stores({
      records: 'id, company, refType, status, startDate, endDate, createdAt, updatedAt',
      files: 'id'
    });
  }
}

export const db = new AppDB();

export async function saveFile(file: Blob, name: string): Promise<FileRef> {
  const id = crypto.randomUUID();
  const meta: FileRef = { id, name, type: file.type, size: file.size, createdAt: Date.now() };
  await db.files.put({ id, blob: file, meta });
  return meta;
}

export async function getFileBlob(id: string): Promise<Blob | undefined> {
  const rec = await db.files.get(id);
  return rec?.blob;
}
