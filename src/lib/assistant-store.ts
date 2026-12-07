import type { UIMessage } from "ai";

export interface AssistantThread {
  id: string;
  title: string;
  updatedAt: string;
  messages: UIMessage[];
}

const KEY = "holiday-ventures-assistant-threads";

const canStore = () => typeof window !== "undefined";

export function readAssistantThreads(): AssistantThread[] {
  if (!canStore()) return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as AssistantThread[];
    return Array.isArray(parsed) ? parsed.filter((t) => typeof t?.id === "string" && Array.isArray(t.messages)) : [];
  } catch { return []; }
}

export function writeAssistantThreads(threads: AssistantThread[]) {
  if (canStore()) window.localStorage.setItem(KEY, JSON.stringify(threads));
}

export function createAssistantThread(id: string = crypto.randomUUID(), title = "New holiday chat"): AssistantThread {
  return { id, title, updatedAt: new Date().toISOString(), messages: [] };
}

export function getOrCreateAssistantThread() {
  const threads = readAssistantThreads().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  if (threads[0]) return threads[0];
  const thread = createAssistantThread();
  writeAssistantThreads([thread]);
  return thread;
}

export function ensureAssistantThread(id: string) {
  const threads = readAssistantThreads();
  const found = threads.find((t) => t.id === id);
  if (found) return { threads, thread: found };
  const thread = createAssistantThread(id);
  const next = [thread, ...threads];
  writeAssistantThreads(next);
  return { threads: next, thread };
}

export function saveAssistantMessages(id: string, messages: UIMessage[]) {
  const firstUser = messages.find((m) => m.role === "user");
  const title = firstUser?.parts.find((p) => p.type === "text")?.text.slice(0, 48) || "New holiday chat";
  const next = readAssistantThreads().map((t) => t.id === id ? { ...t, title, updatedAt: new Date().toISOString(), messages } : t);
  writeAssistantThreads(next);
}

export function deleteAssistantThread(id: string) {
  const next = readAssistantThreads().filter((t) => t.id !== id);
  writeAssistantThreads(next);
  return next;
}
