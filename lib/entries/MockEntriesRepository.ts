import type { Entry, IsoDate, NewEntryInput } from "@app-types/symptoms";

import { seedEntries } from "@mock/entries";
import { canUseDom, safeJsonParse } from "@lib/storage";

import type { EntriesRepository } from "./EntriesRepository";

const STORAGE_KEY = "registro_sintomas_entries_v1";

function nowIso() {
  return new Date().toISOString();
}

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `entry_${Math.random().toString(16).slice(2)}`;
}

function getInitial(): Entry[] {
  if (!canUseDom()) return seedEntries;
  const existing = safeJsonParse<Entry[]>(localStorage.getItem(STORAGE_KEY), []);
  return existing.length > 0 ? existing : seedEntries;
}

function saveAll(entries: Entry[]) {
  if (!canUseDom()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export class MockEntriesRepository implements EntriesRepository {
  private entries: Entry[] = getInitial();

  async list(): Promise<Entry[]> {
    return [...this.entries].sort((a, b) => (a.date < b.date ? 1 : -1));
  }

  async getByDate(date: IsoDate): Promise<Entry[]> {
    return this.entries.filter((e) => e.date === date);
  }

  async upsert(input: NewEntryInput): Promise<Entry> {
    const timestamp = nowIso();
    const existingIndex = this.entries.findIndex(
      (e) => e.date === input.date,
    );

    if (existingIndex >= 0) {
      const updated: Entry = {
        ...this.entries[existingIndex],
        ...input,
        updatedAt: timestamp,
      };
      this.entries = [
        updated,
        ...this.entries.slice(0, existingIndex),
        ...this.entries.slice(existingIndex + 1),
      ];
      saveAll(this.entries);
      return updated;
    }

    const created: Entry = {
      id: makeId(),
      ...input,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    this.entries = [created, ...this.entries];
    saveAll(this.entries);
    return created;
  }

  async delete(id: string): Promise<void> {
    this.entries = this.entries.filter((e) => e.id !== id);
    saveAll(this.entries);
  }
}
