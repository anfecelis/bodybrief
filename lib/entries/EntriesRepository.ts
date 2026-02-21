import type { Entry, IsoDate, NewEntryInput } from "@app-types/symptoms";

export interface EntriesRepository {
  list(): Promise<Entry[]>;
  getByDate(date: IsoDate): Promise<Entry[]>;
  upsert(input: NewEntryInput): Promise<Entry>;
  delete(id: string): Promise<void>;
}
