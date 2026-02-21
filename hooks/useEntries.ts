"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import type { Entry, IsoDate, NewEntryInput } from "@app-types/symptoms";

import { getEntriesRepository } from "@lib/entries/getEntriesRepository";

export interface UseEntriesState {
  entries: Entry[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  upsert: (input: NewEntryInput) => Promise<Entry | null>;
  remove: (id: string) => Promise<boolean>;
  getByDate: (date: IsoDate) => Entry[];
}

export default function useEntries(): UseEntriesState {
  const repo = useMemo(() => getEntriesRepository(), []);

  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await repo.list();
      setEntries(list);
    } catch {
      setError("No se pudieron cargar las entradas.");
    } finally {
      setLoading(false);
    }
  }, [repo]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const upsert = useCallback(
    async (input: NewEntryInput) => {
      setError(null);
      try {
        const created = await repo.upsert(input);
        await refresh();
        return created;
      } catch {
        setError("No se pudo guardar.");
        return null;
      }
    },
    [repo, refresh],
  );

  const remove = useCallback(
    async (id: string) => {
      setError(null);
      try {
        await repo.delete(id);
        await refresh();
        return true;
      } catch {
        setError("No se pudo eliminar.");
        return false;
      }
    },
    [repo, refresh],
  );

  const getByDate = useCallback(
    (date: IsoDate) => entries.filter((e: Entry) => e.date === date),
    [entries],
  );

  return {
    entries,
    loading,
    error,
    refresh,
    upsert,
    remove,
    getByDate,
  };
}
