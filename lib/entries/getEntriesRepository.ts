import { MockEntriesRepository } from "./MockEntriesRepository";

let repo: MockEntriesRepository | null = null;

export function getEntriesRepository() {
  if (!repo) repo = new MockEntriesRepository();
  return repo;
}
